// Metro 574 · messages-inbox
module.exports = function(H) {
  // F575
  function make575(env) {
    return H.capture(function module574(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["inbox."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"inbox.recent.a11y": "把刚截的图加进附件"};
      value3["zh-Hans"] = value4;
      const value5 = {"inbox.recent.a11y": "把剛截的圖加進附件"};
      value3["zh-Hant"] = value5;
      const value6 = {"inbox.recent.a11y": "Attach the screenshot you just took"};
      value3.en = value6;
      const value7 = {"inbox.recent.a11y": "いま撮ったスクリーンショットを添付"};
      value3.ja = value7;
      const value8 = {"inbox.recent.a11y": "방금 캡처한 화면을 첨부"};
      value3.ko = value8;
      const value9 = {"inbox.recent.a11y": "Den gerade aufgenommenen Screenshot anhängen"};
      value3.de = value9;
      const value10 = {"inbox.recent.a11y": "Adjuntar la captura que acabas de hacer"};
      value3.es = value10;
      const value11 = {"inbox.recent.a11y": "Joindre la capture d'écran à l'instant"};
      value3.fr = value11;
      const value12 = {"inbox.recent.a11y": "Anexar a captura que acabou de fazer"};
      value3.pt = value12;
      const value13 = {"inbox.recent.a11y": "Прикрепить только что сделанный снимок экрана"};
      value3.ru = value13;
      const value14 = {"inbox.recent.a11y": "Az önce alınan ekran görüntüsünü ekle"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make575(void 0);
};
