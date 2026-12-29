// Metro 2193 · readTelegramDevice
module.exports = function(H) {
  // F2194
  function make2194(env) {
    return H.capture(function module2193(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make15462(scope);
      scope[7] = make15464(scope);
      const fn_readTelegramDevice = make15465(scope);
      scope[8] = fn_readTelegramDevice;
      scope[9] = make15466(scope);
      scope[10] = make15467(scope);
      scope[11] = make15468(scope);
      scope[12] = make15469(scope);
      scope[13] = make15470(scope);
      scope[14] = make15472(scope);
      scope[15] = make15474(scope);
      scope[16] = make15476(scope);
      const fn_currentUsdtEntitlement = make15477(scope);
      scope[17] = fn_currentUsdtEntitlement;
      scope[18] = make15478(scope);
      scope[19] = make15479(scope);
      scope[20] = make15480(scope);
      scope[21] = make15481(scope);
      const fn_paymentFromPayload = make15482(void 0);
      scope[22] = fn_paymentFromPayload;
      scope[23] = make15483(scope);
      scope[24] = make15484(scope);
      scope[25] = make15486(scope);
      scope[26] = make15488(scope);
      scope[27] = make15490(scope);
      scope[28] = make15491(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.acceptUsdtPayment = make15487(scope);
      exports.cachedUsdtBinding = make15471(scope);
      exports.clearTelegramDevice = make15463(scope);
      exports.clearUsdtEntitlement = make15475(scope);
      exports.currentUsdtEntitlement = fn_currentUsdtEntitlement;
      exports.paymentFromPayload = fn_paymentFromPayload;
      exports.pullTelegramEntitlement = make15489(scope);
      exports.readTelegramDevice = fn_readTelegramDevice;
      exports.redeemUsdtCode = make15485(scope);
      exports.saveTelegramDevice = make15461(scope);
      exports.savedUsdtCode = make15473(scope);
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
      scope[4] = "dsh.mobile.usdt.entitlement";
      scope[5] = "dsh.mobile.tg.device";
      return void 0;
    }, env);
  }

  // F15461 · saveTelegramDevice
  function make15461(env) {
    return H.capture(function saveTelegramDevice(arg1) {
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

  // F15462 · _saveTelegramDevice
  function make15462(env) {
    return H.capture(function _saveTelegramDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26029(r4);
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

  // F15463 · clearTelegramDevice
  function make15463(env) {
    return H.capture(function clearTelegramDevice() {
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

  // F15464 · _clearTelegramDevice
  function make15464(env) {
    return H.capture(function _clearTelegramDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26030(r4);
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

  // F15465 · readTelegramDevice
  function make15465(env) {
    return H.capture(function readTelegramDevice() {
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

  // F15466 · _readTelegramDevice
  function make15466(env) {
    return H.capture(function _readTelegramDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26031(r4);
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

  // F15467 · readCache
  function make15467(env) {
    return H.capture(function readCache() {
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

  // F15468 · _readCache
  function make15468(env) {
    return H.capture(function _readCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26032(r4);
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

  // F15469 · writeCache
  function make15469(env) {
    return H.capture(function writeCache(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F15470 · _writeCache
  function make15470(env) {
    return H.capture(function _writeCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26033(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F15471 · cachedUsdtBinding
  function make15471(env) {
    return H.capture(function cachedUsdtBinding() {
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

  // F15472 · _cachedUsdtBinding
  function make15472(env) {
    return H.capture(function _cachedUsdtBinding() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26034(r4);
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

  // F15473 · savedUsdtCode
  function make15473(env) {
    return H.capture(function savedUsdtCode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F15474 · _savedUsdtCode
  function make15474(env) {
    return H.capture(function _savedUsdtCode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26035(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F15475 · clearUsdtEntitlement
  function make15475(env) {
    return H.capture(function clearUsdtEntitlement() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F15476 · _clearUsdtEntitlement
  function make15476(env) {
    return H.capture(function _clearUsdtEntitlement() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26036(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F15477 · currentUsdtEntitlement
  function make15477(env) {
    return H.capture(function currentUsdtEntitlement() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F15478 · _currentUsdtEntitlement
  function make15478(env) {
    return H.capture(function _currentUsdtEntitlement() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26037(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F15479 · apiBase
  function make15479(env) {
    return H.capture(function apiBase() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_creemRuntimeConfig = value4.creemRuntimeConfig;
      const value5 = get_creemRuntimeConfig();
      return value5.apiBase;
    }, env);
  }

  // F15480 · postJson
  function make15480(env) {
    return H.capture(function postJson(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[21];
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

  // F15481 · _postJson
  function make15481(env) {
    return H.capture(function _postJson() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26038(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[21] = r2;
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

  // F15482 · paymentFromPayload
  function make15482(env) {
    return H.capture(function paymentFromPayload(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            if (!r6) { block = 185; continue; }
            if (!(typeof r6 === "object")) { block = 185; continue; }
            r2 = r6.token;
            r1 = "";
            r5 = r1;
            if (!(typeof r2 === "string")) { block = 44; continue; }
            r5 = r6.token;
          case 44:
            r3 = r6.plan;
            r2 = "monthly";
            if (r3 === r2) { block = 88; continue; }
            r3 = r6.plan;
            r2 = "quarter";
            if (r3 === r2) { block = 88; continue; }
            r4 = r6.plan;
            r2 = "lifetime";
            r3 = null;
            if (!(r4 === r2)) { block = 94; continue; }
          case 88:
            r3 = r6.plan;
          case 94:
            r4 = r6.expiresAt;
            r2 = r1;
            if (!(typeof r4 === "string")) { block = 117; continue; }
            r2 = r6.expiresAt;
          case 117:
            r7 = r6.code;
            r4 = r1;
            if (!(typeof r7 === "string")) { block = 138; continue; }
            r4 = r6.code;
          case 138:
            if (r5 === r1) { block = 181; continue; }
            if (!r3) { block = 181; continue; }
            if (r2 === r1) { block = 181; continue; }
            if (r4 === r1) { block = 181; continue; }
            r1 = {token: null, code: null, plan: null, expiresAt: null};
            r1.token = r5;
            r1.code = r4;
            r1.plan = r3;
            r1.expiresAt = r2;
            return r1;
          case 181:
            r0 = null;
            return r0;
          case 185:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F15483 · acceptPayment
  function make15483(env) {
    return H.capture(function acceptPayment(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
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

  // F15484 · _acceptPayment
  function make15484(env) {
    return H.capture(function _acceptPayment() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26039(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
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

  // F15485 · redeemUsdtCode
  function make15485(env) {
    return H.capture(function redeemUsdtCode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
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

  // F15486 · _redeemUsdtCode
  function make15486(env) {
    return H.capture(function _redeemUsdtCode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26040(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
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

  // F15487 · acceptUsdtPayment
  function make15487(env) {
    return H.capture(function acceptUsdtPayment(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[26];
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

  // F15488 · _acceptUsdtPayment
  function make15488(env) {
    return H.capture(function _acceptUsdtPayment() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26041(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[26] = r2;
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

  // F15489 · pullTelegramEntitlement
  function make15489(env) {
    return H.capture(function pullTelegramEntitlement() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[27];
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

  // F15490 · _pullTelegramEntitlement
  function make15490(env) {
    return H.capture(function _pullTelegramEntitlement() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26042(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[27] = r2;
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

  // F15491 · isAtLeastAsStrong
  function make15491(env) {
    return H.capture(function isAtLeastAsStrong(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.kind;
            r5 = "lifetime";
            if (r2 === r5) { block = 99; continue; }
            r2 = arg2;
            r4 = r2.kind;
            if (r4 === r5) { block = 95; continue; }
            r4 = r3.kind;
            r5 = "subscription";
            if (!(r4 === r5)) { block = 52; continue; }
            r4 = r2.kind;
            if (r4 === r5) { block = 63; continue; }
          case 52:
            r4 = r3.kind;
            r1 = r4 === r5;
            return r1;
          case 63:
            r3 = r3.expiresAt;
            r1 = null;
            if (!(r3 == r1)) { block = 77; continue; }
            r3 = 0;
          case 77:
            r2 = r2.expiresAt;
            if (!(r2 == r1)) { block = 89; continue; }
            r2 = 0;
          case 89:
            r1 = r3 >= r2;
            return r1;
          case 95:
            r1 = false;
            return r1;
          case 99:
            r1 = true;
            return r1;
        }
      }
    }, env);
  }

  // F26029
  function make26029(env) {
    return H.capture(function fn26029(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make33516(scope));
    }, env);
  }

  // F26030
  function make26030(env) {
    return H.capture(function fn26030() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make33517(scope));
    }, env);
  }

  // F26031
  function make26031(env) {
    return H.capture(function fn26031() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make33518(scope));
    }, env);
  }

  // F26032
  function make26032(env) {
    return H.capture(function fn26032() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33519(scope));
    }, env);
  }

  // F26033
  function make26033(env) {
    return H.capture(function fn26033(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make33520(scope));
    }, env);
  }

  // F26034
  function make26034(env) {
    return H.capture(function fn26034() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make33521(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F26035
  function make26035(env) {
    return H.capture(function fn26035() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make33522(scope));
    }, env);
  }

  // F26036
  function make26036(env) {
    return H.capture(function fn26036() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make33523(scope));
    }, env);
  }

  // F26037
  function make26037(env) {
    return H.capture(function fn26037() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make33524(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F26038
  function make26038(env) {
    return H.capture(function fn26038(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33525(scope));
    }, env);
  }

  // F26039
  function make26039(env) {
    return H.capture(function fn26039(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make33526(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F26040
  function make26040(env) {
    return H.capture(function fn26040(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33527(scope));
    }, env);
  }

  // F26041
  function make26041(env) {
    return H.capture(function fn26041(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make33528(scope));
    }, env);
  }

  // F26042
  function make26042(env) {
    return H.capture(function fn26042() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      const value2 = H.generator(make33529(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F33516 · ?anon_0_
  function make33516(env) {
    return H.capture(function fn33516(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 293; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              if (r6 === r7) { block = 259; continue; }
            case 47:
              handler = 231;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r9 === r6) { block = 135; continue; }
              if (r5 === r6) { block = 112; continue; }
              if (r3 === r5) { block = 103; continue; }
              if (r3 === r4) { block = 80; continue; }
              r1[3] = r9;
              block = 116; continue;
            case 80:
              handler = 231;
              r1[3] = r9;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 103:
              handler = 231;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 112:
              handler = 231;
              r1[3] = r9;
            case 116:
              handler = 231;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 135:
              handler = 231;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 203; continue; }
              r12 = r1[0];
              r1[3] = r5;
              r6 = r8[3];
              r11 = r6.default;
              r10 = r11.setItem;
              r6 = r8[5];
              r10 = Reflect.apply(r10, r11, [r6, r12]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 203:
              handler = 231;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 222:
              handler = 231;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 231:
              handler = -1;
              r6 = caught;
              r10 = r1[3];
              if (r9 === r10) { block = 250; continue; }
              r1[2] = r5;
              block = 47; continue;
            case 250:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 259:
              handler = -1;
              if (r3 === r5) { block = 291; continue; }
              if (r3 === r4) { block = 279; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 279:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 291:
              handler = -1;
              throw r0;
            case 293:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33517 · ?anon_0_
  function make33517(env) {
    return H.capture(function fn33517() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 288; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              if (r6 === r7) { block = 254; continue; }
            case 47:
              handler = 226;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r9 === r6) { block = 135; continue; }
              if (r5 === r6) { block = 112; continue; }
              if (r3 === r5) { block = 103; continue; }
              if (r3 === r4) { block = 80; continue; }
              r1[2] = r9;
              block = 116; continue;
            case 80:
              handler = 226;
              r1[2] = r9;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 103:
              handler = 226;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 112:
              handler = 226;
              r1[2] = r9;
            case 116:
              handler = 226;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 135:
              handler = 226;
              if (r3 === r5) { block = 217; continue; }
              if (r3 === r4) { block = 198; continue; }
              r1[2] = r5;
              r6 = r8[3];
              r11 = r6.default;
              r10 = r11.removeItem;
              r6 = r8[5];
              r10 = Reflect.apply(r10, r11, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 198:
              handler = 226;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 217:
              handler = 226;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 226:
              handler = -1;
              r6 = caught;
              r10 = r1[2];
              if (r9 === r10) { block = 245; continue; }
              r1[1] = r5;
              block = 47; continue;
            case 245:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 254:
              handler = -1;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 274; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 274:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 286:
              handler = -1;
              throw r0;
            case 288:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F33518 · ?anon_0_
  function make33518(env) {
    return H.capture(function fn33518() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 327; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = "";
              r8 = null;
              if (r6 === r7) { block = 293; continue; }
            case 53:
              handler = 265;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 174; continue; }
              if (r5 === r6) { block = 151; continue; }
              if (r3 === r5) { block = 142; continue; }
              if (r3 === r4) { block = 119; continue; }
              r1[0] = r0;
              if (!(r0 == r8)) { block = 92; continue; }
              r1[0] = r9;
            case 92:
              handler = 265;
              r12 = r1[0];
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 119:
              handler = 265;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 142:
              handler = 265;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 151:
              handler = 265;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: "", done: true};
              return r6;
            case 174:
              handler = 265;
              if (r3 === r5) { block = 256; continue; }
              if (r3 === r4) { block = 237; continue; }
              r1[3] = r5;
              r6 = r10[3];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r10[5];
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 237:
              handler = 265;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 256:
              handler = 265;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 265:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 284; continue; }
              r1[2] = r5;
              block = 53; continue;
            case 284:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 293:
              handler = -1;
              if (r3 === r5) { block = 325; continue; }
              if (r3 === r4) { block = 313; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 313:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 325:
              handler = -1;
              throw r0;
            case 327:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33519 · ?anon_0_
  function make33519(env) {
    return H.capture(function fn33519() {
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
              if (r0 === r4) { block = 562; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = "";
              r8 = globalThis;
              if (r6 === r7) { block = 528; continue; }
            case 55:
              handler = 500;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r12 === r6) { block = 391; continue; }
              if (r5 === r6) { block = 372; continue; }
              if (r3 === r5) { block = 363; continue; }
              if (r3 === r4) { block = 340; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r13 = r6[0];
              if (r13) { block = 128; continue; }
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 128:
              handler = 500;
              r15 = H.globalValue("JSON");
              r14 = r15.parse;
              r13 = r6[0];
              r13 = Reflect.apply(r14, r15, [r13]);
              r6[1] = r13;
              r6 = r6[1];
              r6 = r6.token;
              if (!(typeof r6 === "string")) { block = 321; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r6 = r6.token;
              if (r6 === r9) { block = 321; continue; }
              r6 = r1[0];
              r13 = {token: null, code: null, savedAt: null};
              r14 = r6[1];
              r14 = r14.token;
              r13.token = r14;
              r6 = r6[1];
              r6 = r6.code;
              r14 = r9;
              if (!(typeof r6 === "string")) { block = 252; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r14 = r6.code;
            case 252:
              handler = 500;
              r6 = r1[0];
              r13.code = r14;
              r6 = r6[1];
              r14 = r6.savedAt;
              r6 = 0;
              if (!(typeof r14 === "number")) { block = 294; continue; }
              r14 = r1[0];
              r14 = r14[1];
              r6 = r14.savedAt;
            case 294:
              handler = 500;
              r13.savedAt = r6;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 321:
              handler = 500;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 340:
              handler = 500;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 363:
              handler = 500;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 372:
              handler = 500;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 391:
              handler = 500;
              if (r3 === r5) { block = 491; continue; }
              if (r3 === r4) { block = 472; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r10;
              r6[1] = r10;
              r1[2] = r5;
              r6 = r11[3];
              r14 = r6.default;
              r13 = r14.getItem;
              r6 = r11[4];
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 472:
              handler = 500;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 491:
              handler = 500;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 500:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 519; continue; }
              r1[1] = r5;
              block = 55; continue;
            case 519:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 528:
              handler = -1;
              if (r3 === r5) { block = 560; continue; }
              if (r3 === r4) { block = 548; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 548:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 560:
              handler = -1;
              throw r0;
            case 562:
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

  // F33520 · ?anon_0_
  function make33520(env) {
    return H.capture(function fn33520(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 311; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 277; continue; }
            case 49:
              handler = 249;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r10 === r6) { block = 137; continue; }
              if (r5 === r6) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 82; continue; }
              r1[3] = r10;
              block = 118; continue;
            case 82:
              handler = 249;
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 105:
              handler = 249;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 114:
              handler = 249;
              r1[3] = r10;
            case 118:
              handler = 249;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 137:
              handler = 249;
              if (r3 === r5) { block = 240; continue; }
              if (r3 === r4) { block = 221; continue; }
              r15 = r1[0];
              r1[3] = r5;
              r6 = r9[3];
              r13 = r6.default;
              r12 = r13.setItem;
              r11 = r9[4];
              r14 = H.globalValue("JSON");
              r6 = r14.stringify;
              r6 = Reflect.apply(r6, r14, [r15]);
              r11 = Reflect.apply(r12, r13, [r11, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 221:
              handler = 249;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 240:
              handler = 249;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 249:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 268; continue; }
              r1[2] = r5;
              block = 49; continue;
            case 268:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 277:
              handler = -1;
              if (r3 === r5) { block = 309; continue; }
              if (r3 === r4) { block = 297; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 297:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 309:
              handler = -1;
              throw r0;
            case 311:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F33521 · ?anon_0_
  function make33521(env) {
    return H.capture(function fn33521() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 559; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 522; continue; }
              handler = 511;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 389; continue; }
              r5 = 1;
              if (r5 === r7) { block = 312; continue; }
              if (r3 === r5) { block = 303; continue; }
              if (r3 === r4) { block = 284; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              if (r8) { block = 117; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: "none", done: true};
              return r8;
            case 117:
              handler = 511;
              r8 = r1[2];
              r13 = r8[0];
              r8 = r8[1];
              r9 = r8[3];
              r12 = void 0;
              r9 = Reflect.apply(r13, r12, [r9]);
              r11 = r9.verifyCreemToken;
              r9 = r7[1];
              r10 = r9.token;
              r9 = r7[0];
              r8 = r8[4];
              r8 = Reflect.apply(r13, r12, [r8]);
              r8 = r8.creemRuntimeConfig;
              r8 = Reflect.apply(r8, r12, []);
              r8 = r8.publicKey;
              r8 = Reflect.apply(r11, r12, [r10, r9, r8]);
              r7[2] = r8;
              r7 = r7[2];
              if (r7) { block = 222; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: "none", done: true};
              return r7;
            case 222:
              handler = 511;
              r7 = r1[1];
              r7 = r7[2];
              r9 = r7.sub;
              r8 = r9.startsWith;
              r7 = "tg:";
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = "code";
              if (!r7) { block = 265; continue; }
              r8 = "telegram";
            case 265:
              handler = 511;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 284:
              handler = 511;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 303:
              handler = 511;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 312:
              handler = 511;
              if (r3 === r5) { block = 380; continue; }
              if (r3 === r4) { block = 361; continue; }
              r7 = r1[2];
              r8 = r7[10];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 361:
              handler = 511;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 380:
              handler = 511;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 389:
              handler = 511;
              r5 = 1;
              if (r3 === r5) { block = 502; continue; }
              if (r3 === r4) { block = 483; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 448; continue; }
              r10 = globalThis;
              r11 = H.globalValue("Date");
              r10 = r11.now;
              r9 = Reflect.apply(r10, r11, []);
            case 448:
              handler = 511;
              r8[0] = r9;
              r8[1] = r7;
              r8[2] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 483:
              handler = 511;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 502:
              handler = 511;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 511:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 522:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 557; continue; }
              if (r3 === r4) { block = 545; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 545:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 557:
              handler = -1;
              throw r0;
            case 559:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F33522 · ?anon_0_
  function make33522(env) {
    return H.capture(function fn33522() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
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
              if (r0 === r4) { block = 283; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 246; continue; }
              handler = 235;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 142; continue; }
              r5 = 1;
              if (r3 === r5) { block = 133; continue; }
              if (r3 === r4) { block = 114; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r8 = r5[0];
              r7 = "";
              if (!r8) { block = 95; continue; }
              r5 = r5[0];
              r7 = r5.code;
            case 95:
              handler = 235;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 114:
              handler = 235;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 133:
              handler = 235;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 142:
              handler = 235;
              r5 = 1;
              if (r3 === r5) { block = 226; continue; }
              if (r3 === r4) { block = 207; continue; }
              r7 = H.scope(null);
              r1[0] = r7;
              r8 = void 0;
              r7[0] = r8;
              r7 = env.p;
              r7 = r7[10];
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 207:
              handler = 235;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 226:
              handler = 235;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 235:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 246:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 281; continue; }
              if (r3 === r4) { block = 269; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 269:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 281:
              handler = -1;
              throw r0;
            case 283:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33523 · ?anon_0_
  function make33523(env) {
    return H.capture(function fn33523() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 288; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              if (r6 === r7) { block = 254; continue; }
            case 47:
              handler = 226;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r9 === r6) { block = 135; continue; }
              if (r5 === r6) { block = 112; continue; }
              if (r3 === r5) { block = 103; continue; }
              if (r3 === r4) { block = 80; continue; }
              r1[2] = r9;
              block = 116; continue;
            case 80:
              handler = 226;
              r1[2] = r9;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 103:
              handler = 226;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 112:
              handler = 226;
              r1[2] = r9;
            case 116:
              handler = 226;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 135:
              handler = 226;
              if (r3 === r5) { block = 217; continue; }
              if (r3 === r4) { block = 198; continue; }
              r1[2] = r5;
              r6 = r8[3];
              r11 = r6.default;
              r10 = r11.removeItem;
              r6 = r8[4];
              r10 = Reflect.apply(r10, r11, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 198:
              handler = 226;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 217:
              handler = 226;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 226:
              handler = -1;
              r6 = caught;
              r10 = r1[2];
              if (r9 === r10) { block = 245; continue; }
              r1[1] = r5;
              block = 47; continue;
            case 245:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 254:
              handler = -1;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 274; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 274:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 286:
              handler = -1;
              throw r0;
            case 288:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F33524 · ?anon_0_
  function make33524(env) {
    return H.capture(function fn33524() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 589; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 552; continue; }
              handler = 541;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 419; continue; }
              r5 = 1;
              if (r5 === r7) { block = 342; continue; }
              if (r3 === r5) { block = 333; continue; }
              if (r3 === r4) { block = 314; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              if (r8) { block = 127; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {kind: "none"};
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 127:
              handler = 541;
              r8 = r1[2];
              r11 = r8[0];
              r9 = r8[1];
              r9 = r9[3];
              r10 = void 0;
              r9 = Reflect.apply(r11, r10, [r9]);
              r12 = r9.verifyCreemToken;
              r9 = r7[1];
              r11 = r9.token;
              r9 = r7[0];
              r13 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r8 = Reflect.apply(r13, r10, [r8]);
              r8 = r8.creemRuntimeConfig;
              r8 = Reflect.apply(r8, r10, []);
              r8 = r8.publicKey;
              r8 = Reflect.apply(r12, r10, [r11, r9, r8]);
              r7[2] = r8;
              r7 = r7[2];
              if (r7) { block = 250; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {kind: "none"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 250:
              handler = 541;
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.claimsToEntitlement;
              r8 = r7[2];
              r7 = r7[0];
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 314:
              handler = 541;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 333:
              handler = 541;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 342:
              handler = 541;
              if (r3 === r5) { block = 410; continue; }
              if (r3 === r4) { block = 391; continue; }
              r7 = r1[2];
              r8 = r7[10];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 391:
              handler = 541;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 410:
              handler = 541;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 419:
              handler = 541;
              r5 = 1;
              if (r3 === r5) { block = 532; continue; }
              if (r3 === r4) { block = 513; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 478; continue; }
              r10 = globalThis;
              r11 = H.globalValue("Date");
              r10 = r11.now;
              r9 = Reflect.apply(r10, r11, []);
            case 478:
              handler = 541;
              r8[0] = r9;
              r8[1] = r7;
              r8[2] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 513:
              handler = 541;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 532:
              handler = 541;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 541:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 552:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 587; continue; }
              if (r3 === r4) { block = 575; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 575:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 587:
              handler = -1;
              throw r0;
            case 589:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F33525 · ?anon_0_
  function make33525(env) {
    return H.capture(function fn33525(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 334; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 297; continue; }
              handler = 286;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 86:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 286;
              r5 = 1;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r14 = r1[0];
              r13 = r1[1];
              r11 = globalThis;
              r10 = H.globalValue("fetch");
              r7 = env.p;
              r7 = r7[19];
              r9 = void 0;
              r12 = Reflect.apply(r7, r9, []);
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "";
              r8 = Reflect.apply(r8, r7, [r12, r14]);
              r7 = {method: "POST", headers: null, body: null};
              r12 = {"Content-Type": "application/json"};
              r7.headers = r12;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r11 = Reflect.apply(r11, r12, [r13]);
              r7.body = r11;
              r7 = Reflect.apply(r10, r9, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 258:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 277:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 286:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 297:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 332; continue; }
              if (r3 === r4) { block = 320; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 320:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 332:
              handler = -1;
              throw r0;
            case 334:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F33526 · ?anon_0_
  function make33526(env) {
    return H.capture(function fn33526(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 600; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 563; continue; }
              handler = 552;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 426; continue; }
              r5 = 1;
              if (r5 === r7) { block = 168; continue; }
              if (r3 === r5) { block = 159; continue; }
              if (r3 === r4) { block = 140; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.claimsToEntitlement;
              r8 = r7[2];
              r7 = r7[1];
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 140:
              handler = 552;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 159:
              handler = 552;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 168:
              handler = 552;
              if (r3 === r5) { block = 417; continue; }
              if (r3 === r4) { block = 398; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r11 = r8[0];
              r9 = r8[1];
              r10 = r9[3];
              r9 = void 0;
              r10 = Reflect.apply(r11, r9, [r10]);
              r12 = r10.verifyCreemToken;
              r10 = r7[0];
              r11 = r10.token;
              r10 = r7[1];
              r13 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r8 = Reflect.apply(r13, r9, [r8]);
              r8 = r8.creemRuntimeConfig;
              r8 = Reflect.apply(r8, r9, []);
              r8 = r8.publicKey;
              r8 = Reflect.apply(r12, r9, [r11, r10, r8]);
              r7[2] = r8;
              r7 = r7[2];
              if (r7) { block = 309; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {kind: "none"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 309:
              handler = 552;
              r10 = r1[2];
              r7 = r1[3];
              r8 = r7[12];
              r7 = {token: null, code: null, savedAt: null};
              r11 = r10[0];
              r11 = r11.token;
              r7.token = r11;
              r11 = r10[0];
              r11 = r11.code;
              r7.code = r11;
              r10 = r10[1];
              r7.savedAt = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 398:
              handler = 552;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 417:
              handler = 552;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 426:
              handler = 552;
              r5 = 1;
              if (r3 === r5) { block = 543; continue; }
              if (r3 === r4) { block = 524; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 493; continue; }
              r10 = globalThis;
              r11 = H.globalValue("Date");
              r10 = r11.now;
              r9 = Reflect.apply(r10, r11, []);
            case 493:
              handler = 552;
              r8[1] = r9;
              r8[2] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 524:
              handler = 552;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 543:
              handler = 552;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 552:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 563:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 598; continue; }
              if (r3 === r4) { block = 586; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 586:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 598:
              handler = -1;
              throw r0;
            case 600:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33527 · ?anon_0_
  function make33527(env) {
    return H.capture(function fn33527(arg1) {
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
              if (r0 === r4) { block = 791; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = "/v1/usdt/redeem";
              r9 = env.p;
              r8 = 4;
              if (r6 === r7) { block = 757; continue; }
            case 58:
              handler = 716;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r12 === r6) { block = 505; continue; }
              if (r5 === r6) { block = 472; continue; }
              if (r4 === r6) { block = 279; continue; }
              if (r7 === r6) { block = 246; continue; }
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 214; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r1[3] = r12;
              r13 = r1[2];
              r14 = r13[22];
              r13 = r6[1];
              r13 = Reflect.apply(r14, r11, [r13]);
              r6[2] = r13;
              r6 = r6[2];
              if (r6) { block = 177; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {ok: false, messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 177:
              handler = 716;
              r6 = r1[1];
              r13 = {ok: true, value: null};
              r6 = r6[2];
              r13.value = r6;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 214:
              handler = 716;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 237:
              handler = 716;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 246:
              handler = 716;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {ok: false, messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 279:
              handler = 716;
              if (r3 === r5) { block = 463; continue; }
              if (r3 === r4) { block = 440; continue; }
              r6 = r1[1];
              r6[0] = r0;
              r1[3] = r12;
              r6 = r6[0];
              r13 = r6.ok;
              r6 = r1[1];
              if (r13) { block = 395; continue; }
              r13 = r1[2];
              r14 = {ok: false, messageKey: null};
              r15 = r13[0];
              r13 = r13[1];
              r13 = r13[5];
              r13 = Reflect.apply(r15, r11, [r13]);
              r15 = r13.redeemFailureKey;
              r13 = r6[0];
              r13 = r13.status;
              r13 = Reflect.apply(r15, r11, [r13]);
              r14.messageKey = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 395:
              handler = 716;
              r1[3] = r4;
              r13 = r6[0];
              r6 = r13.json;
              r13 = Reflect.apply(r6, r13, []);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 440:
              handler = 716;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 463:
              handler = 716;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 472:
              handler = 716;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {ok: false, messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 505:
              handler = 716;
              if (r3 === r5) { block = 707; continue; }
              if (r3 === r4) { block = 688; continue; }
              r1[2] = r9;
              r6 = H.scope(null);
              r1[1] = r6;
              r13 = r1[0];
              r6[0] = r11;
              r6[1] = r11;
              r6[2] = r11;
              r14 = r9[0];
              r6 = r9[1];
              r6 = r6[5];
              r6 = Reflect.apply(r14, r11, [r6]);
              r6 = r6.normalizeUsdtCode;
              r15 = Reflect.apply(r6, r11, [r13]);
              if (r15) { block = 609; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {ok: false, messageKey: "account.usdtCodeInvalid"};
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 609:
              handler = 716;
              r1[3] = r5;
              r13 = r9[20];
              r6 = {code: null};
              r16 = r9[0];
              r14 = r9[1];
              r14 = r14[5];
              r14 = Reflect.apply(r16, r11, [r14]);
              r14 = r14.formatUsdtCode;
              r14 = Reflect.apply(r14, r11, [r15]);
              r6.code = r14;
              r13 = Reflect.apply(r13, r11, [r10, r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 688:
              handler = 716;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 707:
              handler = 716;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 716:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 748; continue; }
              if (r5 === r13) { block = 739; continue; }
              r1[4] = r7;
              block = 58; continue;
            case 739:
              handler = -1;
              r1[4] = r5;
              block = 58; continue;
            case 748:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 757:
              handler = -1;
              if (r3 === r5) { block = 789; continue; }
              if (r3 === r4) { block = 777; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 777:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 789:
              handler = -1;
              throw r0;
            case 791:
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

  // F33528 · ?anon_0_
  function make33528(env) {
    return H.capture(function fn33528(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 167; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 130; continue; }
              handler = 119;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 110; continue; }
              if (r3 === r4) { block = 91; continue; }
              r8 = r1[0];
              r5 = env.p;
              r7 = r5[23];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, [r8]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 91:
              handler = 119;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 110:
              handler = 119;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 119:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 130:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 165; continue; }
              if (r3 === r4) { block = 153; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 153:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 165:
              handler = -1;
              throw r0;
            case 167:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33529 · ?anon_0_
  function make33529(env) {
    return H.capture(function fn33529() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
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
              if (r0 === r4) { block = 1390; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r18 = 5;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = globalThis;
              r14 = env.p;
              r13 = "/v1/tg/entitlement";
              r12 = 4;
              r11 = "";
              r10 = 6;
              r9 = 7;
              r8 = 8;
              if (r6 === r7) { block = 1356; continue; }
            case 76:
              handler = 1315;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r17 === r6) { block = 1183; continue; }
              if (r5 === r6) { block = 1108; continue; }
              if (r4 === r6) { block = 965; continue; }
              if (r7 === r6) { block = 921; continue; }
              if (r12 === r6) { block = 769; continue; }
              if (r18 === r6) { block = 725; continue; }
              if (r10 === r6) { block = 390; continue; }
              if (r9 === r6) { block = 203; continue; }
              if (r3 === r5) { block = 194; continue; }
              if (r3 === r4) { block = 175; continue; }
              r6 = r1[1];
              r19 = r6[6];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 175:
              handler = 1315;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 194:
              handler = 1315;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 203:
              handler = 1315;
              if (r3 === r5) { block = 381; continue; }
              if (r3 === r4) { block = 362; continue; }
              r6 = r1[1];
              r19 = r1[2];
              r6[7] = r0;
              r20 = r19[28];
              r19 = r6[6];
              r6 = r6[7];
              r6 = Reflect.apply(r20, r16, [r19, r6]);
              r20 = r1[1];
              if (r6) { block = 277; continue; }
              r19 = r20[7];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 277:
              handler = 1315;
              r6 = r1[2];
              r19 = r6[12];
              r6 = {token: null, code: null, savedAt: null};
              r21 = r20[4];
              r21 = r21.token;
              r6.token = r21;
              r21 = r20[4];
              r21 = r21.code;
              r6.code = r21;
              r20 = r20[0];
              r6.savedAt = r20;
              r19 = Reflect.apply(r19, r16, [r6]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 362:
              handler = 1315;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 381:
              handler = 1315;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 390:
              handler = 1315;
              if (r3 === r5) { block = 716; continue; }
              if (r3 === r4) { block = 693; continue; }
              r6 = r1[1];
              r6[3] = r0;
              r1[3] = r17;
              r19 = r1[2];
              r20 = r19[22];
              r19 = r6[3];
              r19 = Reflect.apply(r20, r16, [r19]);
              r6[4] = r19;
              r20 = r6[4];
              r6 = r1[1];
              r19 = r1[2];
              if (r20) { block = 484; continue; }
              r21 = r19[17];
              r20 = r6[0];
              r21 = Reflect.apply(r21, r16, [r20]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 484:
              handler = 1315;
              r21 = r19[0];
              r20 = r19[1];
              r20 = r20[3];
              r20 = Reflect.apply(r21, r16, [r20]);
              r22 = r20.verifyCreemToken;
              r20 = r6[4];
              r21 = r20.token;
              r20 = r6[0];
              r23 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r23, r16, [r19]);
              r19 = r19.creemRuntimeConfig;
              r19 = Reflect.apply(r19, r16, []);
              r19 = r19.publicKey;
              r19 = Reflect.apply(r22, r16, [r21, r20, r19]);
              r6[5] = r19;
              r20 = r6[5];
              r6 = r1[1];
              r19 = r1[2];
              if (r20) { block = 612; continue; }
              r21 = r19[17];
              r20 = r6[0];
              r21 = Reflect.apply(r21, r16, [r20]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 612:
              handler = 1315;
              r21 = r19[0];
              r20 = r19[1];
              r20 = r20[3];
              r20 = Reflect.apply(r21, r16, [r20]);
              r22 = r20.claimsToEntitlement;
              r21 = r6[5];
              r20 = r6[0];
              r20 = Reflect.apply(r22, r16, [r21, r20]);
              r6[6] = r20;
              r19 = r19[17];
              r6 = r6[0];
              r19 = Reflect.apply(r19, r16, [r6]);
              r1[4] = r9;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 693:
              handler = 1315;
              r1[3] = r17;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 716:
              handler = 1315;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 725:
              handler = 1315;
              r6 = r1[1];
              r19 = r1[2];
              r1[3] = r17;
              r19 = r19[17];
              r6 = r6[0];
              r19 = Reflect.apply(r19, r16, [r6]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 769:
              handler = 1315;
              if (r3 === r5) { block = 912; continue; }
              if (r3 === r4) { block = 889; continue; }
              r6 = r1[1];
              r6[2] = r0;
              r1[3] = r17;
              r6 = r6[2];
              r19 = r6.ok;
              r6 = r1[1];
              if (r19) { block = 844; continue; }
              r19 = r1[2];
              r20 = r19[17];
              r19 = r6[0];
              r20 = Reflect.apply(r20, r16, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 844:
              handler = 1315;
              r1[3] = r4;
              r19 = r6[2];
              r6 = r19.json;
              r19 = Reflect.apply(r6, r19, []);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 889:
              handler = 1315;
              r1[3] = r17;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 912:
              handler = 1315;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 921:
              handler = 1315;
              r6 = r1[1];
              r19 = r1[2];
              r1[3] = r17;
              r19 = r19[17];
              r6 = r6[0];
              r19 = Reflect.apply(r19, r16, [r6]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 965:
              handler = 1315;
              if (r3 === r5) { block = 1099; continue; }
              if (r3 === r4) { block = 1080; continue; }
              r20 = r1[1];
              r20[1] = r0;
              r6 = r20[1];
              if (r6 === r11) { block = 1051; continue; }
              r6 = r1[2];
              r1[3] = r5;
              r19 = r6[20];
              r6 = {deviceToken: null};
              r20 = r20[1];
              r6.deviceToken = r20;
              r19 = Reflect.apply(r19, r16, [r13, r6]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 1051:
              handler = 1315;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {kind: "none"};
              r6 = {value: null, done: true};
              r6.value = r19;
              return r6;
            case 1080:
              handler = 1315;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1099:
              handler = 1315;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1108:
              handler = 1315;
              if (r3 === r5) { block = 1174; continue; }
              if (r3 === r4) { block = 1155; continue; }
              r6 = r1[2];
              r6 = r6[8];
              r19 = Reflect.apply(r6, r16, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 1155:
              handler = 1315;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1174:
              handler = 1315;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1183:
              handler = 1315;
              if (r3 === r5) { block = 1306; continue; }
              if (r3 === r4) { block = 1287; continue; }
              r1[2] = r14;
              r6 = H.scope(null);
              r1[1] = r6;
              r6[0] = r16;
              r19 = r1[0];
              if (!(r19 === r16)) { block = 1232; continue; }
              r21 = H.globalValue("Date");
              r20 = r21.now;
              r19 = Reflect.apply(r20, r21, []);
            case 1232:
              handler = 1315;
              r6[0] = r19;
              r6[1] = r16;
              r6[2] = r16;
              r6[3] = r16;
              r6[4] = r16;
              r6[5] = r16;
              r6[6] = r16;
              r6[7] = r16;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 1287:
              handler = 1315;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1306:
              handler = 1315;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1315:
              handler = -1;
              r6 = caught;
              r19 = r1[3];
              if (r17 === r19) { block = 1347; continue; }
              if (r5 === r19) { block = 1338; continue; }
              r1[4] = r18;
              block = 76; continue;
            case 1338:
              handler = -1;
              r1[4] = r7;
              block = 76; continue;
            case 1347:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1356:
              handler = -1;
              if (r3 === r5) { block = 1388; continue; }
              if (r3 === r4) { block = 1376; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1376:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1388:
              handler = -1;
              throw r0;
            case 1390:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2194(void 0);
};
