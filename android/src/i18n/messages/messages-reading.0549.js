// Metro 549 · messages-reading
module.exports = function(H) {
  // F550
  function make550(env) {
    return H.capture(function module549(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["reading."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"reading.open": "整页阅读", "reading.title": "阅读", "reading.toc": "目录", "reading.tocTitle": "跳到某一节", "reading.tocEmpty": "这篇没有小标题", "reading.resume": "回到上次读到的位置", "reading.resumeA11y": "回到上次读到的那一段", "reading.closeA11y": "关闭阅读页", "reading.end": "到底了", "reading.jumpA11y": "跳到「{title}」"};
      value3["zh-Hans"] = value4;
      const value5 = {"reading.open": "整頁閱讀", "reading.title": "閱讀", "reading.toc": "目錄", "reading.tocTitle": "跳到某一節", "reading.tocEmpty": "這篇沒有小標題", "reading.resume": "回到上次讀到的位置", "reading.resumeA11y": "回到上次讀到的那一段", "reading.closeA11y": "關閉閱讀頁", "reading.end": "到底了", "reading.jumpA11y": "跳到「{title}」"};
      value3["zh-Hant"] = value5;
      const value6 = {"reading.open": "Read full page", "reading.title": "Read", "reading.toc": "Contents", "reading.tocTitle": "Jump to a section", "reading.tocEmpty": "No sections in this one", "reading.resume": "Back to where you stopped", "reading.resumeA11y": "Go back to the paragraph you stopped at", "reading.closeA11y": "Close the reading view", "reading.end": "That’s the end", "reading.jumpA11y": "Jump to “{title}”"};
      value3.en = value6;
      const value7 = {"reading.open": "ページで読む", "reading.title": "読む", "reading.toc": "目次", "reading.tocTitle": "節へ移動", "reading.tocEmpty": "この回答には見出しがありません", "reading.resume": "前回の位置に戻る", "reading.resumeA11y": "前回読んだ段落に戻る", "reading.closeA11y": "読書画面を閉じる", "reading.end": "ここまでです", "reading.jumpA11y": "「{title}」へ移動"};
      value3.ja = value7;
      const value8 = {"reading.open": "전체 화면으로 읽기", "reading.title": "읽기", "reading.toc": "목차", "reading.tocTitle": "항목으로 이동", "reading.tocEmpty": "이 답변에는 소제목이 없습니다", "reading.resume": "멈춘 곳으로 돌아가기", "reading.resumeA11y": "마지막으로 읽던 문단으로 돌아가기", "reading.closeA11y": "읽기 화면 닫기", "reading.end": "여기까지입니다", "reading.jumpA11y": "“{title}”(으)로 이동"};
      value3.ko = value8;
      const value9 = {"reading.open": "Ganzseitig lesen", "reading.title": "Lesen", "reading.toc": "Inhalt", "reading.tocTitle": "Zu einem Abschnitt springen", "reading.tocEmpty": "Diese Antwort hat keine Zwischentitel", "reading.resume": "Zurück zur letzten Stelle", "reading.resumeA11y": "Zurück zum zuletzt gelesenen Absatz", "reading.closeA11y": "Leseansicht schließen", "reading.end": "Das war alles", "reading.jumpA11y": "Zu „{title}“ springen"};
      value3.de = value9;
      const value10 = {"reading.open": "Leer a pantalla completa", "reading.title": "Leer", "reading.toc": "Índice", "reading.tocTitle": "Ir a una sección", "reading.tocEmpty": "Esta respuesta no tiene subtítulos", "reading.resume": "Volver a donde lo dejaste", "reading.resumeA11y": "Volver al párrafo donde lo dejaste", "reading.closeA11y": "Cerrar la vista de lectura", "reading.end": "Eso es todo", "reading.jumpA11y": "Ir a «{title}»"};
      value3.es = value10;
      const value11 = {"reading.open": "Lire en pleine page", "reading.title": "Lire", "reading.toc": "Sommaire", "reading.tocTitle": "Aller à une section", "reading.tocEmpty": "Cette réponse n’a pas de sous-titres", "reading.resume": "Revenir où vous en étiez", "reading.resumeA11y": "Revenir au paragraphe où vous vous êtes arrêté", "reading.closeA11y": "Fermer la vue de lecture", "reading.end": "C’est la fin", "reading.jumpA11y": "Aller à « {title} »"};
      value3.fr = value11;
      const value12 = {"reading.open": "Ler em página inteira", "reading.title": "Ler", "reading.toc": "Índice", "reading.tocTitle": "Ir para uma secção", "reading.tocEmpty": "Esta resposta não tem subtítulos", "reading.resume": "Voltar aonde parou", "reading.resumeA11y": "Voltar ao parágrafo onde parou", "reading.closeA11y": "Fechar a vista de leitura", "reading.end": "É o fim", "reading.jumpA11y": "Ir para «{title}»"};
      value3.pt = value12;
      const value13 = {"reading.open": "Читать на весь экран", "reading.title": "Чтение", "reading.toc": "Содержание", "reading.tocTitle": "Перейти к разделу", "reading.tocEmpty": "В этом ответе нет подзаголовков", "reading.resume": "Вернуться к последнему месту", "reading.resumeA11y": "Вернуться к абзацу, на котором остановились", "reading.closeA11y": "Закрыть режим чтения", "reading.end": "Это всё", "reading.jumpA11y": "Перейти к «{title}»"};
      value3.ru = value13;
      const value14 = {"reading.open": "Tam sayfa oku", "reading.title": "Okuma", "reading.toc": "İçindekiler", "reading.tocTitle": "Bir bölüme git", "reading.tocEmpty": "Bu yazının alt başlığı yok", "reading.resume": "Kaldığınız yere dön", "reading.resumeA11y": "Kaldığınız bölüme dön", "reading.closeA11y": "Okuma sayfasını kapat", "reading.end": "Sonuna geldiniz", "reading.jumpA11y": "«{title}» bölümüne git"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make550(void 0);
};
