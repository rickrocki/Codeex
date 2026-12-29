// Metro 1761 · applyClockCorrection
module.exports = function(H) {
  // F1762
  function make1762(env) {
    return H.capture(function module1761(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make12170(scope);
      scope[7] = make12172(scope);
      scope[8] = make12177(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CONTROL_REFRESH_MIN_INTERVAL_MS = void 0;
      exports.applyClockCorrection = make12171(scope);
      exports.isReplayResponse = make12176(scope);
      exports.isTransportFailure = make12178(scope);
      exports.muxClockResponses = void 0;
      exports.p2pAddressOf = make12173(void 0);
      exports.sealedClockResponses = void 0;
      exports.specBudgetOf = make12174(scope);
      exports.specForChannel = make12175(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      exports.CONTROL_REFRESH_MIN_INTERVAL_MS = 60000;
      const global_WeakSet = H.globalValue("WeakSet");
      const value5 = Reflect.construct(global_WeakSet, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      exports.muxClockResponses = value6;
      scope[3] = value6;
      const global_WeakSet2 = H.globalValue("WeakSet");
      const value7 = Reflect.construct(global_WeakSet2, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      exports.sealedClockResponses = value8;
      scope[4] = value8;
      scope[5] = 600000;
      return void 0;
    }, env);
  }

  // F12170 · trustedPlainError
  function make12170(env) {
    return H.capture(function trustedPlainError(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r3 = arg2;
            r2 = r4[0];
            r1 = r4[1];
            r1 = r1[2];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r1 = r1.trustedControlBody;
            r1 = Reflect.apply(r1, r0, [r6, r3]);
            r2 = null;
            if (!(r1 == r2)) { block = 88; continue; }
            r7 = r4[3];
            r5 = r7.has;
            r5 = Reflect.apply(r5, r7, [r6]);
            if (r5) { block = 82; continue; }
            r5 = r4[4];
            r4 = r5.has;
            r4 = Reflect.apply(r4, r5, [r6]);
            r2 = null;
            if (!r4) { block = 85; continue; }
          case 82:
            r2 = r3;
          case 85:
            r1 = r2;
          case 88:
            return r1;
        }
      }
    }, env);
  }

  // F12171 · applyClockCorrection
  function make12171(env) {
    return H.capture(function applyClockCorrection(arg1, arg2, arg3) {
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

  // F12172 · _applyClockCorrection
  function make12172(env) {
    return H.capture(function _applyClockCorrection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23604(r4);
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

  // F12173 · p2pAddressOf
  function make12173(env) {
    return H.capture(function p2pAddressOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = r1.p2pBaseUrl;
      r4 = "";
      r0 = r4;
      if (!(!(typeof r2 === "string"))) {
        r2 = r1.p2pBaseUrl;
        r1 = r2.trim;
        r3 = Reflect.apply(r1, r2, []);
        r2 = r3.replace;
        r1 = new RegExp("\\/+$", "");
        r0 = Reflect.apply(r2, r3, [r1, r4]);
      }
      return r0;
    }, env);
  }

  // F12174 · specBudgetOf
  function make12174(env) {
    return H.capture(function specBudgetOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = H.scope(null);
      r4 = arg1;
      r2[0] = r4;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[3];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.CHANNELS;
      r3 = r4.find;
      r2 = make23605(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = null;
      r1 = r2 == r1;
      r4 = void 0;
      if (!(r1)) {
        r4 = r2.budget;
      }
      r2 = "suspect";
      r3 = "tunnel";
      if (!(!(r4 === r3))) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F12175 · specForChannel
  function make12175(env) {
    return H.capture(function specForChannel(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_CHANNELS = value4.CHANNELS;
      const get_find = get_CHANNELS.find;
      const value5 = make23605(scope);
      return Reflect.apply(get_find, get_CHANNELS, [value5]);
    }, env);
  }

  // F12176 · isReplayResponse
  function make12176(env) {
    return H.capture(function isReplayResponse(arg1) {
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

  // F12177 · _isReplayResponse
  function make12177(env) {
    return H.capture(function _isReplayResponse() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23606(r4);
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

  // F12178 · isTransportFailure
  function make12178(env) {
    return H.capture(function isTransportFailure(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg2;
      if (!(r2)) {
        r0 = false;
        return r0;
      }
      r3 = env;
      r2 = arg1;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[4];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.ApiError;
      r0 = r2 instanceof r3;
      if (!(r0)) {
        r3 = globalThis;
        r3 = H.globalValue("Error");
        r0 = r2 instanceof r3;
      } else {
        r3 = r2.code;
        r2 = "timeout";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F23604
  function make23604(env) {
    return H.capture(function fn23604(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make32215(scope));
    }, env);
  }

  // F23605
  function make23605(env) {
    return H.capture(function fn23605(arg1) {
      const get_channel = arg1.channel;
      const value = env[0];
      return get_channel === value;
    }, env);
  }

  // F23606
  function make23606(env) {
    return H.capture(function fn23606(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32216(scope));
    }, env);
  }

  // F32215 · ?anon_0_
  function make32215(env) {
    return H.capture(function fn32215(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 748; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 711; continue; }
              handler = 700;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 496; continue; }
              r5 = 1;
              if (r3 === r5) { block = 487; continue; }
              if (r3 === r4) { block = 468; continue; }
              r5 = r1[3];
              r5[3] = r0;
              r5 = r5[3];
              r9 = null;
              r10 = r5 == r9;
              r7 = void 0;
              r8 = void 0;
              if (r10) { block = 120; continue; }
              r5 = r5.error;
              r10 = r5 == r9;
              r8 = void 0;
              if (r10) { block = 120; continue; }
              r8 = r5.code;
            case 120:
              handler = 700;
              r5 = "e2ee-clock-skew";
              if (!(r8 === r5)) { block = 449; continue; }
              r5 = r1[3];
              r8 = r1[4];
              r11 = r8[6];
              r10 = r5[0];
              r8 = r5[3];
              r8 = Reflect.apply(r11, r7, [r10, r8]);
              r5[4] = r8;
              r5 = r5[4];
              r10 = r5 == r9;
              r8 = void 0;
              if (r10) { block = 196; continue; }
              r5 = r5.error;
              r9 = r5 == r9;
              r8 = void 0;
              if (r9) { block = 196; continue; }
              r8 = r5.serverTime;
            case 196:
              handler = 700;
              r5 = r1[3];
              r5[5] = r8;
              r8 = r5[5];
              if (!(typeof r8 === "number")) { block = 430; continue; }
              r9 = globalThis;
              r10 = H.globalValue("Number");
              r8 = r10.isFinite;
              r5 = r5[5];
              r5 = Reflect.apply(r8, r10, [r5]);
              if (!r5) { block = 430; continue; }
              r5 = r1[3];
              r10 = H.globalValue("Date");
              r8 = r10.now;
              r10 = Reflect.apply(r8, r10, []);
              r8 = r5[5];
              r8 = r10 - r8;
              r5[6] = r8;
              r10 = H.globalValue("Number");
              r8 = r10.isFinite;
              r5 = r5[6];
              r5 = Reflect.apply(r8, r10, [r5]);
              if (!r5) { block = 411; continue; }
              r8 = r1[3];
              r5 = r1[4];
              r10 = H.globalValue("Math");
              r9 = r10.abs;
              r8 = r8[6];
              r8 = Reflect.apply(r9, r10, [r8]);
              r5 = r5[5];
              if (r8 > r5) { block = 411; continue; }
              r5 = r1[3];
              r8 = r5[1];
              r8 = r8.clockSkewMs;
              r5[7] = r8;
              r9 = r5[1];
              r8 = r5[6];
              r9.clockSkewMs = r8;
              r8 = r5[1];
              r8 = r8.clockSkewMs;
              r5 = r5[7];
              if (r8 === r5) { block = 396; continue; }
              r5 = r1[3];
              r5 = r5[2];
              r5 = Reflect.apply(r5, r7, []);
            case 396:
              handler = 700;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: true, done: true};
              return r5;
            case 411:
              handler = 700;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 430:
              handler = 700;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 449:
              handler = 700;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 468:
              handler = 700;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 487:
              handler = 700;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 496:
              handler = 700;
              r5 = 1;
              if (r3 === r5) { block = 691; continue; }
              if (r3 === r4) { block = 672; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(null);
              r1[3] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r7 = r1[1];
              r8[1] = r7;
              r7 = r1[2];
              r8[2] = r7;
              r7 = void 0;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r10 = r9.status;
              r8 = 400;
              if (!(r10 === r8)) { block = 653; continue; }
              r8 = r9.clone;
              r9 = Reflect.apply(r8, r9, []);
              r8 = r9.json;
              r9 = Reflect.apply(r8, r9, []);
              r8 = r9.catch;
              r7 = make36799(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 653:
              handler = 700;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 672:
              handler = 700;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 691:
              handler = 700;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 700:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 711:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 746; continue; }
              if (r3 === r4) { block = 734; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 734:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 746:
              handler = -1;
              throw r0;
            case 748:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32216 · ?anon_0_
  function make32216(env) {
    return H.capture(function fn32216(arg1) {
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
              if (r0 === r4) { block = 404; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 367; continue; }
              handler = 356;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 220; continue; }
              r5 = 1;
              if (r3 === r5) { block = 211; continue; }
              if (r3 === r4) { block = 192; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r5[1] = r0;
              r10 = r7[6];
              r9 = r5[0];
              r7 = r5[1];
              r8 = void 0;
              r7 = Reflect.apply(r10, r8, [r9, r7]);
              r5[2] = r7;
              r7 = globalThis;
              r7 = H.globalValue("Boolean");
              r5 = r5[2];
              if (!r5) { block = 137; continue; }
              r9 = r1[1];
              r9 = r9[2];
              r5 = r9.error;
            case 137:
              handler = 356;
              if (!r5) { block = 168; continue; }
              r9 = r1[1];
              r9 = r9[2];
              r9 = r9.error;
              r10 = r9.code;
              r9 = "e2ee-replay";
              r5 = r10 === r9;
            case 168:
              handler = 356;
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 192:
              handler = 356;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 211:
              handler = 356;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 220:
              handler = 356;
              r5 = 1;
              if (r3 === r5) { block = 347; continue; }
              if (r3 === r4) { block = 328; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r7 = void 0;
              r8[1] = r7;
              r8[2] = r7;
              r8 = r9.clone;
              r9 = Reflect.apply(r8, r9, []);
              r8 = r9.json;
              r9 = Reflect.apply(r8, r9, []);
              r8 = r9.catch;
              r7 = make36800(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 328:
              handler = 356;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 347:
              handler = 356;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 356:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 367:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 402; continue; }
              if (r3 === r4) { block = 390; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 390:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 402:
              handler = -1;
              throw r0;
            case 404:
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

  // F36799
  function make36799(env) {
    return H.capture(function fn36799() {
      return null;
    }, env);
  }

  // F36800
  function make36800(env) {
    return H.capture(function fn36800() {
      return null;
    }, env);
  }

  return make1762(void 0);
};
