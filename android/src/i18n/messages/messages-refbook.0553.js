// Metro 553 · messages-refbook
module.exports = function(H) {
  // F554
  function make554(env) {
    return H.capture(function module553(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["refbook."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"refbook.title": "参考资料", "refbook.menu": "参考资料", "refbook.filterAll": "全部", "refbook.category.web": "网页", "refbook.category.file": "文件", "refbook.category.search": "搜索词", "refbook.turnsRead": "第 {turns} 轮读过", "refbook.turnSeparator": "、", "refbook.timesRead": "读过 {count} 次", "refbook.copy": "复制全部", "refbook.copied": "已复制", "refbook.loading": "正在读取", "refbook.loadFailed": "读取失败", "refbook.retry": "重试", "refbook.empty": "这条会话还没读过资料", "refbook.emptyFilter": "这一档没有", "refbook.copyTitle": "参考资料", "refbook.copyCategory": "{category} · {count} 条"};
      value3["zh-Hans"] = value4;
      const value5 = {"refbook.title": "參考資料", "refbook.menu": "參考資料", "refbook.filterAll": "全部", "refbook.category.web": "網頁", "refbook.category.file": "檔案", "refbook.category.search": "搜尋詞", "refbook.turnsRead": "第 {turns} 輪讀過", "refbook.turnSeparator": "、", "refbook.timesRead": "讀過 {count} 次", "refbook.copy": "複製全部", "refbook.copied": "已複製", "refbook.loading": "正在讀取", "refbook.loadFailed": "讀取失敗", "refbook.retry": "重試", "refbook.empty": "這條會話還沒讀過資料", "refbook.emptyFilter": "這一檔沒有", "refbook.copyTitle": "參考資料", "refbook.copyCategory": "{category} · {count} 條"};
      value3["zh-Hant"] = value5;
      const value6 = {"refbook.title": "References", "refbook.menu": "References", "refbook.filterAll": "All", "refbook.category.web": "Web pages", "refbook.category.file": "Files", "refbook.category.search": "Searches", "refbook.turnsRead": "Read in turns {turns}", "refbook.turnSeparator": ", ", "refbook.timesRead": "Read {count} times", "refbook.copy": "Copy all", "refbook.copied": "Copied", "refbook.loading": "Loading", "refbook.loadFailed": "Could not load", "refbook.retry": "Retry", "refbook.empty": "This chat has not read any references yet", "refbook.emptyFilter": "Nothing in this category", "refbook.copyTitle": "References", "refbook.copyCategory": "{category} · {count}"};
      value3.en = value6;
      const value7 = {"refbook.title": "参考資料", "refbook.menu": "参考資料", "refbook.filterAll": "すべて", "refbook.category.web": "ウェブ", "refbook.category.file": "ファイル", "refbook.category.search": "検索語", "refbook.turnsRead": "{turns} ターン目に閲覧", "refbook.turnSeparator": "、", "refbook.timesRead": "{count} 回閲覧", "refbook.copy": "すべてコピー", "refbook.copied": "コピーしました", "refbook.loading": "読み込み中", "refbook.loadFailed": "読み込みに失敗しました", "refbook.retry": "再試行", "refbook.empty": "この会話はまだ資料を読んでいません", "refbook.emptyFilter": "この分類にはありません", "refbook.copyTitle": "参考資料", "refbook.copyCategory": "{category} · {count} 件"};
      value3.ja = value7;
      const value8 = {"refbook.title": "참고 자료", "refbook.menu": "참고 자료", "refbook.filterAll": "전체", "refbook.category.web": "웹페이지", "refbook.category.file": "파일", "refbook.category.search": "검색어", "refbook.turnsRead": "{turns}번째 턴에서 읽음", "refbook.turnSeparator": ", ", "refbook.timesRead": "{count}회 읽음", "refbook.copy": "전체 복사", "refbook.copied": "복사됨", "refbook.loading": "불러오는 중", "refbook.loadFailed": "불러오지 못했습니다", "refbook.retry": "다시 시도", "refbook.empty": "이 대화는 아직 자료를 읽지 않았습니다", "refbook.emptyFilter": "이 분류에는 없습니다", "refbook.copyTitle": "참고 자료", "refbook.copyCategory": "{category} · {count}개"};
      value3.ko = value8;
      const value9 = {"refbook.title": "Referenzen", "refbook.menu": "Referenzen", "refbook.filterAll": "Alle", "refbook.category.web": "Webseiten", "refbook.category.file": "Dateien", "refbook.category.search": "Suchbegriffe", "refbook.turnsRead": "Gelesen in Runde {turns}", "refbook.turnSeparator": ", ", "refbook.timesRead": "{count} Mal gelesen", "refbook.copy": "Alles kopieren", "refbook.copied": "Kopiert", "refbook.loading": "Wird geladen", "refbook.loadFailed": "Laden fehlgeschlagen", "refbook.retry": "Erneut versuchen", "refbook.empty": "Dieser Chat hat noch keine Referenzen gelesen", "refbook.emptyFilter": "In dieser Kategorie nichts", "refbook.copyTitle": "Referenzen", "refbook.copyCategory": "{category} · {count}"};
      value3.de = value9;
      const value10 = {"refbook.title": "Referencias", "refbook.menu": "Referencias", "refbook.filterAll": "Todas", "refbook.category.web": "Páginas web", "refbook.category.file": "Archivos", "refbook.category.search": "Búsquedas", "refbook.turnsRead": "Leído en el turno {turns}", "refbook.turnSeparator": ", ", "refbook.timesRead": "Leído {count} veces", "refbook.copy": "Copiar todo", "refbook.copied": "Copiado", "refbook.loading": "Cargando", "refbook.loadFailed": "No se pudo cargar", "refbook.retry": "Reintentar", "refbook.empty": "Este chat aún no ha leído referencias", "refbook.emptyFilter": "No hay nada en esta categoría", "refbook.copyTitle": "Referencias", "refbook.copyCategory": "{category} · {count}"};
      value3.es = value10;
      const value11 = {"refbook.title": "Références", "refbook.menu": "Références", "refbook.filterAll": "Toutes", "refbook.category.web": "Pages web", "refbook.category.file": "Fichiers", "refbook.category.search": "Recherches", "refbook.turnsRead": "Lu au tour {turns}", "refbook.turnSeparator": ", ", "refbook.timesRead": "Lu {count} fois", "refbook.copy": "Tout copier", "refbook.copied": "Copié", "refbook.loading": "Chargement", "refbook.loadFailed": "Échec du chargement", "refbook.retry": "Réessayer", "refbook.empty": "Cette conversation n'a encore lu aucune référence", "refbook.emptyFilter": "Rien dans cette catégorie", "refbook.copyTitle": "Références", "refbook.copyCategory": "{category} · {count}"};
      value3.fr = value11;
      const value12 = {"refbook.title": "Referências", "refbook.menu": "Referências", "refbook.filterAll": "Todas", "refbook.category.web": "Páginas web", "refbook.category.file": "Arquivos", "refbook.category.search": "Pesquisas", "refbook.turnsRead": "Lido no turno {turns}", "refbook.turnSeparator": ", ", "refbook.timesRead": "Lido {count} vezes", "refbook.copy": "Copiar tudo", "refbook.copied": "Copiado", "refbook.loading": "Carregando", "refbook.loadFailed": "Falha ao carregar", "refbook.retry": "Tentar novamente", "refbook.empty": "Esta conversa ainda não leu referências", "refbook.emptyFilter": "Nada nesta categoria", "refbook.copyTitle": "Referências", "refbook.copyCategory": "{category} · {count}"};
      value3.pt = value12;
      const value13 = {"refbook.title": "Источники", "refbook.menu": "Источники", "refbook.filterAll": "Все", "refbook.category.web": "Веб-страницы", "refbook.category.file": "Файлы", "refbook.category.search": "Поисковые запросы", "refbook.turnsRead": "Прочитано в ходе {turns}", "refbook.turnSeparator": ", ", "refbook.timesRead": "Прочитано {count} раз", "refbook.copy": "Копировать всё", "refbook.copied": "Скопировано", "refbook.loading": "Загрузка", "refbook.loadFailed": "Не удалось загрузить", "refbook.retry": "Повторить", "refbook.empty": "В этом чате ещё не было источников", "refbook.emptyFilter": "В этой категории пусто", "refbook.copyTitle": "Источники", "refbook.copyCategory": "{category} · {count}"};
      value3.ru = value13;
      const value14 = {"refbook.title": "Kaynaklar", "refbook.menu": "Kaynaklar", "refbook.filterAll": "Tümü", "refbook.category.web": "Web sayfası", "refbook.category.file": "Dosya", "refbook.category.search": "Arama terimi", "refbook.turnsRead": "{turns}. turda okundu", "refbook.turnSeparator": ", ", "refbook.timesRead": "{count} kez okundu", "refbook.copy": "Tümünü kopyala", "refbook.copied": "Kopyalandı", "refbook.loading": "Okunuyor", "refbook.loadFailed": "Okunamadı", "refbook.retry": "Yeniden dene", "refbook.empty": "Bu oturumda henüz kaynak okunmadı", "refbook.emptyFilter": "Bu kategoride yok", "refbook.copyTitle": "Kaynaklar", "refbook.copyCategory": "{category} · {count} öğe"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make554(void 0);
};
