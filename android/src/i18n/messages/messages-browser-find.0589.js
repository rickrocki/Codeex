// Metro 589 · messages-browser-find
module.exports = function(H) {
  // F590
  function make590(env) {
    return H.capture(function module589(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["browser.find."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"browser.find.placeholder": "在页面中查找", "browser.find.prev": "上一处", "browser.find.next": "下一处", "browser.find.close": "关闭查找"};
      value3["zh-Hans"] = value4;
      const value5 = {"browser.find.placeholder": "在頁面中尋找", "browser.find.prev": "上一處", "browser.find.next": "下一處", "browser.find.close": "關閉尋找"};
      value3["zh-Hant"] = value5;
      const value6 = {"browser.find.placeholder": "Find in page", "browser.find.prev": "Previous match", "browser.find.next": "Next match", "browser.find.close": "Close find"};
      value3.en = value6;
      const value7 = {"browser.find.placeholder": "ページ内を検索", "browser.find.prev": "前を検索", "browser.find.next": "次を検索", "browser.find.close": "検索を閉じる"};
      value3.ja = value7;
      const value8 = {"browser.find.placeholder": "페이지에서 찾기", "browser.find.prev": "이전 찾기", "browser.find.next": "다음 찾기", "browser.find.close": "찾기 닫기"};
      value3.ko = value8;
      const value9 = {"browser.find.placeholder": "Auf Seite suchen", "browser.find.prev": "Vorheriger Treffer", "browser.find.next": "Nächster Treffer", "browser.find.close": "Suche schließen"};
      value3.de = value9;
      const value10 = {"browser.find.placeholder": "Buscar en la página", "browser.find.prev": "Coincidencia anterior", "browser.find.next": "Coincidencia siguiente", "browser.find.close": "Cerrar búsqueda"};
      value3.es = value10;
      const value11 = {"browser.find.placeholder": "Rechercher dans la page", "browser.find.prev": "Résultat précédent", "browser.find.next": "Résultat suivant", "browser.find.close": "Fermer la recherche"};
      value3.fr = value11;
      const value12 = {"browser.find.placeholder": "Procurar na página", "browser.find.prev": "Resultado anterior", "browser.find.next": "Resultado seguinte", "browser.find.close": "Fechar pesquisa"};
      value3.pt = value12;
      const value13 = {"browser.find.placeholder": "Поиск на странице", "browser.find.prev": "Предыдущее совпадение", "browser.find.next": "Следующее совпадение", "browser.find.close": "Закрыть поиск"};
      value3.ru = value13;
      const value14 = {"browser.find.placeholder": "Sayfada bul", "browser.find.prev": "Önceki eşleşme", "browser.find.next": "Sonraki eşleşme", "browser.find.close": "Aramayı kapat"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make590(void 0);
};
