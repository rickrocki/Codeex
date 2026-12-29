// Metro 564 · messages-learnhint
module.exports = function(H) {
  // F565
  function make565(env) {
    return H.capture(function module564(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["learnhint."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"learnhint.think": "想想：{hint}", "learnhint.next": "下一步", "learnhint.reason": "凭什么：{reason}"};
      value3["zh-Hans"] = value4;
      const value5 = {"learnhint.think": "想想：{hint}", "learnhint.next": "下一步", "learnhint.reason": "憑什麼：{reason}"};
      value3["zh-Hant"] = value5;
      const value6 = {"learnhint.think": "Think: {hint}", "learnhint.next": "Next step", "learnhint.reason": "Why it holds: {reason}"};
      value3.en = value6;
      const value7 = {"learnhint.think": "ヒント：{hint}", "learnhint.next": "次のステップ", "learnhint.reason": "なぜ成り立つか：{reason}"};
      value3.ja = value7;
      const value8 = {"learnhint.think": "생각해 보기: {hint}", "learnhint.next": "다음 단계", "learnhint.reason": "왜 성립하는가: {reason}"};
      value3.ko = value8;
      const value9 = {"learnhint.think": "Denk nach: {hint}", "learnhint.next": "Nächster Schritt", "learnhint.reason": "Warum das gilt: {reason}"};
      value3.de = value9;
      const value10 = {"learnhint.think": "Piensa: {hint}", "learnhint.next": "Siguiente paso", "learnhint.reason": "Por qué se cumple: {reason}"};
      value3.es = value10;
      const value11 = {"learnhint.think": "Réfléchis : {hint}", "learnhint.next": "Étape suivante", "learnhint.reason": "Pourquoi cela tient : {reason}"};
      value3.fr = value11;
      const value12 = {"learnhint.think": "Pense: {hint}", "learnhint.next": "Próximo passo", "learnhint.reason": "Por que vale: {reason}"};
      value3.pt = value12;
      const value13 = {"learnhint.think": "Подумай: {hint}", "learnhint.next": "Следующий шаг", "learnhint.reason": "Почему это верно: {reason}"};
      value3.ru = value13;
      const value14 = {"learnhint.think": "Düşün: {hint}", "learnhint.next": "İleri", "learnhint.reason": "Gerekçe: {reason}"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make565(void 0);
};
