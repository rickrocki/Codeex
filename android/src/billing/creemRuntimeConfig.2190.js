// Metro 2190 · creemRuntimeConfig
module.exports = function(H) {
  // F2191
  function make2191(env) {
    return H.capture(function module2190(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make15411(scope);
      const fn_creemRuntimeConfig = make15412(scope);
      scope[8] = fn_creemRuntimeConfig;
      scope[9] = make15414(scope);
      scope[10] = make15415(scope);
      scope[11] = make15416(scope);
      scope[12] = make15417(scope);
      const fn_clearCreemEntitlement = make15418(scope);
      scope[13] = fn_clearCreemEntitlement;
      scope[14] = make15419(scope);
      const fn_currentCreemEntitlement = make15420(scope);
      scope[15] = fn_currentCreemEntitlement;
      scope[16] = make15421(scope);
      scope[17] = make15422(void 0);
      scope[18] = make15424(scope);
      scope[19] = make15426(scope);
      scope[20] = make15428(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make15429(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "CREEM_API_BASE", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make15430(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "CREEM_PRICE_LIFETIME", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make15431(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "CREEM_PRICE_MONTHLY", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make15432(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "CREEM_PRODUCT_LIFETIME", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make15433(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "CREEM_PRODUCT_MONTHLY", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make15434(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "CREEM_PUBLIC_KEY", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make15435(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "checkoutFailureKey", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make15436(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "claimsToEntitlement", value9]);
      exports.clearCreemEntitlement = fn_clearCreemEntitlement;
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make15437(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "creemConfigured", value10]);
      exports.creemConfiguredNow = make15413(scope);
      exports.creemRuntimeConfig = fn_creemRuntimeConfig;
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make15438(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "creemStatusAction", value11]);
      exports.currentCreemEntitlement = fn_currentCreemEntitlement;
      exports.fetchAccountTrialStart = make15425(scope);
      exports.openCreemCheckout = make15427(scope);
      exports.refreshCreemEntitlement = make15423(scope);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make15439(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "verifyCreemToken", value12]);
      const value13 = dependencies[1];
      const imported = metroRequire(value13);
      const get_default = imported.default;
      const value14 = dependencies[2];
      const imported2 = metroRequire(value14);
      const value15 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value15;
      const value16 = dependencies[1];
      const imported3 = metroRequire(value16);
      const get_default2 = imported3.default;
      const value17 = dependencies[3];
      const imported4 = metroRequire(value17);
      const value18 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value18;
      const value19 = dependencies[4];
      const imported5 = metroRequire(value19);
      scope[4] = imported5;
      scope[5] = "dsh.mobile.creem.entitlement";
      scope[6] = null;
      return void 0;
    }, env);
  }

  // F15411 · readBuildOverrides
  function make15411(env) {
    return H.capture(function readBuildOverrides() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r0 = void 0;
              r1 = void 0;
              handler = 145;
              r2 = env;
              r2 = r2[4];
              r2 = r2.NativeModules;
              r2 = r2.DSHAppMeta;
              r3 = r2;
              r5 = null;
              r5 = r2 == r5;
              r4 = void 0;
              if (r5) { block = 44; continue; }
              r4 = r2.getBuildMetadata;
            case 44:
              handler = 145;
              r2 = "";
              if (!r4) { block = 64; continue; }
              r4 = r3;
              r3 = r4.getBuildMetadata;
              r2 = Reflect.apply(r3, r4, []);
            case 64:
              handler = 145;
              r0 = r2;
              if (r2) { block = 74; continue; }
              handler = -1;
              r2 = {};
              return r2;
            case 74:
              handler = 145;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r0 = Reflect.apply(r2, r3, [r0]);
              r1 = r0;
              if (!r0) { block = 141; continue; }
              r0 = r1;
              if (!(typeof r0 === "object")) { block = 141; continue; }
              r0 = {apiBase: null, publicKey: null};
              r2 = r1.creemApiBase;
              r0.apiBase = r2;
              r1 = r1.creemPublicKey;
              r0.publicKey = r1;
              handler = -1;
              return r0;
            case 141:
              handler = -1;
              r0 = {};
              return r0;
            case 145:
              handler = -1;
              r0 = caught;
              r0 = {};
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

  // F15412 · creemRuntimeConfig
  function make15412(env) {
    return H.capture(function creemRuntimeConfig() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r1 = r3[6];
      if (!(r1)) {
        r2 = r3[7];
        r0 = void 0;
        r6 = Reflect.apply(r2, r0, []);
        r7 = r3[0];
        r4 = r3[1];
        r2 = r4[0];
        r2 = Reflect.apply(r7, r0, [r2]);
        r9 = r2.resolveCreemApiBase;
        r2 = r6.apiBase;
        r5 = "";
        r8 = r5;
        if (!(!(typeof r2 === "string"))) {
          r8 = r6.apiBase;
        }
        r2 = {apiBase: null, publicKey: null};
        r8 = Reflect.apply(r9, r0, [r8]);
        r2.apiBase = r8;
        r4 = r4[0];
        r4 = Reflect.apply(r7, r0, [r4]);
        r4 = r4.resolveCreemPublicKey;
        r7 = r6.publicKey;
        if (!(!(typeof r7 === "string"))) {
          r5 = r6.publicKey;
        }
        r4 = Reflect.apply(r4, r0, [r5]);
        r2.publicKey = r4;
        r3[6] = r2;
        return r2;
      }
      return r1;
    }, env);
  }

  // F15413 · creemConfiguredNow
  function make15413(env) {
    return H.capture(function creemConfiguredNow() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r1 = r2[6];
      if (!(r1)) {
        r3 = r2[7];
        r0 = void 0;
        r6 = Reflect.apply(r3, r0, []);
        r7 = r2[0];
        r4 = r2[1];
        r3 = r4[0];
        r3 = Reflect.apply(r7, r0, [r3]);
        r9 = r3.resolveCreemApiBase;
        r3 = r6.apiBase;
        r5 = "";
        r8 = r5;
        if (!(!(typeof r3 === "string"))) {
          r8 = r6.apiBase;
        }
        r3 = {apiBase: null, publicKey: null};
        r8 = Reflect.apply(r9, r0, [r8]);
        r3.apiBase = r8;
        r4 = r4[0];
        r4 = Reflect.apply(r7, r0, [r4]);
        r4 = r4.resolveCreemPublicKey;
        r7 = r6.publicKey;
        if (!(!(typeof r7 === "string"))) {
          r5 = r6.publicKey;
        }
        r4 = Reflect.apply(r4, r0, [r5]);
        r3.publicKey = r4;
        r2[6] = r3;
        r1 = r3;
      }
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.creemConfigured;
      r2 = r1.apiBase;
      r1 = r1.publicKey;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F15414 · readCachedToken
  function make15414(env) {
    return H.capture(function readCachedToken() {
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

  // F15415 · _readCachedToken
  function make15415(env) {
    return H.capture(function _readCachedToken() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26018(r4);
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

  // F15416 · writeCachedToken
  function make15416(env) {
    return H.capture(function writeCachedToken(arg1) {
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

  // F15417 · _writeCachedToken
  function make15417(env) {
    return H.capture(function _writeCachedToken() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26019(r4);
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

  // F15418 · clearCreemEntitlement
  function make15418(env) {
    return H.capture(function clearCreemEntitlement() {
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

  // F15419 · _clearCreemEntitlement
  function make15419(env) {
    return H.capture(function _clearCreemEntitlement() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26020(r4);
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

  // F15420 · currentCreemEntitlement
  function make15420(env) {
    return H.capture(function currentCreemEntitlement() {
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

  // F15421 · _currentCreemEntitlement
  function make15421(env) {
    return H.capture(function _currentCreemEntitlement() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26021(r4);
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

  // F15422 · tokenFromResponse
  function make15422(env) {
    return H.capture(function tokenFromResponse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r0 = void 0;
              r1 = r2.trim;
              r3 = Reflect.apply(r1, r2, []);
              r2 = r3.startsWith;
              r1 = "{";
              r1 = Reflect.apply(r2, r3, [r1]);
              if (r1) { block = 66; continue; }
              r2 = r3.split;
              r1 = ".";
              r1 = Reflect.apply(r2, r3, [r1]);
              r4 = r1.length;
              r2 = 3;
              r1 = null;
              if (!(r4 === r2)) { block = 64; continue; }
              r1 = r3;
            case 64:
              handler = -1;
              return r1;
            case 66:
              handler = 169;
              r1 = globalThis;
              r2 = H.globalValue("JSON");
              r1 = r2.parse;
              r1 = Reflect.apply(r1, r2, [r3]);
              r0 = r1;
              r1 = r1.token;
              if (typeof r1 === "string") { block = 161; continue; }
              r1 = r0;
              r1 = r1.jwt;
              if (typeof r1 === "string") { block = 150; continue; }
              r1 = r0;
              r1 = r1.entitlement;
              if (typeof r1 === "string") { block = 139; continue; }
              handler = -1;
              r1 = null;
              return r1;
            case 139:
              handler = 169;
              r1 = r0;
              r1 = r1.entitlement;
              handler = -1;
              return r1;
            case 150:
              handler = 169;
              r1 = r0;
              r1 = r1.jwt;
              handler = -1;
              return r1;
            case 161:
              handler = 169;
              r0 = r0.token;
              handler = -1;
              return r0;
            case 169:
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

  // F15423 · refreshCreemEntitlement
  function make15423(env) {
    return H.capture(function refreshCreemEntitlement() {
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

  // F15424 · _refreshCreemEntitlement
  function make15424(env) {
    return H.capture(function _refreshCreemEntitlement() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26022(r4);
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

  // F15425 · fetchAccountTrialStart
  function make15425(env) {
    return H.capture(function fetchAccountTrialStart() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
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

  // F15426 · _fetchAccountTrialStart
  function make15426(env) {
    return H.capture(function _fetchAccountTrialStart() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26023(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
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

  // F15427 · openCreemCheckout
  function make15427(env) {
    return H.capture(function openCreemCheckout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F15428 · _openCreemCheckout
  function make15428(env) {
    return H.capture(function _openCreemCheckout() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26024(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F15429 · get
  function make15429(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.CREEM_API_BASE;
    }, env);
  }

  // F15430 · get
  function make15430(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.CREEM_PRICE_LIFETIME;
    }, env);
  }

  // F15431 · get
  function make15431(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.CREEM_PRICE_MONTHLY;
    }, env);
  }

  // F15432 · get
  function make15432(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.CREEM_PRODUCT_LIFETIME;
    }, env);
  }

  // F15433 · get
  function make15433(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.CREEM_PRODUCT_MONTHLY;
    }, env);
  }

  // F15434 · get
  function make15434(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.CREEM_PUBLIC_KEY;
    }, env);
  }

  // F15435 · get
  function make15435(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.checkoutFailureKey;
    }, env);
  }

  // F15436 · get
  function make15436(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.claimsToEntitlement;
    }, env);
  }

  // F15437 · get
  function make15437(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.creemConfigured;
    }, env);
  }

  // F15438 · get
  function make15438(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.creemStatusAction;
    }, env);
  }

  // F15439 · get
  function make15439(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.verifyCreemToken;
    }, env);
  }

  // F26018
  function make26018(env) {
    return H.capture(function fn26018() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33505(scope));
    }, env);
  }

  // F26019
  function make26019(env) {
    return H.capture(function fn26019(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make33506(scope));
    }, env);
  }

  // F26020
  function make26020(env) {
    return H.capture(function fn26020() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make33507(scope));
    }, env);
  }

  // F26021
  function make26021(env) {
    return H.capture(function fn26021() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make33508(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F26022
  function make26022(env) {
    return H.capture(function fn26022() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      const value2 = H.generator(make33509(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F26023
  function make26023(env) {
    return H.capture(function fn26023() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33510(scope));
    }, env);
  }

  // F26024
  function make26024(env) {
    return H.capture(function fn26024(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make33511(scope));
    }, env);
  }

  // F33505 · ?anon_0_
  function make33505(env) {
    return H.capture(function fn33505() {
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
              if (r0 === r4) { block = 455; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 421; continue; }
            case 51:
              handler = 393;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r12 === r6) { block = 284; continue; }
              if (r5 === r6) { block = 265; continue; }
              if (r3 === r5) { block = 256; continue; }
              if (r3 === r4) { block = 233; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r13 = r6[0];
              if (r13) { block = 124; continue; }
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 124:
              handler = 393;
              r15 = H.globalValue("JSON");
              r14 = r15.parse;
              r13 = r6[0];
              r13 = Reflect.apply(r14, r15, [r13]);
              r6[1] = r13;
              r6 = r6[1];
              r6 = r6.token;
              r13 = null;
              if (!(typeof r6 === "string")) { block = 210; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r6 = r6.token;
              r6 = r6.length;
              r6 = r6 > r12;
              r13 = null;
              if (!r6) { block = 210; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r13 = r6.token;
            case 210:
              handler = 393;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 233:
              handler = 393;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 256:
              handler = 393;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 265:
              handler = 393;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 284:
              handler = 393;
              if (r3 === r5) { block = 384; continue; }
              if (r3 === r4) { block = 365; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r10;
              r6[1] = r10;
              r1[2] = r5;
              r6 = r11[3];
              r14 = r6.default;
              r13 = r14.getItem;
              r6 = r11[5];
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 365:
              handler = 393;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 384:
              handler = 393;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 393:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 412; continue; }
              r1[1] = r5;
              block = 51; continue;
            case 412:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 421:
              handler = -1;
              if (r3 === r5) { block = 453; continue; }
              if (r3 === r4) { block = 441; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 441:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 453:
              handler = -1;
              throw r0;
            case 455:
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

  // F33506 · ?anon_0_
  function make33506(env) {
    return H.capture(function fn33506(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 321; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 287; continue; }
            case 49:
              handler = 259;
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
              handler = 259;
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 105:
              handler = 259;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 114:
              handler = 259;
              r1[3] = r10;
            case 118:
              handler = 259;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 137:
              handler = 259;
              if (r3 === r5) { block = 250; continue; }
              if (r3 === r4) { block = 231; continue; }
              r16 = r1[0];
              r1[3] = r5;
              r6 = r9[3];
              r13 = r6.default;
              r12 = r13.setItem;
              r11 = r9[5];
              r15 = H.globalValue("JSON");
              r14 = r15.stringify;
              r6 = {token: null};
              r6.token = r16;
              r6 = Reflect.apply(r14, r15, [r6]);
              r11 = Reflect.apply(r12, r13, [r11, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 231:
              handler = 259;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 250:
              handler = 259;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 259:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 278; continue; }
              r1[2] = r5;
              block = 49; continue;
            case 278:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 287:
              handler = -1;
              if (r3 === r5) { block = 319; continue; }
              if (r3 === r4) { block = 307; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 307:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 319:
              handler = -1;
              throw r0;
            case 321:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F33507 · ?anon_0_
  function make33507(env) {
    return H.capture(function fn33507() {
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

  // F33508 · ?anon_0_
  function make33508(env) {
    return H.capture(function fn33508() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 745; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 708; continue; }
              handler = 697;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 571; continue; }
              r5 = 1;
              if (r5 === r7) { block = 494; continue; }
              if (r4 === r7) { block = 252; continue; }
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 224; continue; }
              r7 = r1[1];
              r7[3] = r0;
              r8 = r7[3];
              if (!r8) { block = 195; continue; }
              r8 = r7[3];
              r8 = r8.sub;
              r7 = r7[2];
              r7 = r7.sub;
              if (!(r8 === r7)) { block = 195; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[0];
              r10 = void 0;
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
            case 195:
              handler = 697;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {kind: "none"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 224:
              handler = 697;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 243:
              handler = 697;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 252:
              handler = 697;
              if (r3 === r5) { block = 485; continue; }
              if (r3 === r4) { block = 466; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              if (r8) { block = 310; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {kind: "none"};
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 310:
              handler = 697;
              r9 = r1[2];
              r11 = r9[0];
              r8 = r9[1];
              r10 = r8[0];
              r8 = void 0;
              r10 = Reflect.apply(r11, r8, [r10]);
              r12 = r10.verifyCreemToken;
              r11 = r7[1];
              r10 = r7[0];
              r9 = r9[8];
              r9 = Reflect.apply(r9, r8, []);
              r9 = r9.publicKey;
              r9 = Reflect.apply(r12, r8, [r11, r10, r9]);
              r7[2] = r9;
              r7 = r7[2];
              if (r7) { block = 408; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {kind: "none"};
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 408:
              handler = 697;
              r7 = r1[2];
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.loadGoogleUser;
              r8 = Reflect.apply(r7, r8, []);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 466:
              handler = 697;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 485:
              handler = 697;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 494:
              handler = 697;
              if (r3 === r5) { block = 562; continue; }
              if (r3 === r4) { block = 543; continue; }
              r7 = r1[2];
              r8 = r7[9];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 543:
              handler = 697;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 562:
              handler = 697;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 571:
              handler = 697;
              r5 = 1;
              if (r3 === r5) { block = 688; continue; }
              if (r3 === r4) { block = 669; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 630; continue; }
              r10 = globalThis;
              r11 = H.globalValue("Date");
              r10 = r11.now;
              r9 = Reflect.apply(r10, r11, []);
            case 630:
              handler = 697;
              r8[0] = r9;
              r8[1] = r7;
              r8[2] = r7;
              r8[3] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 669:
              handler = 697;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 688:
              handler = 697;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 697:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 708:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 743; continue; }
              if (r3 === r4) { block = 731; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 731:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 743:
              handler = -1;
              throw r0;
            case 745:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F33509 · ?anon_0_
  function make33509(env) {
    return H.capture(function fn33509() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 1550; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r20 = 5;
              r5 = 1;
              r19 = 0;
              r18 = void 0;
              r17 = globalThis;
              r16 = env.p;
              r15 = "/v1/entitlement";
              r14 = "";
              r13 = "Bearer ";
              r12 = 4;
              r11 = 7;
              r10 = 6;
              r9 = "clear";
              r8 = 8;
              if (r6 === r7) { block = 1516; continue; }
            case 86:
              handler = 1475;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r19 === r6) { block = 1347; continue; }
              if (r5 === r6) { block = 1146; continue; }
              if (r4 === r6) { block = 914; continue; }
              if (r7 === r6) { block = 870; continue; }
              if (r12 === r6) { block = 621; continue; }
              if (r20 === r6) { block = 577; continue; }
              if (r10 === r6) { block = 512; continue; }
              if (r11 === r6) { block = 250; continue; }
              if (r3 === r5) { block = 241; continue; }
              if (r3 === r4) { block = 222; continue; }
              r6 = r1[1];
              r21 = r1[2];
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[0];
              r21 = Reflect.apply(r22, r18, [r21]);
              r22 = r21.claimsToEntitlement;
              r21 = r6[6];
              r6 = r6[0];
              r21 = Reflect.apply(r22, r18, [r21, r6]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r21;
              return r6;
            case 222:
              handler = 1475;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 241:
              handler = 1475;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 250:
              handler = 1475;
              if (r3 === r5) { block = 503; continue; }
              if (r3 === r4) { block = 480; continue; }
              r6 = r1[1];
              r6[4] = r0;
              r1[3] = r19;
              r21 = r1[2];
              r22 = r21[17];
              r21 = r6[4];
              r21 = Reflect.apply(r22, r18, [r21]);
              r6[5] = r21;
              r22 = r6[5];
              r6 = r1[1];
              r21 = r1[2];
              if (r22) { block = 344; continue; }
              r23 = r21[15];
              r22 = r6[0];
              r23 = Reflect.apply(r23, r18, [r22]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 344:
              handler = 1475;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[0];
              r21 = Reflect.apply(r22, r18, [r21]);
              r24 = r21.verifyCreemToken;
              r23 = r6[5];
              r22 = r6[0];
              r21 = r6[1];
              r21 = r21.publicKey;
              r21 = Reflect.apply(r24, r18, [r23, r22, r21]);
              r6[6] = r21;
              r6 = r6[6];
              if (r6) { block = 432; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {kind: "none"};
              r6 = {value: null, done: true};
              r6.value = r21;
              return r6;
            case 432:
              handler = 1475;
              r6 = r1[1];
              r21 = r1[2];
              r21 = r21[11];
              r6 = r6[5];
              r21 = Reflect.apply(r21, r18, [r6]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 480:
              handler = 1475;
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 503:
              handler = 1475;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 512:
              handler = 1475;
              if (r3 === r5) { block = 568; continue; }
              if (r3 === r4) { block = 549; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {kind: "none"};
              r6 = {value: null, done: true};
              r6.value = r21;
              return r6;
            case 549:
              handler = 1475;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 568:
              handler = 1475;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 577:
              handler = 1475;
              r6 = r1[1];
              r21 = r1[2];
              r1[3] = r19;
              r21 = r21[15];
              r6 = r6[0];
              r21 = Reflect.apply(r21, r18, [r6]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r21;
              return r6;
            case 621:
              handler = 1475;
              if (r3 === r5) { block = 861; continue; }
              if (r3 === r4) { block = 838; continue; }
              r6 = r1[1];
              r6[3] = r0;
              r1[3] = r19;
              r6 = r6[3];
              r21 = r6.ok;
              r6 = r1[1];
              if (r21) { block = 790; continue; }
              r21 = r1[2];
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[0];
              r21 = Reflect.apply(r22, r18, [r21]);
              r22 = r21.creemStatusAction;
              r21 = r6[3];
              r21 = r21.status;
              r21 = Reflect.apply(r22, r18, [r21]);
              if (r21 === r9) { block = 751; continue; }
              r21 = r1[1];
              r22 = r1[2];
              r22 = r22[15];
              r21 = r21[0];
              r22 = Reflect.apply(r22, r18, [r21]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 751:
              handler = 1475;
              r21 = r1[2];
              r21 = r21[13];
              r22 = Reflect.apply(r21, r18, []);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 790:
              handler = 1475;
              r6[4] = r14;
              r1[3] = r4;
              r21 = r6[3];
              r6 = r21.text;
              r21 = Reflect.apply(r6, r21, []);
              r1[4] = r11;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 838:
              handler = 1475;
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 861:
              handler = 1475;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 870:
              handler = 1475;
              r6 = r1[1];
              r21 = r1[2];
              r1[3] = r19;
              r21 = r21[15];
              r6 = r6[0];
              r21 = Reflect.apply(r21, r18, [r6]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r21;
              return r6;
            case 914:
              handler = 1475;
              if (r3 === r5) { block = 1137; continue; }
              if (r3 === r4) { block = 1118; continue; }
              r24 = r1[1];
              r24[2] = r0;
              r6 = r24[2];
              if (r6) { block = 972; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {kind: "none"};
              r6 = {value: null, done: true};
              r6.value = r21;
              return r6;
            case 972:
              handler = 1475;
              r1[3] = r5;
              r22 = H.globalValue("fetch");
              r6 = r24[1];
              r21 = r6.apiBase;
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r21 = Reflect.apply(r6, r14, [r21, r15]);
              r6 = {method: "POST", headers: null, body: null};
              r23 = {Authorization: null, "Content-Type": "application/json"};
              r24 = r24[2];
              r25 = r24.idToken;
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r24 = Reflect.apply(r24, r13, [r25]);
              r23.Authorization = r24;
              r6.headers = r23;
              r25 = H.globalValue("JSON");
              r24 = r25.stringify;
              r23 = {};
              r23 = Reflect.apply(r24, r25, [r23]);
              r6.body = r23;
              r21 = Reflect.apply(r22, r18, [r21, r6]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 1118:
              handler = 1475;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1137:
              handler = 1475;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1146:
              handler = 1475;
              if (r3 === r5) { block = 1338; continue; }
              if (r3 === r4) { block = 1319; continue; }
              r6 = r1[1];
              r21 = r1[2];
              r22 = r21[8];
              r22 = Reflect.apply(r22, r18, []);
              r6[1] = r22;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[0];
              r21 = Reflect.apply(r22, r18, [r21]);
              r22 = r21.creemConfigured;
              r21 = r6[1];
              r21 = r21.apiBase;
              r6 = r6[1];
              r6 = r6.publicKey;
              r6 = Reflect.apply(r22, r18, [r21, r6]);
              if (r6) { block = 1261; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {kind: "none"};
              r6 = {value: null, done: true};
              r6.value = r21;
              return r6;
            case 1261:
              handler = 1475;
              r6 = r1[2];
              r21 = r6[0];
              r6 = r6[1];
              r6 = r6[5];
              r6 = Reflect.apply(r21, r18, [r6]);
              r6 = r6.loadGoogleUser;
              r21 = Reflect.apply(r6, r18, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r21;
              return r6;
            case 1319:
              handler = 1475;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1338:
              handler = 1475;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1347:
              handler = 1475;
              if (r3 === r5) { block = 1466; continue; }
              if (r3 === r4) { block = 1447; continue; }
              r1[2] = r16;
              r6 = H.scope(null);
              r1[1] = r6;
              r6[0] = r18;
              r21 = r1[0];
              if (!(r21 === r18)) { block = 1396; continue; }
              r23 = H.globalValue("Date");
              r22 = r23.now;
              r21 = Reflect.apply(r22, r23, []);
            case 1396:
              handler = 1475;
              r6[0] = r21;
              r6[1] = r18;
              r6[2] = r18;
              r6[3] = r18;
              r6[4] = r18;
              r6[5] = r18;
              r6[6] = r18;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 1447:
              handler = 1475;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1466:
              handler = 1475;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1475:
              handler = -1;
              r6 = caught;
              r21 = r1[3];
              if (r19 === r21) { block = 1507; continue; }
              if (r5 === r21) { block = 1498; continue; }
              r1[4] = r20;
              block = 86; continue;
            case 1498:
              handler = -1;
              r1[4] = r7;
              block = 86; continue;
            case 1507:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1516:
              handler = -1;
              if (r3 === r5) { block = 1548; continue; }
              if (r3 === r4) { block = 1536; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1536:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1548:
              handler = -1;
              throw r0;
            case 1550:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33510 · ?anon_0_
  function make33510(env) {
    return H.capture(function fn33510() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 935; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r17 = 0;
              r16 = void 0;
              r5 = 1;
              r15 = env.p;
              r14 = globalThis;
              r13 = "/v1/trial";
              r12 = "";
              r11 = "Bearer ";
              r10 = 4;
              r8 = NaN;
              if (r6 === r7) { block = 901; continue; }
            case 80:
              handler = 873;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r17 === r6) { block = 684; continue; }
              if (r5 === r6) { block = 466; continue; }
              if (r4 === r6) { block = 447; continue; }
              if (r7 === r6) { block = 302; continue; }
              if (r3 === r5) { block = 293; continue; }
              if (r3 === r4) { block = 270; continue; }
              r19 = r1[0];
              r18 = r1[1];
              r6 = r1[2];
              r18 = Reflect.apply(r19, r18, [r0]);
              r6[3] = r18;
              r6 = r6[3];
              r6 = r6.startedAt;
              r18 = r8;
              if (!(typeof r6 === "number")) { block = 189; continue; }
              r6 = r1[2];
              r6 = r6[3];
              r18 = r6.startedAt;
            case 189:
              handler = 873;
              r6 = r1[2];
              r6[4] = r18;
              r19 = H.globalValue("Number");
              r18 = r19.isFinite;
              r6 = r6[4];
              r6 = Reflect.apply(r18, r19, [r6]);
              r18 = null;
              if (!r6) { block = 247; continue; }
              r6 = r1[2];
              r6 = r6[4];
              r6 = r6 > r17;
              r18 = null;
              if (!r6) { block = 247; continue; }
              r6 = r1[2];
              r18 = r6[4];
            case 247:
              handler = 873;
              r1[3] = r17;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r18;
              return r6;
            case 270:
              handler = 873;
              r1[3] = r17;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 293:
              handler = 873;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 302:
              handler = 873;
              if (r3 === r5) { block = 438; continue; }
              if (r3 === r4) { block = 415; continue; }
              r6 = r1[2];
              r6[2] = r0;
              r6 = r6[2];
              r6 = r6.ok;
              if (r6) { block = 352; continue; }
              r1[3] = r17;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 352:
              handler = 873;
              r6 = r1[2];
              r18 = H.globalValue("JSON");
              r1[1] = r18;
              r18 = r18.parse;
              r1[0] = r18;
              r18 = r6[2];
              r6 = r18.text;
              r18 = Reflect.apply(r6, r18, []);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 415:
              handler = 873;
              r1[3] = r17;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 438:
              handler = 873;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 447:
              handler = 873;
              r1[3] = r17;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 466:
              handler = 873;
              if (r3 === r5) { block = 675; continue; }
              if (r3 === r4) { block = 656; continue; }
              r21 = r1[2];
              r21[1] = r0;
              r6 = r21[1];
              if (r6) { block = 510; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 510:
              handler = 873;
              r1[3] = r5;
              r19 = H.globalValue("fetch");
              r6 = r21[0];
              r18 = r6.apiBase;
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r18 = Reflect.apply(r6, r12, [r18, r13]);
              r6 = {method: "POST", headers: null, body: null};
              r20 = {Authorization: null, "Content-Type": "application/json"};
              r21 = r21[1];
              r22 = r21.idToken;
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r21 = Reflect.apply(r21, r11, [r22]);
              r20.Authorization = r21;
              r6.headers = r20;
              r22 = H.globalValue("JSON");
              r21 = r22.stringify;
              r20 = {};
              r20 = Reflect.apply(r21, r22, [r20]);
              r6.body = r20;
              r18 = Reflect.apply(r19, r16, [r18, r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 656:
              handler = 873;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 675:
              handler = 873;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 684:
              handler = 873;
              if (r3 === r5) { block = 864; continue; }
              if (r3 === r4) { block = 845; continue; }
              r6 = H.scope(null);
              r1[2] = r6;
              r6[0] = r16;
              r6[1] = r16;
              r6[2] = r16;
              r6[3] = r16;
              r6[4] = r16;
              r18 = r15[8];
              r19 = Reflect.apply(r18, r16, []);
              r6[0] = r19;
              r18 = r15[0];
              r6 = r15[1];
              r20 = r6[0];
              r20 = Reflect.apply(r18, r16, [r20]);
              r21 = r20.creemConfigured;
              r20 = r19.apiBase;
              r19 = r19.publicKey;
              r19 = Reflect.apply(r21, r16, [r20, r19]);
              if (r19) { block = 799; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              return r19;
            case 799:
              handler = 873;
              r6 = r6[5];
              r6 = Reflect.apply(r18, r16, [r6]);
              r6 = r6.loadGoogleUser;
              r18 = Reflect.apply(r6, r16, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 845:
              handler = 873;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 864:
              handler = 873;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 873:
              handler = -1;
              r6 = caught;
              r18 = r1[3];
              if (r17 === r18) { block = 892; continue; }
              r1[4] = r4;
              block = 80; continue;
            case 892:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 901:
              handler = -1;
              if (r3 === r5) { block = 933; continue; }
              if (r3 === r4) { block = 921; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 921:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 933:
              handler = -1;
              throw r0;
            case 935:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33511 · ?anon_0_
  function make33511(env) {
    return H.capture(function fn33511(arg1) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1243; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r21 = 4;
              r20 = 6;
              r5 = 1;
              r19 = 0;
              r18 = void 0;
              r17 = env.p;
              r16 = globalThis;
              r15 = "/v1/checkout";
              r14 = "";
              r13 = "Bearer ";
              r12 = 5;
              r11 = "login";
              r10 = "network";
              r9 = 401;
              r8 = 7;
              if (r6 === r7) { block = 1209; continue; }
            case 95:
              handler = 1155;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r19 === r6) { block = 940; continue; }
              if (r5 === r6) { block = 696; continue; }
              if (r4 === r6) { block = 663; continue; }
              if (r7 === r6) { block = 470; continue; }
              if (r21 === r6) { block = 359; continue; }
              if (r12 === r6) { block = 251; continue; }
              if (r20 === r6) { block = 218; continue; }
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 186; continue; }
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {ok: true, reason: null};
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 186:
              handler = 1155;
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 209:
              handler = 1155;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 218:
              handler = 1155;
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {ok: false, reason: "no-url"};
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 251:
              handler = 1155;
              if (r3 === r5) { block = 350; continue; }
              if (r3 === r4) { block = 327; continue; }
              r23 = r1[1];
              r22 = r1[2];
              r6 = r1[3];
              r22 = Reflect.apply(r23, r22, [r0]);
              r6[5] = r22;
              r6 = r6[5];
              r6 = r6.url;
              r22 = r14;
              if (!(typeof r6 === "string")) { block = 313; continue; }
              r6 = r1[3];
              r6 = r6[5];
              r22 = r6.url;
            case 313:
              handler = 1155;
              r6 = r1[3];
              r6[4] = r22;
              r1[5] = r19;
              block = 374; continue;
            case 327:
              handler = 1155;
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 350:
              handler = 1155;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 359:
              handler = 1155;
              r22 = r1[3];
              r1[5] = r19;
              r22[4] = r14;
              r6 = r22;
            case 374:
              handler = 1155;
              r22 = r6[4];
              if (r22) { block = 410; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {ok: false, reason: "no-url"};
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 410:
              handler = 1155;
              r22 = r1[4];
              r1[5] = r7;
              r22 = r22[4];
              r23 = r22.Linking;
              r22 = r23.openURL;
              r6 = r6[4];
              r22 = Reflect.apply(r22, r23, [r6]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 470:
              handler = 1155;
              if (r3 === r5) { block = 654; continue; }
              if (r3 === r4) { block = 631; continue; }
              r6 = r1[3];
              r6[3] = r0;
              r1[5] = r19;
              r6 = r6[3];
              r22 = r6.ok;
              r6 = r1[3];
              if (r22) { block = 564; continue; }
              r22 = r6[3];
              r23 = r22.status;
              r22 = r10;
              if (!(r23 === r9)) { block = 531; continue; }
              r22 = r11;
            case 531:
              handler = 1155;
              r23 = {ok: false, reason: null};
              r23.reason = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 564:
              handler = 1155;
              r6[4] = r14;
              r1[5] = r4;
              r22 = H.globalValue("JSON");
              r1[2] = r22;
              r22 = r22.parse;
              r1[1] = r22;
              r22 = r6[3];
              r6 = r22.text;
              r22 = Reflect.apply(r6, r22, []);
              r1[6] = r12;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 631:
              handler = 1155;
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 654:
              handler = 1155;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 663:
              handler = 1155;
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {ok: false, reason: "network"};
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 696:
              handler = 1155;
              if (r3 === r5) { block = 931; continue; }
              if (r3 === r4) { block = 912; continue; }
              r27 = r1[3];
              r27[2] = r0;
              r6 = r27[2];
              if (r6) { block = 754; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {ok: false, reason: "login"};
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 754:
              handler = 1155;
              r1[5] = r5;
              r23 = H.globalValue("fetch");
              r6 = r27[1];
              r22 = r6.apiBase;
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r22 = Reflect.apply(r6, r14, [r22, r15]);
              r6 = {method: "POST", headers: null, body: null};
              r24 = {Authorization: null, "Content-Type": "application/json"};
              r25 = r27[2];
              r26 = r25.idToken;
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r25 = Reflect.apply(r25, r13, [r26]);
              r24.Authorization = r25;
              r6.headers = r24;
              r26 = H.globalValue("JSON");
              r25 = r26.stringify;
              r24 = {plan: null};
              r27 = r27[0];
              r24.plan = r27;
              r24 = Reflect.apply(r25, r26, [r24]);
              r6.body = r24;
              r22 = Reflect.apply(r23, r18, [r22, r6]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 912:
              handler = 1155;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 931:
              handler = 1155;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 940:
              handler = 1155;
              if (r3 === r5) { block = 1146; continue; }
              if (r3 === r4) { block = 1127; continue; }
              r1[4] = r17;
              r6 = H.scope(null);
              r1[3] = r6;
              r22 = r1[0];
              r6[0] = r22;
              r6[1] = r18;
              r6[2] = r18;
              r6[3] = r18;
              r6[4] = r18;
              r6[5] = r18;
              r22 = r17[8];
              r23 = Reflect.apply(r22, r18, []);
              r6[1] = r23;
              r22 = r17[0];
              r6 = r17[1];
              r24 = r6[0];
              r24 = Reflect.apply(r22, r18, [r24]);
              r25 = r24.creemConfigured;
              r24 = r23.apiBase;
              r23 = r23.publicKey;
              r23 = Reflect.apply(r25, r18, [r24, r23]);
              if (r23) { block = 1081; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r24 = {ok: false, reason: "unconfigured"};
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 1081:
              handler = 1155;
              r6 = r6[5];
              r6 = Reflect.apply(r22, r18, [r6]);
              r6 = r6.loadGoogleUser;
              r22 = Reflect.apply(r6, r18, []);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 1127:
              handler = 1155;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1146:
              handler = 1155;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1155:
              handler = -1;
              r6 = caught;
              r22 = r1[5];
              if (r19 === r22) { block = 1200; continue; }
              if (r5 === r22) { block = 1191; continue; }
              if (r4 === r22) { block = 1182; continue; }
              r1[6] = r20;
              block = 95; continue;
            case 1182:
              handler = -1;
              r1[6] = r21;
              block = 95; continue;
            case 1191:
              handler = -1;
              r1[6] = r4;
              block = 95; continue;
            case 1200:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1209:
              handler = -1;
              if (r3 === r5) { block = 1241; continue; }
              if (r3 === r4) { block = 1229; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1229:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1241:
              handler = -1;
              throw r0;
            case 1243:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  return make2191(void 0);
};
