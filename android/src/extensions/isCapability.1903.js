// Metro 1903 · isCapability
module.exports = function(H) {
  // F1904
  function make1904(env) {
    return H.capture(function module1903(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_isCapability = make13435(scope);
      scope[2] = fn_isCapability;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CAPABILITIES = void 0;
      exports.CONSENT_CAPABILITIES = void 0;
      exports.DEFAULT_CAPABILITIES = void 0;
      exports.capabilityAllowed = make13441(void 0);
      exports.declaredCapabilities = make13436(scope);
      exports.initialCapabilities = make13438(scope);
      exports.isCapability = fn_isCapability;
      exports.needsConsent = make13437(void 0);
      exports.withGranted = make13439(void 0);
      exports.withRevoked = make13440(void 0);
      const value2 = [];
      const value3 = {id: "content.read", tier: "default"};
      value2[0] = value3;
      const value4 = {id: "card.write", tier: "default"};
      value2[1] = value4;
      const value5 = {id: "file.pick", tier: "default"};
      value2[2] = value5;
      const value6 = {id: "file.save", tier: "default"};
      value2[3] = value6;
      const value7 = {id: "storage", tier: "default"};
      value2[4] = value7;
      const value8 = {id: "host.action", tier: "default"};
      value2[5] = value8;
      const value9 = {id: "host.data", tier: "default"};
      value2[6] = value9;
      const value10 = {id: "net.fetch", tier: "default"};
      value2[7] = value10;
      const value11 = {id: "account.read", tier: "default"};
      value2[8] = value11;
      const value12 = {id: "clipboard.write", tier: "default"};
      value2[9] = value12;
      const value13 = {id: "share.file", tier: "default"};
      value2[10] = value13;
      const value14 = {id: "haptic.tap", tier: "default"};
      value2[11] = value14;
      exports.CAPABILITIES = value2;
      const get_filter = value2.filter;
      const value15 = make13442(void 0);
      const value16 = Reflect.apply(get_filter, value2, [value15]);
      const get_map = value16.map;
      const value17 = make13443(void 0);
      const value18 = Reflect.apply(get_map, value16, [value17]);
      exports.DEFAULT_CAPABILITIES = value18;
      scope[0] = value18;
      const global_Set = H.globalValue("Set");
      const get_map2 = value2.map;
      const value19 = make13444(void 0);
      const value20 = Reflect.apply(get_map2, value2, [value19]);
      const value21 = Reflect.construct(global_Set, [value20]);
      const value22 = H.isObject(value21) ? value21 : void 0;
      scope[1] = value22;
      const get_filter2 = value2.filter;
      const value23 = make13445(void 0);
      const value24 = Reflect.apply(get_filter2, value2, [value23]);
      const get_map3 = value24.map;
      const value25 = make13446(void 0);
      const value26 = Reflect.apply(get_map3, value24, [value25]);
      exports.CONSENT_CAPABILITIES = value26;
      return void 0;
    }, env);
  }

  // F13435 · isCapability
  function make13435(env) {
    return H.capture(function isCapability(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r1 = env;
        r2 = r1[1];
        r1 = r2.has;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F13436 · declaredCapabilities
  function make13436(env) {
    return H.capture(function declaredCapabilities(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r7 = arg1;
              r4 = void 0;
              r5 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r7]);
              r0 = [];
              if (r2) { block = 37; continue; }
              return r0;
            case 37:
              handler = -1;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r10 = r2;
              r1 = Reflect.construct(r1, []);
              r3 = H.isObject(r1) ? r1 : r2;
              r1 = r7;
              r2 = H.begin(r1);
            case 64:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 143; continue; }
              handler = 136;
              r5 = r8;
              r7 = r6[2];
              r7 = Reflect.apply(r7, r4, [r8]);
              if (!r7) { block = 134; continue; }
              r8 = r3.has;
              r7 = r5;
              r7 = Reflect.apply(r8, r3, [r7]);
              if (r7) { block = 134; continue; }
              r7 = r3.add;
              r8 = r5;
              r7 = Reflect.apply(r7, r3, [r8]);
              r7 = r0.push;
              r7 = Reflect.apply(r7, r0, [r8]);
              block = 64; continue;
            case 134:
              handler = 136;
              block = 64; continue;
            case 136:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 143:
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

  // F13437 · needsConsent
  function make13437(env) {
    return H.capture(function needsConsent(arg1) {
      return false;
    }, env);
  }

  // F13438 · initialCapabilities
  function make13438(env) {
    return H.capture(function initialCapabilities() {
      const value = env[0];
      const value2 = [];
      H.append(value2, value, 0);
      return value2;
    }, env);
  }

  // F13439 · withGranted
  function make13439(env) {
    return H.capture(function withGranted(arg1, arg2) {
      const value = [];
      H.append(value, arg1, 0);
      return value;
    }, env);
  }

  // F13440 · withRevoked
  function make13440(env) {
    return H.capture(function withRevoked(arg1, arg2) {
      const value = [];
      H.append(value, arg1, 0);
      return value;
    }, env);
  }

  // F13441 · capabilityAllowed
  function make13441(env) {
    return H.capture(function capabilityAllowed(arg1, arg2) {
      const get_includes = arg1.includes;
      return Reflect.apply(get_includes, arg1, [arg2]);
    }, env);
  }

  // F13442
  function make13442(env) {
    return H.capture(function fn13442(arg1) {
      const get_tier = arg1.tier;
      return get_tier === "default";
    }, env);
  }

  // F13443
  function make13443(env) {
    return H.capture(function fn13443(arg1) {
      return arg1.id;
    }, env);
  }

  // F13444
  function make13444(env) {
    return H.capture(function fn13444(arg1) {
      return arg1.id;
    }, env);
  }

  // F13445
  function make13445(env) {
    return H.capture(function fn13445(arg1) {
      const get_tier = arg1.tier;
      return get_tier === "consent";
    }, env);
  }

  // F13446
  function make13446(env) {
    return H.capture(function fn13446(arg1) {
      return arg1.id;
    }, env);
  }

  return make1904(void 0);
};
