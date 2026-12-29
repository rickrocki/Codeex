// Metro 2191 · checkoutFailureKey
module.exports = function(H) {
  // F2192
  function make2192(env) {
    return H.capture(function module2191(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make15440(void 0);
      scope[5] = make15444(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CREEM_API_BASE = void 0;
      exports.CREEM_PRICE_LIFETIME = void 0;
      exports.CREEM_PRICE_MONTHLY = void 0;
      exports.CREEM_PRODUCT_LIFETIME = void 0;
      exports.CREEM_PRODUCT_MONTHLY = void 0;
      exports.CREEM_PUBLIC_KEY = void 0;
      exports.checkoutFailureKey = make15448(void 0);
      exports.claimsToEntitlement = make15447(void 0);
      exports.creemConfigured = make15443(scope);
      exports.creemStatusAction = make15446(void 0);
      exports.resolveCreemApiBase = make15441(scope);
      exports.resolveCreemPublicKey = make15442(scope);
      exports.verifyCreemToken = make15445(scope);
      exports.CREEM_API_BASE = "https://ai-hub-api.uxu.me";
      scope[2] = "https://ai-hub-api.uxu.me";
      exports.CREEM_PUBLIC_KEY = "6e36093e9d22668dd7edacfcaeb060f3dd3f894876d06ea2e6abfccb2ac970f0";
      scope[3] = "6e36093e9d22668dd7edacfcaeb060f3dd3f894876d06ea2e6abfccb2ac970f0";
      exports.CREEM_PRODUCT_MONTHLY = "aihub.monthly";
      exports.CREEM_PRODUCT_LIFETIME = "aihub.lifetime";
      exports.CREEM_PRICE_MONTHLY = "US$1.99";
      exports.CREEM_PRICE_LIFETIME = "US$19.99";
      return void 0;
    }, env);
  }

  // F15440 · trimmed
  function make15440(env) {
    return H.capture(function trimmed(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = arg1;
      r0 = "";
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F15441 · resolveCreemApiBase
  function make15441(env) {
    return H.capture(function resolveCreemApiBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r4 = void 0;
              r1 = void 0;
              r3 = r0[4];
              r2 = arg1;
              r4 = Reflect.apply(r3, r4, [r2]);
              r3 = "";
              if (r4 === r3) { block = 123; continue; }
              handler = 115;
              r2 = globalThis;
              r2 = H.globalValue("URL");
              r5 = void 0;
              r8 = r5;
              r7 = r4;
              r2 = Reflect.construct(r2, [r7]);
              r2 = H.isObject(r2) ? r2 : r5;
              r1 = r2;
              r5 = r2.protocol;
              r2 = "https:";
              if (!(r5 === r2)) { block = 109; continue; }
              r1 = r1.hostname;
              if (r1 === r3) { block = 109; continue; }
              r2 = r4.replace;
              r1 = new RegExp("\\/+$", "");
              r1 = Reflect.apply(r2, r4, [r1, r3]);
              handler = -1;
              return r1;
            case 109:
              handler = 115;
              r1 = r0[2];
              handler = -1;
              return r1;
            case 115:
              handler = -1;
              r1 = caught;
              r1 = r0[2];
              return r1;
            case 123:
              handler = -1;
              r0 = r0[2];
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

  // F15442 · resolveCreemPublicKey
  function make15442(env) {
    return H.capture(function resolveCreemPublicKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = "";
      if (!(!(typeof r2 === "string"))) {
        r0 = r2.trim;
        r1 = Reflect.apply(r0, r2, []);
      }
      r2 = new RegExp("^[0-9a-fA-F]{64}$", "");
      r0 = r2.test;
      r0 = Reflect.apply(r0, r2, [r1]);
      if (!(r0)) {
        r0 = env;
        r0 = r0[3];
        return r0;
      }
      r0 = r1.toLowerCase;
      r0 = Reflect.apply(r0, r1, []);
      return r0;
    }, env);
  }

  // F15443 · creemConfigured
  function make15443(env) {
    return H.capture(function creemConfigured() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r5 = arguments[0];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = r4[2];
      }
      r3 = arguments[1];
      if (!(!(r3 === r1))) {
        r3 = r4[3];
      }
      r3 = r3.length;
      r0 = 0;
      r1 = r3 > r0;
      if (r1) {
        r3 = r5.length;
        r1 = r3 > r0;
      }
      if (r1) {
        r4 = r5.includes;
        r3 = ".invalid";
        r3 = Reflect.apply(r4, r5, [r3]);
        r1 = !r3;
      }
      return r1;
    }, env);
  }

  // F15444 · decodeJsonPart
  function make15444(env) {
    return H.capture(function decodeJsonPart(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = void 0;
              r1 = void 0;
              handler = 102;
              r0 = env;
              r6 = arg1;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r7 = r0[0];
              r0 = r0[1];
              r4 = r0[0];
              r4 = Reflect.apply(r7, r5, [r4]);
              r4 = r4.utf8Text;
              r0 = r0[0];
              r0 = Reflect.apply(r7, r5, [r0]);
              r0 = r0.base64UrlToBytes;
              r0 = Reflect.apply(r0, r5, [r6]);
              r0 = Reflect.apply(r4, r5, [r0]);
              r2 = Reflect.apply(r2, r3, [r0]);
              r1 = r2;
              r0 = null;
              if (!r2) { block = 100; continue; }
              r2 = r1;
              r0 = null;
              if (!(typeof r2 === "object")) { block = 100; continue; }
              r0 = r1;
            case 100:
              handler = -1;
              return r0;
            case 102:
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

  // F15445 · verifyCreemToken
  function make15445(env) {
    return H.capture(function verifyCreemToken(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = arguments[1];
              r13 = void 0;
              if (!(r9 === r13)) { block = 26; continue; }
              r0 = globalThis;
              r1 = H.globalValue("Date");
              r0 = r1.now;
              r9 = Reflect.apply(r0, r1, []);
            case 26:
              handler = -1;
              r5 = env;
              r12 = arguments[2];
              if (!(r12 === r13)) { block = 40; continue; }
              r12 = r5[3];
            case 40:
              handler = -1;
              r7 = void 0;
              r2 = void 0;
              r0 = "";
              if (r12 === r0) { block = 649; continue; }
              r3 = arg1;
              r4 = globalThis;
              r1 = H.globalValue("String");
              if (r3) { block = 72; continue; }
              r3 = r0;
            case 72:
              handler = -1;
              r3 = Reflect.apply(r1, r13, [r3]);
              r1 = r3.split;
              r18 = ".";
              r3 = Reflect.apply(r1, r3, [r18]);
              r6 = r3.length;
              r1 = 3;
              if (!(r6 === r1)) { block = 645; continue; }
              r6 = r3;
              r1 = H.begin(r6);
              r3 = r6;
              step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
              r3 = r1;
              r3 = r3 === r13;
              r17 = void 0;
              if (r3) { block = 136; continue; }
              r17 = r8;
            case 136:
              handler = -1;
              r16 = void 0;
              if (r3) { block = 169; continue; }
              r8 = r6;
              step = H.next(r1); if (step) { r10 = step.value; } else { r1 = r10 = void 0; };
              r8 = r1;
              r8 = r8 === r13;
              r16 = void 0;
              r3 = r8;
              if (r8) { block = 169; continue; }
              r16 = r10;
              r3 = r8;
            case 169:
              handler = -1;
              r8 = void 0;
              if (r3) { block = 199; continue; }
              step = H.next(r1); if (step) { r10 = step.value; } else { r1 = r10 = void 0; };
              r6 = r1;
              r6 = r6 === r13;
              r8 = void 0;
              r3 = r6;
              if (r6) { block = 199; continue; }
              r8 = r10;
              r3 = r6;
            case 199:
              handler = -1;
              if (r3) { block = 205; continue; }
              H.close(r1, false);
            case 205:
              handler = -1;
              r1 = r5[5];
              r3 = Reflect.apply(r1, r13, [r17]);
              r1 = Reflect.apply(r1, r13, [r16]);
              if (!r3) { block = 225; continue; }
              if (r1) { block = 229; continue; }
            case 225:
              handler = -1;
              r6 = null;
              return r6;
            case 229:
              handler = 639;
              r14 = r5[0];
              r6 = r5[1];
              r5 = r6[0];
              r5 = Reflect.apply(r14, r13, [r5]);
              r5 = r5.base64UrlToBytes;
              r7 = Reflect.apply(r5, r13, [r8]);
              handler = -1;
              r2 = false;
              handler = 350;
              r8 = r6[1];
              r8 = Reflect.apply(r14, r13, [r8]);
              r11 = r8.ed25519;
              r10 = r11.verify;
              r8 = r7;
              r7 = r6[0];
              r7 = Reflect.apply(r14, r13, [r7]);
              r15 = r7.utf8Bytes;
              r7 = H.globalValue("HermesInternal");
              r7 = r7.concat;
              r7 = Reflect.apply(r7, r0, [r17, r18, r16]);
              r7 = Reflect.apply(r15, r13, [r7]);
              r6 = r6[0];
              r6 = Reflect.apply(r14, r13, [r6]);
              r6 = r6.hexToBytes;
              r6 = Reflect.apply(r6, r13, [r12]);
              r2 = Reflect.apply(r10, r11, [r8, r7, r6]);
              block = 354; continue;
            case 350:
              handler = -1;
              r6 = caught;
              r2 = false;
            case 354:
              handler = -1;
              if (r2) { block = 361; continue; }
              r2 = null;
              return r2;
            case 361:
              handler = -1;
              r2 = r1.sub;
              r8 = r0;
              if (!(typeof r2 === "string")) { block = 384; continue; }
              r8 = r1.sub;
            case 384:
              handler = -1;
              r5 = r1.plan;
              r2 = "monthly";
              if (r5 === r2) { block = 428; continue; }
              r5 = r1.plan;
              r2 = "quarter";
              if (r5 === r2) { block = 428; continue; }
              r5 = r1.plan;
              r2 = "lifetime";
              r7 = null;
              if (!(r5 === r2)) { block = 434; continue; }
            case 428:
              handler = -1;
              r7 = r1.plan;
            case 434:
              handler = -1;
              r5 = r1.exp;
              r2 = 0;
              r6 = 0;
              if (!(typeof r5 === "number")) { block = 485; continue; }
              r11 = H.globalValue("Number");
              r10 = r11.isFinite;
              r5 = r1.exp;
              r5 = Reflect.apply(r10, r11, [r5]);
              r6 = 0;
              if (!r5) { block = 485; continue; }
              r6 = r1.exp;
            case 485:
              handler = -1;
              r10 = r1.iat;
              r5 = 0;
              if (!(typeof r10 === "number")) { block = 534; continue; }
              r11 = H.globalValue("Number");
              r10 = r11.isFinite;
              r4 = r1.iat;
              r4 = Reflect.apply(r10, r11, [r4]);
              r5 = 0;
              if (!r4) { block = 534; continue; }
              r5 = r1.iat;
            case 534:
              handler = -1;
              if (r8 === r0) { block = 635; continue; }
              r0 = null;
              if (r7 === r0) { block = 635; continue; }
              if (r6 <= r2) { block = 635; continue; }
              r4 = 1000;
              r1 = r6 * r4;
              if (r1 <= r9) { block = 633; continue; }
              r1 = {sub: null, plan: null, expiresAt: null, issuedAt: null, kid: null};
              r1.sub = r8;
              r1.plan = r7;
              r6 = r6 * r4;
              r1.expiresAt = r6;
              r6 = r5 > r2;
              r2 = 0;
              if (!r6) { block = 601; continue; }
              r2 = r5 * r4;
            case 601:
              handler = -1;
              r1.issuedAt = r2;
              r4 = r3.kid;
              r2 = null;
              if (!(typeof r4 === "string")) { block = 627; continue; }
              r2 = r3.kid;
            case 627:
              handler = -1;
              r1.kid = r2;
              return r1;
            case 633:
              handler = -1;
              return r0;
            case 635:
              handler = -1;
              r0 = null;
              return r0;
            case 639:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 645:
              handler = -1;
              r0 = null;
              return r0;
            case 649:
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

  // F15446 · creemStatusAction
  function make15446(env) {
    return H.capture(function creemStatusAction(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = 401;
      if (!(r1 === r0)) {
        r0 = 403;
        if (!(r1 === r0)) {
          r0 = 404;
          if (!(r1 === r0)) {
            r1 = "fallback";
            return r1;
          }
        }
        r1 = "clear";
        return r1;
      }
      r1 = "fallback";
      return r1;
    }, env);
  }

  // F15447 · claimsToEntitlement
  function make15447(env) {
    return H.capture(function claimsToEntitlement(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = globalThis;
        r2 = H.globalValue("Date");
        r1 = r2.now;
        r3 = Reflect.apply(r1, r2, []);
      }
      r2 = arg1;
      r4 = r2.plan;
      r1 = "lifetime";
      if (!(r4 === r1)) {
        r1 = r2.expiresAt;
        if (!(r1 <= r3)) {
          r1 = {kind: "subscription", expiresAt: null};
          r2 = r2.expiresAt;
          r1.expiresAt = r2;
          return r1;
        }
        r1 = {kind: "none"};
        return r1;
      }
      r1 = {kind: "lifetime"};
      return r1;
    }, env);
  }

  // F15448 · checkoutFailureKey
  function make15448(env) {
    return H.capture(function checkoutFailureKey(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = "unconfigured";
      if (!(r1 === r0)) {
        r0 = "login";
        if (!(r1 === r0)) {
          r0 = "account.checkoutFailed";
          return r0;
        }
        r0 = "account.signInHint";
        return r0;
      }
      r0 = "account.unconfigured";
      return r0;
    }, env);
  }

  return make2192(void 0);
};
