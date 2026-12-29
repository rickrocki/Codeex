// Metro 498 · useLanguage
module.exports = function(H) {
  // F499
  function make499(env) {
    return H.capture(function module498(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useLanguage = make5636(scope);
      exports.useLanguagePreference = make5637(scope);
      exports.useT = make5638(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F5636 · useLanguage
  function make5636(env) {
    return H.capture(function useLanguage() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeLanguage = value5.subscribeLanguage;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getLanguage = value7.getLanguage;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getLanguage2 = value9.getLanguage;
      return get_useSyncExternalStore(get_subscribeLanguage, get_getLanguage, get_getLanguage2);
    }, env);
  }

  // F5637 · useLanguagePreference
  function make5637(env) {
    return H.capture(function useLanguagePreference() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_subscribeLanguage = value5.subscribeLanguage;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_getLanguagePreference = value7.getLanguagePreference;
      const value8 = value3[1];
      const value9 = value2(value8);
      const get_getLanguagePreference2 = value9.getLanguagePreference;
      return get_useSyncExternalStore(get_subscribeLanguage, get_getLanguagePreference, get_getLanguagePreference2);
    }, env);
  }

  // F5638 · useT
  function make5638(env) {
    return H.capture(function useT() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r3 = H.scope(env);
      r8 = r5[0];
      r2 = r5[1];
      r4 = r2[2];
      r1 = void 0;
      r4 = Reflect.apply(r8, r1, [r4]);
      r4 = r4.c;
      r0 = 2;
      r4 = Reflect.apply(r4, r1, [r0]);
      r5 = r5[2];
      r7 = r5.useSyncExternalStore;
      r5 = r2[1];
      r5 = Reflect.apply(r8, r1, [r5]);
      r6 = r5.subscribeLanguage;
      r5 = r2[1];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = r5.getLanguage;
      r2 = r2[1];
      r2 = Reflect.apply(r8, r1, [r2]);
      r2 = r2.getLanguage;
      r5 = Reflect.apply(r7, r1, [r6, r5, r2]);
      r3[0] = r5;
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r3 = make20164(r3);
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F20164 · t0
  function make20164(env) {
    return H.capture(function t0(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[4];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = env[0];
      return get_translate(get_MESSAGES, value7, arg1, arg2);
    }, env);
  }

  return make499(void 0);
};
