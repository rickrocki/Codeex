// Metro 509 · languages
module.exports = function(H) {
  // F510
  function make510(env) {
    return H.capture(function module509(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.APP_LANGUAGES = void 0;
      exports.LANGUAGE_LABELS = void 0;
      exports.SOURCE_LANGUAGE = void 0;
      exports.availableLanguages = make5784(scope);
      exports.isLanguagePreference = make5786(scope);
      exports.normalizeLanguagePreference = make5785(void 0);
      exports.normalizeLocale = make5782(void 0);
      exports.resolveLanguage = make5783(void 0);
      const value2 = ["zh-Hans", "zh-Hant", "en", "ja", "ko", "de", "es", "fr", "pt", "ru", "tr"];
      exports.APP_LANGUAGES = value2;
      scope[0] = value2;
      exports.SOURCE_LANGUAGE = "zh-Hans";
      const value3 = {"zh-Hans": "简体中文", "zh-Hant": "繁體中文", en: "English", ja: "日本語", ko: "한국어", de: "Deutsch", es: "Español", fr: "Français", pt: "Português", ru: "Русский", tr: "Türkçe"};
      exports.LANGUAGE_LABELS = value3;
      return void 0;
    }, env);
  }

  // F5782 · normalizeLocale
  function make5782(env) {
    return H.capture(function normalizeLocale(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = arg1;
      r3 = globalThis;
      r3 = H.globalValue("String");
      r2 = null;
      if (!(!(r4 == r2))) {
        r4 = "";
      }
      r1 = void 0;
      r4 = Reflect.apply(r3, r1, [r4]);
      r3 = r4.trim;
      r6 = Reflect.apply(r3, r4, []);
      r4 = r6.replace;
      r5 = "-";
      r3 = new RegExp("_", "g");
      r4 = Reflect.apply(r4, r6, [r3, r5]);
      r3 = r4.toLowerCase;
      r4 = Reflect.apply(r3, r4, []);
      if (!(r4)) {
        return r2;
      }
      r3 = r4.split;
      r4 = Reflect.apply(r3, r4, [r5]);
      r13 = r4[0];
      r3 = "zh";
      if (!(r13 === r3)) {
        r3 = "en";
        if (!(r13 === r3)) {
          r5 = "ja";
          if (!(r13 === r5)) {
            r6 = "ko";
            if (!(r13 === r6)) {
              r7 = "de";
              if (!(r13 === r7)) {
                r8 = "es";
                if (!(r13 === r8)) {
                  r9 = "fr";
                  if (!(r13 === r9)) {
                    r10 = "pt";
                    if (!(r13 === r10)) {
                      r11 = "ru";
                      if (!(r13 === r11)) {
                        r12 = "tr";
                        if (!(r13 === r12)) {
                          return r2;
                        }
                        return r12;
                      }
                      return r11;
                    }
                    return r10;
                  }
                  return r9;
                }
                return r8;
              }
              return r7;
            }
            return r6;
          }
          return r5;
        }
        return r3;
      }
      r3 = r4.slice;
      r0 = 1;
      r5 = Reflect.apply(r3, r4, [r0]);
      r4 = r5.some;
      r3 = make20244(r1);
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = "zh-Hans";
      if (r4) {
        r3 = "zh-Hant";
      }
      return r3;
    }, env);
  }

  // F5783 · resolveLanguage
  function make5783(env) {
    return H.capture(function resolveLanguage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r4 = "system";
            if (!(r3 === r4)) { block = 252; continue; }
            r5 = arg2;
            r4 = globalThis;
            r4 = H.globalValue("String");
            r2 = null;
            if (!(r5 == r2)) { block = 35; continue; }
            r5 = "";
          case 35:
            r1 = void 0;
            r5 = Reflect.apply(r4, r1, [r5]);
            r4 = r5.trim;
            r6 = Reflect.apply(r4, r5, []);
            r5 = r6.replace;
            r7 = "-";
            r4 = new RegExp("_", "g");
            r5 = Reflect.apply(r5, r6, [r4, r7]);
            r4 = r5.toLowerCase;
            r6 = Reflect.apply(r4, r5, []);
            r4 = null;
            if (!r6) { block = 242; continue; }
            r5 = r6.split;
            r6 = Reflect.apply(r5, r6, [r7]);
            r7 = r6[0];
            r5 = "zh";
            if (r7 === r5) { block = 200; continue; }
            r4 = "en";
            if (r7 === r4) { block = 242; continue; }
            r4 = "ja";
            if (r7 === r4) { block = 242; continue; }
            r4 = "ko";
            if (r7 === r4) { block = 242; continue; }
            r4 = "de";
            if (r7 === r4) { block = 242; continue; }
            r4 = "es";
            if (r7 === r4) { block = 242; continue; }
            r4 = "fr";
            if (r7 === r4) { block = 242; continue; }
            r4 = "pt";
            if (r7 === r4) { block = 242; continue; }
            r4 = "ru";
            if (r7 === r4) { block = 242; continue; }
            r5 = "tr";
            r4 = null;
            if (!(r7 === r5)) { block = 242; continue; }
            r4 = r5;
            block = 242; continue;
          case 200:
            r5 = r6.slice;
            r0 = 1;
            r7 = Reflect.apply(r5, r6, [r0]);
            r6 = r7.some;
            r5 = make20244(r1);
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = "zh-Hans";
            if (!r6) { block = 239; continue; }
            r5 = "zh-Hant";
          case 239:
            r4 = r5;
          case 242:
            if (!(r4 == r2)) { block = 250; continue; }
            r4 = "en";
          case 250:
            return r4;
          case 252:
            return r3;
        }
      }
    }, env);
  }

  // F5784 · availableLanguages
  function make5784(env) {
    return H.capture(function availableLanguages() {
      return env[0];
    }, env);
  }

  // F5785 · normalizeLanguagePreference
  function make5785(env) {
    return H.capture(function normalizeLanguagePreference(arg1) {
      return arg1;
    }, env);
  }

  // F5786 · isLanguagePreference
  function make5786(env) {
    return H.capture(function isLanguagePreference(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = "system";
      if (!(r4 === r1)) {
        r1 = typeof r4 === "string";
        if (!(!(typeof r4 === "string"))) {
          r2 = env;
          r3 = r2[0];
          r2 = r3.includes;
          r1 = Reflect.apply(r2, r3, [r4]);
        }
        return r1;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F20244
  function make20244(env) {
    return H.capture(function fn20244(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "hant";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "tw";
        r0 = r3 === r2;
      }
      if (!(r0)) {
        r2 = "hk";
        r0 = r3 === r2;
      }
      if (!(r0)) {
        r2 = "mo";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make510(void 0);
};
