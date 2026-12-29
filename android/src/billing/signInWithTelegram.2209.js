// Metro 2209 · signInWithTelegram
module.exports = function(H) {
  // F2210
  function make2210(env) {
    return H.capture(function module2209(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make15602(scope);
      scope[5] = make15604(scope);
      scope[6] = make15606(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.signInWithTelegram = make15605(scope);
      exports.telegramLoginAvailable = make15603(scope);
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

  // F15602 · bridge
  function make15602(env) {
    return H.capture(function bridge() {
      var r0, r1, r2, r3;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = void 0;
              handler = 54;
              r0 = env;
              r0 = r0[3];
              r0 = r0.NativeModules;
              r2 = r0.DSHTelegramLogin;
              r1 = r2;
              r0 = null;
              if (!r2) { block = 52; continue; }
              r2 = r1;
              r2 = r2.signIn;
              r0 = null;
              if (!(typeof r2 === "function")) { block = 52; continue; }
              r0 = r1;
            case 52:
              handler = -1;
              return r0;
            case 54:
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

  // F15603 · telegramLoginAvailable
  function make15603(env) {
    return H.capture(function telegramLoginAvailable() {
      const value = env[4];
      const value2 = value();
      return value2 !== null;
    }, env);
  }

  // F15604 · apiBase
  function make15604(env) {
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

  // F15605 · signInWithTelegram
  function make15605(env) {
    return H.capture(function signInWithTelegram() {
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

  // F15606 · _signInWithTelegram
  function make15606(env) {
    return H.capture(function _signInWithTelegram() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26083(r4);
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

  // F26083
  function make26083(env) {
    return H.capture(function fn26083() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33561(scope));
    }, env);
  }

  // F33561 · ?anon_0_
  function make33561(env) {
    return H.capture(function fn33561() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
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
              if (r0 === r4) { block = 1354; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r22 = r2;
              r7 = 3;
              r5 = 1;
              r21 = 5;
              r20 = 0;
              r19 = "";
              r18 = env.p;
              r17 = void 0;
              r16 = "cancelled";
              r15 = "failed";
              r14 = globalThis;
              r13 = "/v1/tg/oidc/login";
              r12 = 4;
              r11 = null;
              r10 = 6;
              r9 = 401;
              r8 = 7;
              if (r22 === r7) { block = 1320; continue; }
            case 89:
              handler = 1259;
              r2 = r4;
              r1[5] = r4;
              r22 = r1[4];
              if (r20 === r22) { block = 1101; continue; }
              if (r5 === r22) { block = 971; continue; }
              if (r4 === r22) { block = 691; continue; }
              if (r7 === r22) { block = 658; continue; }
              if (r12 === r22) { block = 460; continue; }
              if (r21 === r22) { block = 427; continue; }
              if (r10 === r22) { block = 182; continue; }
              if (r3 === r5) { block = 173; continue; }
              if (!(r3 === r4)) { block = 253; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 173:
              handler = 1259;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 182:
              handler = 1259;
              if (r3 === r5) { block = 418; continue; }
              if (r3 === r4) { block = 395; continue; }
              r22 = r1[0];
              r22[4] = r0;
              r1[3] = r20;
              r23 = r22[4];
              r24 = r23 == r11;
              r22 = void 0;
              if (r24) { block = 227; continue; }
              r22 = r23.deviceToken;
            case 227:
              handler = 1259;
              if (!(typeof r22 === "string")) { block = 253; continue; }
              r22 = r1[0];
              r22 = r22[4];
              r22 = r22.deviceToken;
              if (!(r22 === r19)) { block = 322; continue; }
            case 253:
              handler = 1259;
              r22 = r1[0];
              r24 = r1[1];
              r23 = {ok: true, payment: null};
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[4];
              r24 = Reflect.apply(r25, r17, [r24]);
              r24 = r24.paymentFromPayload;
              r22 = r22[4];
              r22 = Reflect.apply(r24, r17, [r22]);
              r23.payment = r22;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 322:
              handler = 1259;
              r22 = r1[0];
              r23 = r1[1];
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[4];
              r23 = Reflect.apply(r24, r17, [r23]);
              r23 = r23.saveTelegramDevice;
              r22 = r22[4];
              r22 = r22.deviceToken;
              r23 = Reflect.apply(r23, r17, [r22]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 395:
              handler = 1259;
              r1[3] = r20;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 418:
              handler = 1259;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 427:
              handler = 1259;
              r1[3] = r20;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {ok: false, reason: "failed", messageKey: "account.usdtNetworkError"};
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 460:
              handler = 1259;
              if (r3 === r5) { block = 649; continue; }
              if (r3 === r4) { block = 626; continue; }
              r22 = r1[0];
              r22[3] = r0;
              r1[3] = r20;
              r22 = r22[3];
              r22 = r22.status;
              if (r22 === r9) { block = 597; continue; }
              r22 = r1[0];
              r22 = r22[3];
              r22 = r22.ok;
              if (r22) { block = 544; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {ok: false, reason: "failed", messageKey: "account.usdtNetworkError"};
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 544:
              handler = 1259;
              r22 = r1[0];
              r22[4] = r11;
              r1[3] = r7;
              r23 = r22[3];
              r22 = r23.json;
              r23 = Reflect.apply(r22, r23, []);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 597:
              handler = 1259;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {ok: false, reason: "failed", messageKey: "account.tgFailed"};
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 626:
              handler = 1259;
              r1[3] = r20;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 649:
              handler = 1259;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 658:
              handler = 1259;
              r1[3] = r20;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {ok: false, reason: "failed", messageKey: "account.usdtNetworkError"};
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 691:
              handler = 1259;
              if (r3 === r5) { block = 962; continue; }
              if (r3 === r4) { block = 939; continue; }
              r22 = r1[0];
              r22[1] = r0;
              r22 = r22[1];
              r24 = r22 == r11;
              r23 = void 0;
              if (r24) { block = 732; continue; }
              r23 = r22.idToken;
            case 732:
              handler = 1259;
              r22 = r19;
              if (!(typeof r23 === "string")) { block = 757; continue; }
              r23 = r1[0];
              r23 = r23[1];
              r22 = r23.idToken;
            case 757:
              handler = 1259;
              r28 = r1[0];
              r28[0] = r22;
              r1[3] = r20;
              r22 = r28[0];
              if (r22 === r19) { block = 910; continue; }
              r22 = r1[1];
              r1[3] = r4;
              r24 = H.globalValue("fetch");
              r22 = r22[5];
              r23 = Reflect.apply(r22, r17, []);
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r23 = Reflect.apply(r22, r19, [r23, r13]);
              r22 = {method: "POST", headers: null, body: null};
              r25 = {"Content-Type": "application/json"};
              r22.headers = r25;
              r27 = H.globalValue("JSON");
              r26 = r27.stringify;
              r25 = {idToken: null};
              r28 = r28[0];
              r25.idToken = r28;
              r25 = Reflect.apply(r26, r27, [r25]);
              r22.body = r25;
              r23 = Reflect.apply(r24, r17, [r23, r22]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 910:
              handler = 1259;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {ok: false, reason: "failed", messageKey: "account.loginFailed"};
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 939:
              handler = 1259;
              r1[3] = r20;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 962:
              handler = 1259;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 971:
              handler = 1259;
              r22 = r1[0];
              r23 = r1[2];
              r6 = r23;
              r1[3] = r20;
              r22[5] = r23;
              r23 = r22[5];
              r22 = H.globalValue("Error");
              r22 = r23 instanceof r22;
              r23 = r19;
              if (!r22) { block = 1023; continue; }
              r22 = r1[0];
              r22 = r22[5];
              r23 = r22.message;
            case 1023:
              handler = 1259;
              r22 = r1[0];
              r22[2] = r23;
              r24 = new RegExp("cancel", "i");
              r23 = r24.test;
              r22 = r22[2];
              r23 = Reflect.apply(r23, r24, [r22]);
              r22 = r15;
              if (!r23) { block = 1068; continue; }
              r22 = r16;
            case 1068:
              handler = 1259;
              r23 = {ok: false, reason: null, messageKey: "account.loginFailed"};
              r23.reason = r22;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 1101:
              handler = 1259;
              if (r3 === r5) { block = 1250; continue; }
              if (r3 === r4) { block = 1231; continue; }
              r1[1] = r18;
              r22 = H.scope(null);
              r1[0] = r22;
              r22[0] = r17;
              r22[1] = r17;
              r22[2] = r17;
              r22[3] = r17;
              r22[4] = r17;
              r23 = r18[4];
              r23 = Reflect.apply(r23, r17, []);
              if (r23) { block = 1186; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r25 = {ok: false, reason: "unavailable"};
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 1186:
              handler = 1259;
              r22[0] = r19;
              r1[3] = r5;
              r22 = r23.signIn;
              r23 = Reflect.apply(r22, r23, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1231:
              handler = 1259;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1250:
              handler = 1259;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1259:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[2] = r22;
              r22 = r1[3];
              if (r20 === r22) { block = 1311; continue; }
              if (r5 === r22) { block = 1302; continue; }
              if (r4 === r22) { block = 1293; continue; }
              r1[4] = r21;
              block = 89; continue;
            case 1293:
              handler = -1;
              r1[4] = r7;
              block = 89; continue;
            case 1302:
              handler = -1;
              r1[4] = r5;
              block = 89; continue;
            case 1311:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1320:
              handler = -1;
              if (r3 === r5) { block = 1352; continue; }
              if (r3 === r4) { block = 1340; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1340:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1352:
              handler = -1;
              throw r0;
            case 1354:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2210(void 0);
};
