// Metro 2194 · formatUsdtCode
module.exports = function(H) {
  // F2195
  function make2195(env) {
    return H.capture(function module2194(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.USDT_SUB_PREFIX = void 0;
      exports.formatUsdtCode = make15494(void 0);
      exports.isUsdtSub = make15492(scope);
      exports.normalizeUsdtCode = make15493(scope);
      exports.pickStrongerEntitlement = make15495(void 0);
      exports.redeemFailureKey = make15496(void 0);
      exports.USDT_SUB_PREFIX = "usdt:";
      scope[0] = "usdt:";
      scope[1] = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
      scope[2] = 12;
      return void 0;
    }, env);
  }

  // F15492 · isUsdtSub
  function make15492(env) {
    return H.capture(function isUsdtSub(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r1 = env;
        r2 = r3.startsWith;
        r1 = r1[0];
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F15493 · normalizeUsdtCode
  function make15493(env) {
    return H.capture(function normalizeUsdtCode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              if (!(typeof r1 === "string")) { block = 130; continue; }
              r4 = env;
              r0 = r1.toUpperCase;
              r3 = Reflect.apply(r0, r1, []);
              r2 = r3.replace;
              r1 = "";
              r0 = new RegExp("[^0-9A-Z]", "g");
              r0 = Reflect.apply(r2, r3, [r0, r1]);
              r2 = r0.length;
              r1 = r4[2];
              if (!(r2 === r1)) { block = 126; continue; }
              r3 = r0;
              r2 = H.begin(r3);
              r1 = void 0;
            case 74:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 124; continue; }
              handler = 117;
              r6 = r4[1];
              r5 = r6.includes;
              r5 = Reflect.apply(r5, r6, [r7]);
              if (r5) { block = 115; continue; }
              handler = -1;
              r5 = r2;
              H.close(r5, false);
              r5 = null;
              return r5;
            case 115:
              handler = 117;
              block = 74; continue;
            case 117:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 124:
              handler = -1;
              return r0;
            case 126:
              handler = -1;
              r0 = null;
              return r0;
            case 130:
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

  // F15494 · formatUsdtCode
  function make15494(env) {
    return H.capture(function formatUsdtCode(arg1) {
      const get_slice = arg1.slice;
      const value = Reflect.apply(get_slice, arg1, [0, 4]);
      const value2 = [];
      value2[0] = value;
      const get_slice2 = arg1.slice;
      const value3 = Reflect.apply(get_slice2, arg1, [4, 8]);
      value2[1] = value3;
      const get_slice3 = arg1.slice;
      const value4 = Reflect.apply(get_slice3, arg1, [8, 12]);
      value2[2] = value4;
      const get_filter = value2.filter;
      const value5 = make26043(void 0);
      const value6 = Reflect.apply(get_filter, value2, [value5]);
      const get_join = value6.join;
      return Reflect.apply(get_join, value6, ["-"]);
    }, env);
  }

  // F15495 · pickStrongerEntitlement
  function make15495(env) {
    return H.capture(function pickStrongerEntitlement(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.kind;
            r5 = "lifetime";
            if (r2 === r5) { block = 121; continue; }
            r2 = arg2;
            r4 = r2.kind;
            if (r4 === r5) { block = 121; continue; }
            r4 = r3.kind;
            r5 = "subscription";
            if (!(r4 === r5)) { block = 52; continue; }
            r4 = r2.kind;
            if (r4 === r5) { block = 86; continue; }
          case 52:
            r4 = r3.kind;
            if (r4 === r5) { block = 84; continue; }
            r4 = r2.kind;
            if (r4 === r5) { block = 82; continue; }
            r4 = {kind: "none"};
            return r4;
          case 82:
            return r2;
          case 84:
            return r3;
          case 86:
            r5 = r3.expiresAt;
            r1 = null;
            if (!(r5 == r1)) { block = 100; continue; }
            r5 = 0;
          case 100:
            r4 = r2.expiresAt;
            if (!(r4 == r1)) { block = 112; continue; }
            r4 = 0;
          case 112:
            if (!(r5 >= r4)) { block = 119; continue; }
            r2 = r3;
          case 119:
            return r2;
          case 121:
            r2 = {kind: "lifetime"};
            return r2;
        }
      }
    }, env);
  }

  // F15496 · redeemFailureKey
  function make15496(env) {
    return H.capture(function redeemFailureKey(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = 400;
      if (!(r1 === r0)) {
        r0 = 404;
        if (!(r1 === r0)) {
          r1 = "account.usdtNetworkError";
          return r1;
        }
      }
      r1 = "account.usdtCodeInvalid";
      return r1;
    }, env);
  }

  // F26043
  function make26043(env) {
    return H.capture(function fn26043(arg1) {
      return arg1 !== "";
    }, env);
  }

  return make2195(void 0);
};
