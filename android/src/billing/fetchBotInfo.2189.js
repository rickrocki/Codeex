// Metro 2189 · fetchBotInfo
module.exports = function(H) {
  // F2190
  function make2190(env) {
    return H.capture(function module2189(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make15396(scope);
      scope[5] = make15398(scope);
      scope[6] = make15400(scope);
      scope[7] = make15402(scope);
      const fn_fetchBotInfo = make15403(scope);
      scope[8] = fn_fetchBotInfo;
      scope[9] = make15404(scope);
      scope[10] = make15406(scope);
      scope[11] = make15408(scope);
      scope[12] = make15410(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.claimTelegramLink = make15399(scope);
      exports.fetchBotInfo = fn_fetchBotInfo;
      exports.fetchUsdtChains = make15409(scope);
      exports.fetchUsdtPrices = make15407(scope);
      exports.openBot = make15405(scope);
      exports.openTelegram = make15401(scope);
      exports.startTelegramLink = make15397(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F15396 · apiBase
  function make15396(env) {
    return H.capture(function apiBase() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_creemRuntimeConfig = value4.creemRuntimeConfig;
      const value5 = get_creemRuntimeConfig();
      return value5.apiBase;
    }, env);
  }

  // F15397 · startTelegramLink
  function make15397(env) {
    return H.capture(function startTelegramLink(arg1) {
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

  // F15398 · _startTelegramLink
  function make15398(env) {
    return H.capture(function _startTelegramLink() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26011(r4);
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

  // F15399 · claimTelegramLink
  function make15399(env) {
    return H.capture(function claimTelegramLink(arg1) {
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

  // F15400 · _claimTelegramLink
  function make15400(env) {
    return H.capture(function _claimTelegramLink() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26012(r4);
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

  // F15401 · openTelegram
  function make15401(env) {
    return H.capture(function openTelegram(arg1) {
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

  // F15402 · _openTelegram
  function make15402(env) {
    return H.capture(function _openTelegram() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26013(r4);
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

  // F15403 · fetchBotInfo
  function make15403(env) {
    return H.capture(function fetchBotInfo() {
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

  // F15404 · _fetchBotInfo
  function make15404(env) {
    return H.capture(function _fetchBotInfo() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26014(r4);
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

  // F15405 · openBot
  function make15405(env) {
    return H.capture(function openBot(arg1) {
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

  // F15406 · _openBot
  function make15406(env) {
    return H.capture(function _openBot() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26015(r4);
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

  // F15407 · fetchUsdtPrices
  function make15407(env) {
    return H.capture(function fetchUsdtPrices() {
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

  // F15408 · _fetchUsdtPrices
  function make15408(env) {
    return H.capture(function _fetchUsdtPrices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26016(r4);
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

  // F15409 · fetchUsdtChains
  function make15409(env) {
    return H.capture(function fetchUsdtChains() {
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

  // F15410 · _fetchUsdtChains
  function make15410(env) {
    return H.capture(function _fetchUsdtChains() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26017(r4);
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

  // F26011
  function make26011(env) {
    return H.capture(function fn26011(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make33498(scope));
    }, env);
  }

  // F26012
  function make26012(env) {
    return H.capture(function fn26012(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33499(scope));
    }, env);
  }

  // F26013
  function make26013(env) {
    return H.capture(function fn26013(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make33500(scope));
    }, env);
  }

  // F26014
  function make26014(env) {
    return H.capture(function fn26014() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33501(scope));
    }, env);
  }

  // F26015
  function make26015(env) {
    return H.capture(function fn26015(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33502(scope));
    }, env);
  }

  // F26016
  function make26016(env) {
    return H.capture(function fn26016() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33503(scope));
    }, env);
  }

  // F26017
  function make26017(env) {
    return H.capture(function fn26017() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make33504(scope));
    }, env);
  }

  // F33498 · ?anon_0_
  function make33498(env) {
    return H.capture(function fn33498(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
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
              if (r0 === r4) { block = 1006; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = globalThis;
              r13 = env.p;
              r12 = "/v1/tg/link/start";
              r11 = "";
              r10 = null;
              r9 = 4;
              r8 = 404;
              if (r6 === r7) { block = 972; continue; }
            case 72:
              handler = 931;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r16 === r6) { block = 723; continue; }
              if (r5 === r6) { block = 690; continue; }
              if (r4 === r6) { block = 492; continue; }
              if (r7 === r6) { block = 459; continue; }
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 427; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r1[3] = r16;
              r17 = r6[1];
              r18 = r17 == r10;
              r6 = void 0;
              if (r18) { block = 156; continue; }
              r6 = r17.linkCode;
            case 156:
              handler = 931;
              r17 = r11;
              if (!(typeof r6 === "string")) { block = 181; continue; }
              r6 = r1[1];
              r6 = r6[1];
              r17 = r6.linkCode;
            case 181:
              handler = 931;
              r6 = r1[1];
              r6[2] = r17;
              r17 = r6[1];
              r18 = r17 == r10;
              r6 = void 0;
              if (r18) { block = 208; continue; }
              r6 = r17.botUrl;
            case 208:
              handler = 931;
              r17 = r11;
              if (!(typeof r6 === "string")) { block = 233; continue; }
              r6 = r1[1];
              r6 = r6[1];
              r17 = r6.botUrl;
            case 233:
              handler = 931;
              r6 = r1[1];
              r6[3] = r17;
              r6 = r6[1];
              r18 = r6 == r10;
              r17 = void 0;
              if (r18) { block = 260; continue; }
              r17 = r6.expiresAt;
            case 260:
              handler = 931;
              r6 = 0;
              if (!(typeof r17 === "number")) { block = 284; continue; }
              r17 = r1[1];
              r17 = r17[1];
              r6 = r17.expiresAt;
            case 284:
              handler = 931;
              r18 = r1[1];
              r18[4] = r6;
              r6 = r18[2];
              if (r6 === r11) { block = 398; continue; }
              r6 = r18[3];
              if (r6 === r11) { block = 398; continue; }
              r6 = r18[4];
              if (r6 === r16) { block = 398; continue; }
              r17 = {ok: true, value: null};
              r6 = {linkCode: null, botUrl: null, startsAt: null, expiresAt: null};
              r19 = r18[2];
              r6.linkCode = r19;
              r19 = r18[3];
              r6.botUrl = r19;
              r20 = H.globalValue("Date");
              r19 = r20.now;
              r19 = Reflect.apply(r19, r20, []);
              r6.startsAt = r19;
              r18 = r18[4];
              r6.expiresAt = r18;
              r17.value = r6;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 398:
              handler = 931;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {ok: false, messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 427:
              handler = 931;
              r1[3] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 450:
              handler = 931;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 459:
              handler = 931;
              r1[3] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {ok: false, messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 492:
              handler = 931;
              if (r3 === r5) { block = 681; continue; }
              if (r3 === r4) { block = 658; continue; }
              r6 = r1[1];
              r6[0] = r0;
              r1[3] = r16;
              r6 = r6[0];
              r6 = r6.status;
              if (r6 === r8) { block = 629; continue; }
              r6 = r1[1];
              r6 = r6[0];
              r6 = r6.ok;
              if (r6) { block = 576; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {ok: false, messageKey: "account.tgFailed"};
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 576:
              handler = 931;
              r6 = r1[1];
              r6[1] = r10;
              r1[3] = r4;
              r17 = r6[0];
              r6 = r17.json;
              r17 = Reflect.apply(r6, r17, []);
              r1[2] = r9;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 629:
              handler = 931;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {ok: false, messageKey: "account.usdtCodeInvalid"};
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 658:
              handler = 931;
              r1[3] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 681:
              handler = 931;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 690:
              handler = 931;
              r1[3] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {ok: false, messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 723:
              handler = 931;
              if (r3 === r5) { block = 922; continue; }
              if (r3 === r4) { block = 903; continue; }
              r6 = H.scope(null);
              r1[1] = r6;
              r23 = r1[0];
              r6[0] = r15;
              r6[1] = r15;
              r6[2] = r15;
              r6[3] = r15;
              r6[4] = r15;
              r1[3] = r5;
              r18 = H.globalValue("fetch");
              r6 = r13[4];
              r17 = Reflect.apply(r6, r15, []);
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r17 = Reflect.apply(r6, r11, [r17, r12]);
              r6 = {method: "POST", headers: null, body: null};
              r19 = {"Content-Type": "application/json"};
              r6.headers = r19;
              r21 = H.globalValue("JSON");
              r20 = r21.stringify;
              if (r23) { block = 848; continue; }
              r19 = {};
              block = 861; continue;
            case 848:
              handler = 931;
              r22 = {code: null};
              r22.code = r23;
              r19 = r22;
            case 861:
              handler = 931;
              r19 = Reflect.apply(r20, r21, [r19]);
              r6.body = r19;
              r17 = Reflect.apply(r18, r15, [r17, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 903:
              handler = 931;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 922:
              handler = 931;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 931:
              handler = -1;
              r6 = caught;
              r17 = r1[3];
              if (r16 === r17) { block = 963; continue; }
              if (r5 === r17) { block = 954; continue; }
              r1[2] = r7;
              block = 72; continue;
            case 954:
              handler = -1;
              r1[2] = r5;
              block = 72; continue;
            case 963:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 972:
              handler = -1;
              if (r3 === r5) { block = 1004; continue; }
              if (r3 === r4) { block = 992; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 992:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1004:
              handler = -1;
              throw r0;
            case 1006:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33499 · ?anon_0_
  function make33499(env) {
    return H.capture(function fn33499(arg1) {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1096; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = env.p;
              r17 = void 0;
              r16 = globalThis;
              r15 = "/v1/tg/link/claim";
              r14 = "";
              r13 = null;
              r12 = 4;
              r11 = 410;
              r10 = 409;
              r9 = 5;
              r8 = false;
              if (r6 === r7) { block = 1062; continue; }
            case 83:
              handler = 1021;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r19 === r6) { block = 827; continue; }
              if (r5 === r6) { block = 794; continue; }
              if (r4 === r6) { block = 547; continue; }
              if (r7 === r6) { block = 514; continue; }
              if (r12 === r6) { block = 162; continue; }
              if (r3 === r5) { block = 153; continue; }
              if (!(r3 === r4)) { block = 236; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 153:
              handler = 1021;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 162:
              handler = 1021;
              if (r3 === r5) { block = 505; continue; }
              if (r3 === r4) { block = 482; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r1[3] = r19;
              r20 = r6[1];
              r21 = r20 == r13;
              r6 = void 0;
              if (r21) { block = 207; continue; }
              r6 = r20.deviceToken;
            case 207:
              handler = 1021;
              if (!(typeof r6 === "string")) { block = 236; continue; }
              r6 = r1[1];
              r6 = r6[1];
              r6 = r6.deviceToken;
              if (!(r6 === r14)) { block = 409; continue; }
            case 236:
              handler = 1021;
              r6 = r1[1];
              r20 = r1[2];
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r17, [r20]);
              r21 = r20.paymentFromPayload;
              r20 = r6[1];
              r20 = Reflect.apply(r21, r17, [r20]);
              r6[2] = r20;
              r20 = r6[2];
              r6 = r1[1];
              if (r20) { block = 372; continue; }
              r21 = r6[1];
              r22 = r21 == r13;
              r20 = void 0;
              if (r22) { block = 310; continue; }
              r20 = r21.entitled;
            case 310:
              handler = 1021;
              if (r20 === r8) { block = 343; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {status: "failed", messageKey: "account.usdtNetworkError"};
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 343:
              handler = 1021;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {status: "linked"};
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 372:
              handler = 1021;
              r20 = {status: "ok", payment: null};
              r6 = r6[2];
              r20.payment = r6;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 409:
              handler = 1021;
              r6 = r1[1];
              r20 = r1[2];
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.saveTelegramDevice;
              r6 = r6[1];
              r6 = r6.deviceToken;
              r20 = Reflect.apply(r20, r17, [r6]);
              r1[4] = r9;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 482:
              handler = 1021;
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 505:
              handler = 1021;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 514:
              handler = 1021;
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "failed", messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 547:
              handler = 1021;
              if (r3 === r5) { block = 785; continue; }
              if (r3 === r4) { block = 762; continue; }
              r6 = r1[1];
              r6[0] = r0;
              r1[3] = r19;
              r6 = r6[0];
              r6 = r6.status;
              if (r6 === r10) { block = 733; continue; }
              r6 = r1[1];
              r6 = r6[0];
              r6 = r6.status;
              if (r6 === r11) { block = 704; continue; }
              r6 = r1[1];
              r6 = r6[0];
              r6 = r6.ok;
              if (r6) { block = 651; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "failed", messageKey: "account.tgFailed"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 651:
              handler = 1021;
              r6 = r1[1];
              r6[1] = r13;
              r1[3] = r4;
              r20 = r6[0];
              r6 = r20.json;
              r20 = Reflect.apply(r6, r20, []);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 704:
              handler = 1021;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "expired", messageKey: "account.tgExpired"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 733:
              handler = 1021;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "pending"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 762:
              handler = 1021;
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 785:
              handler = 1021;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 794:
              handler = 1021;
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "failed", messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 827:
              handler = 1021;
              if (r3 === r5) { block = 1012; continue; }
              if (r3 === r4) { block = 993; continue; }
              r1[2] = r18;
              r6 = H.scope(null);
              r1[1] = r6;
              r25 = r1[0];
              r6[0] = r17;
              r6[1] = r17;
              r6[2] = r17;
              r1[3] = r5;
              r21 = H.globalValue("fetch");
              r6 = r18[4];
              r20 = Reflect.apply(r6, r17, []);
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r20 = Reflect.apply(r6, r14, [r20, r15]);
              r6 = {method: "POST", headers: null, body: null};
              r22 = {"Content-Type": "application/json"};
              r6.headers = r22;
              r24 = H.globalValue("JSON");
              r23 = r24.stringify;
              r22 = {linkCode: null};
              r22.linkCode = r25;
              r22 = Reflect.apply(r23, r24, [r22]);
              r6.body = r22;
              r20 = Reflect.apply(r21, r17, [r20, r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 993:
              handler = 1021;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1012:
              handler = 1021;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1021:
              handler = -1;
              r6 = caught;
              r20 = r1[3];
              if (r19 === r20) { block = 1053; continue; }
              if (r5 === r20) { block = 1044; continue; }
              r1[4] = r7;
              block = 83; continue;
            case 1044:
              handler = -1;
              r1[4] = r5;
              block = 83; continue;
            case 1053:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1062:
              handler = -1;
              if (r3 === r5) { block = 1094; continue; }
              if (r3 === r4) { block = 1082; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1082:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1094:
              handler = -1;
              throw r0;
            case 1096:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33500 · ?anon_0_
  function make33500(env) {
    return H.capture(function fn33500(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 302; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              if (r6 === r7) { block = 268; continue; }
            case 47:
              handler = 240;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r9 === r6) { block = 148; continue; }
              if (r5 === r6) { block = 125; continue; }
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 93; continue; }
              r1[3] = r9;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 93:
              handler = 240;
              r1[3] = r9;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 116:
              handler = 240;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 125:
              handler = 240;
              r1[3] = r9;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 148:
              handler = 240;
              if (r3 === r5) { block = 231; continue; }
              if (r3 === r4) { block = 212; continue; }
              r11 = r1[0];
              r1[3] = r5;
              r6 = r8[3];
              r10 = r6.Linking;
              r6 = r10.openURL;
              r10 = Reflect.apply(r6, r10, [r11]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 212:
              handler = 240;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 231:
              handler = 240;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 240:
              handler = -1;
              r6 = caught;
              r10 = r1[3];
              if (r9 === r10) { block = 259; continue; }
              r1[2] = r5;
              block = 47; continue;
            case 259:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 268:
              handler = -1;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 288; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 288:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 300:
              handler = -1;
              throw r0;
            case 302:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F33501 · ?anon_0_
  function make33501(env) {
    return H.capture(function fn33501() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 679; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = globalThis;
              r12 = env.p;
              r11 = "/v1/tg/bot";
              r10 = "";
              r9 = 4;
              if (r6 === r7) { block = 645; continue; }
            case 64:
              handler = 604;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r15 === r6) { block = 475; continue; }
              if (r5 === r6) { block = 456; continue; }
              if (r4 === r6) { block = 328; continue; }
              if (r7 === r6) { block = 309; continue; }
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 277; continue; }
              r6 = r1[0];
              r6[1] = r0;
              r6 = r6[1];
              r6 = r6.username;
              r16 = r10;
              if (!(typeof r6 === "string")) { block = 160; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r16 = r6.username;
            case 160:
              handler = 604;
              r6 = r1[0];
              r6[2] = r16;
              r6 = r6[1];
              r16 = r6.url;
              r6 = r10;
              if (!(typeof r16 === "string")) { block = 201; continue; }
              r16 = r1[0];
              r16 = r16[1];
              r6 = r16.url;
            case 201:
              handler = 604;
              r17 = r1[0];
              r17[3] = r6;
              r6 = r17[2];
              r16 = null;
              if (r6 === r10) { block = 254; continue; }
              r6 = r17[3];
              r16 = null;
              if (r6 === r10) { block = 254; continue; }
              r6 = {username: null, url: null};
              r18 = r17[2];
              r6.username = r18;
              r17 = r17[3];
              r6.url = r17;
              r16 = r6;
            case 254:
              handler = 604;
              r1[2] = r15;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 277:
              handler = 604;
              r1[2] = r15;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 300:
              handler = 604;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 309:
              handler = 604;
              r1[2] = r15;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 328:
              handler = 604;
              if (r3 === r5) { block = 447; continue; }
              if (r3 === r4) { block = 424; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r1[2] = r15;
              r6 = r6[0];
              r6 = r6.ok;
              if (r6) { block = 375; continue; }
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 375:
              handler = 604;
              r6 = r1[0];
              r1[2] = r4;
              r16 = r6[0];
              r6 = r16.json;
              r16 = Reflect.apply(r6, r16, []);
              r1[1] = r9;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 424:
              handler = 604;
              r1[2] = r15;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 447:
              handler = 604;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 456:
              handler = 604;
              r1[2] = r15;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 475:
              handler = 604;
              if (r3 === r5) { block = 595; continue; }
              if (r3 === r4) { block = 576; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r14;
              r6[1] = r14;
              r6[2] = r14;
              r6[3] = r14;
              r1[2] = r5;
              r16 = H.globalValue("fetch");
              r6 = r12[4];
              r17 = Reflect.apply(r6, r14, []);
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r10, [r17, r11]);
              r16 = Reflect.apply(r16, r14, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 576:
              handler = 604;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 595:
              handler = 604;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 604:
              handler = -1;
              r6 = caught;
              r16 = r1[2];
              if (r15 === r16) { block = 636; continue; }
              if (r5 === r16) { block = 627; continue; }
              r1[1] = r7;
              block = 64; continue;
            case 627:
              handler = -1;
              r1[1] = r5;
              block = 64; continue;
            case 636:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 645:
              handler = -1;
              if (r3 === r5) { block = 677; continue; }
              if (r3 === r4) { block = 665; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 665:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 677:
              handler = -1;
              throw r0;
            case 679:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F33502 · ?anon_0_
  function make33502(env) {
    return H.capture(function fn33502(arg1) {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 491; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r5 = 1;
              r10 = globalThis;
              r9 = "?start=";
              r8 = "";
              if (r6 === r7) { block = 457; continue; }
            case 61:
              handler = 429;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r13 === r6) { block = 332; continue; }
              if (r5 === r6) { block = 169; continue; }
              if (r4 === r6) { block = 146; continue; }
              if (r3 === r5) { block = 137; continue; }
              if (r3 === r4) { block = 114; continue; }
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 114:
              handler = 429;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 137:
              handler = 429;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 146:
              handler = 429;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 169:
              handler = 429;
              if (r3 === r5) { block = 323; continue; }
              if (r3 === r4) { block = 304; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r14 = r6[1];
              if (r14) { block = 217; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: false, done: true};
              return r14;
            case 217:
              handler = 429;
              r14 = r1[2];
              r1[3] = r5;
              r14 = r14[3];
              r15 = r14.Linking;
              r14 = r15.openURL;
              r16 = r6[1];
              r17 = r16.url;
              r16 = r6[0];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r8, [r17, r9, r16]);
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 304:
              handler = 429;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 323:
              handler = 429;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 332:
              handler = 429;
              if (r3 === r5) { block = 420; continue; }
              if (r3 === r4) { block = 401; continue; }
              r1[2] = r12;
              r6 = H.scope(null);
              r1[1] = r6;
              r14 = r1[0];
              r6[0] = r14;
              r6[1] = r11;
              r6 = r12[8];
              r14 = Reflect.apply(r6, r11, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 401:
              handler = 429;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 420:
              handler = 429;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 429:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 448; continue; }
              r1[4] = r4;
              block = 61; continue;
            case 448:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 457:
              handler = -1;
              if (r3 === r5) { block = 489; continue; }
              if (r3 === r4) { block = 477; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 477:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 489:
              handler = -1;
              throw r0;
            case 491:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33503 · ?anon_0_
  function make33503(env) {
    return H.capture(function fn33503() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 747; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = globalThis;
              r12 = env.p;
              r11 = "/v1/usdt/prices";
              r10 = "";
              r9 = 4;
              if (r6 === r7) { block = 713; continue; }
            case 64:
              handler = 672;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r15 === r6) { block = 539; continue; }
              if (r5 === r6) { block = 520; continue; }
              if (r4 === r6) { block = 392; continue; }
              if (r7 === r6) { block = 373; continue; }
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 341; continue; }
              r6 = r1[0];
              r6[1] = r0;
              r6 = r6[1];
              r6 = r6.monthly;
              r16 = r10;
              if (!(typeof r6 === "string")) { block = 160; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r16 = r6.monthly;
            case 160:
              handler = 672;
              r6 = r1[0];
              r6[2] = r16;
              r6 = r6[1];
              r6 = r6.quarter;
              r16 = r10;
              if (!(typeof r6 === "string")) { block = 203; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r16 = r6.quarter;
            case 203:
              handler = 672;
              r6 = r1[0];
              r6[3] = r16;
              r6 = r6[1];
              r16 = r6.lifetime;
              r6 = r10;
              if (!(typeof r16 === "string")) { block = 246; continue; }
              r16 = r1[0];
              r16 = r16[1];
              r6 = r16.lifetime;
            case 246:
              handler = 672;
              r17 = r1[0];
              r17[4] = r6;
              r6 = r17[2];
              r16 = null;
              if (!r6) { block = 318; continue; }
              r6 = r17[3];
              r16 = null;
              if (!r6) { block = 318; continue; }
              r6 = r17[4];
              r16 = null;
              if (!r6) { block = 318; continue; }
              r6 = {monthly: null, quarter: null, lifetime: null};
              r18 = r17[2];
              r6.monthly = r18;
              r18 = r17[3];
              r6.quarter = r18;
              r17 = r17[4];
              r6.lifetime = r17;
              r16 = r6;
            case 318:
              handler = 672;
              r1[2] = r15;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 341:
              handler = 672;
              r1[2] = r15;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 364:
              handler = 672;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 373:
              handler = 672;
              r1[2] = r15;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 392:
              handler = 672;
              if (r3 === r5) { block = 511; continue; }
              if (r3 === r4) { block = 488; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r1[2] = r15;
              r6 = r6[0];
              r6 = r6.ok;
              if (r6) { block = 439; continue; }
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 439:
              handler = 672;
              r6 = r1[0];
              r1[2] = r4;
              r16 = r6[0];
              r6 = r16.json;
              r16 = Reflect.apply(r6, r16, []);
              r1[1] = r9;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 488:
              handler = 672;
              r1[2] = r15;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 511:
              handler = 672;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 520:
              handler = 672;
              r1[2] = r15;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 539:
              handler = 672;
              if (r3 === r5) { block = 663; continue; }
              if (r3 === r4) { block = 644; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r14;
              r6[1] = r14;
              r6[2] = r14;
              r6[3] = r14;
              r6[4] = r14;
              r1[2] = r5;
              r16 = H.globalValue("fetch");
              r6 = r12[4];
              r17 = Reflect.apply(r6, r14, []);
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r10, [r17, r11]);
              r16 = Reflect.apply(r16, r14, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 644:
              handler = 672;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 663:
              handler = 672;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 672:
              handler = -1;
              r6 = caught;
              r16 = r1[2];
              if (r15 === r16) { block = 704; continue; }
              if (r5 === r16) { block = 695; continue; }
              r1[1] = r7;
              block = 64; continue;
            case 695:
              handler = -1;
              r1[1] = r5;
              block = 64; continue;
            case 704:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 713:
              handler = -1;
              if (r3 === r5) { block = 745; continue; }
              if (r3 === r4) { block = 733; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 733:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 745:
              handler = -1;
              throw r0;
            case 747:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F33504 · ?anon_0_
  function make33504(env) {
    return H.capture(function fn33504() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 627; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = globalThis;
              r12 = env.p;
              r11 = "/v1/usdt/chains";
              r10 = "";
              r9 = 4;
              r8 = null;
              if (r6 === r7) { block = 593; continue; }
            case 66:
              handler = 552;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r15 === r6) { block = 431; continue; }
              if (r5 === r6) { block = 404; continue; }
              if (r4 === r6) { block = 265; continue; }
              if (r7 === r6) { block = 238; continue; }
              if (r3 === r5) { block = 229; continue; }
              if (r3 === r4) { block = 206; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r6 = r6[1];
              r6 = r6.chains;
              r1[0] = r6;
              if (!(r6 == r8)) { block = 149; continue; }
              r6 = [];
              r1[0] = r6;
            case 149:
              handler = 552;
              r17 = r1[0];
              r16 = r17.map;
              r6 = make37275(r14);
              r17 = Reflect.apply(r16, r17, [r6]);
              r16 = r17.filter;
              r6 = make37276(r14);
              r16 = Reflect.apply(r16, r17, [r6]);
              r1[3] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 206:
              handler = 552;
              r1[3] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 229:
              handler = 552;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 238:
              handler = 552;
              r1[3] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r16 = [];
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 265:
              handler = 552;
              if (r3 === r5) { block = 395; continue; }
              if (r3 === r4) { block = 372; continue; }
              r6 = r1[1];
              r6[0] = r0;
              r1[3] = r15;
              r6 = r6[0];
              r6 = r6.ok;
              if (r6) { block = 323; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r16 = [];
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 323:
              handler = 552;
              r6 = r1[1];
              r1[3] = r4;
              r16 = r6[0];
              r6 = r16.json;
              r16 = Reflect.apply(r6, r16, []);
              r1[2] = r9;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 372:
              handler = 552;
              r1[3] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 395:
              handler = 552;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 404:
              handler = 552;
              r1[3] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r16 = [];
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 431:
              handler = 552;
              if (r3 === r5) { block = 543; continue; }
              if (r3 === r4) { block = 524; continue; }
              r6 = H.scope(null);
              r1[1] = r6;
              r6[0] = r14;
              r6[1] = r14;
              r1[3] = r5;
              r16 = H.globalValue("fetch");
              r6 = r12[4];
              r17 = Reflect.apply(r6, r14, []);
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r10, [r17, r11]);
              r16 = Reflect.apply(r16, r14, [r6]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 524:
              handler = 552;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 543:
              handler = 552;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 552:
              handler = -1;
              r6 = caught;
              r16 = r1[3];
              if (r15 === r16) { block = 584; continue; }
              if (r5 === r16) { block = 575; continue; }
              r1[2] = r7;
              block = 66; continue;
            case 575:
              handler = -1;
              r1[2] = r5;
              block = 66; continue;
            case 584:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 593:
              handler = -1;
              if (r3 === r5) { block = 625; continue; }
              if (r3 === r4) { block = 613; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 613:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 625:
              handler = -1;
              throw r0;
            case 627:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F37275
  function make37275(env) {
    return H.capture(function fn37275(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = r2.id;
      r1 = "";
      r3 = r1;
      if (!(!(typeof r0 === "string"))) {
        r3 = r2.id;
      }
      r0 = {id: null, label: null};
      r0.id = r3;
      r3 = r2.label;
      if (!(!(typeof r3 === "string"))) {
        r1 = r2.label;
      }
      r0.label = r1;
      return r0;
    }, env);
  }

  // F37276
  function make37276(env) {
    return H.capture(function fn37276(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.id;
      r3 = "";
      r0 = r4 !== r3;
      if (r0) {
        r2 = r2.label;
        r0 = r2 !== r3;
      }
      return r0;
    }, env);
  }

  return make2190(void 0);
};
