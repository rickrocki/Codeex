// Metro 558 · messages-sharenote
module.exports = function(H) {
  // F559
  function make559(env) {
    return H.capture(function module558(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = exports;
      r1 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.defineProperty;
      r3 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r4, r5, [r2, r3, r1]);
      r0 = void 0;
      r2.MESSAGES = r0;
      r2.PREFIXES = r0;
      r1 = ["sharenote."];
      r2.PREFIXES = r1;
      r1 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      r3 = {"sharenote.shareImage": "这张图带走：这一问一答、日期、会话名、项目与模型；不带附件和整棵会话树", "sharenote.shareText": "复制或分享出去的文字带走：出处、问答原文与动过的文件；不带附件", "sharenote.exportLog": "这个包带走：整棵会话树与附件，打成 ZIP，可能很大", "sharenote.exportMarkdown": "这份文档带走：整棵会话树的正文与图片，不含其他文件", "sharenote.footer.full": "出处：带全", "sharenote.footer.date": "出处：只留日期", "sharenote.footer.hidden": "出处：已隐去", "sharenote.footer.toggleHint": "点按切换：带全 / 只留日期 / 隐去"};
      r1["zh-Hans"] = r3;
      r3 = {"sharenote.shareImage": "這張圖帶走：這一問一答、日期、會話名、項目與模型；不帶附件和整棵會話樹", "sharenote.shareText": "複製或分享出去的文字帶走：出處、問答原文與動過的檔案；不帶附件", "sharenote.exportLog": "這個包帶走：整棵會話樹與附件，打包成 ZIP，可能很大", "sharenote.exportMarkdown": "這份文件帶走：整棵會話樹的正文與圖片，不含其他檔案", "sharenote.footer.full": "出處：帶全", "sharenote.footer.date": "出處：只留日期", "sharenote.footer.hidden": "出處：已隱去", "sharenote.footer.toggleHint": "點按切換：帶全 / 只留日期 / 隱去"};
      r1["zh-Hant"] = r3;
      r3 = {"sharenote.shareImage": "This image carries the Q&A, date, session name, project and model — not attachments or the whole session tree", "sharenote.shareText": "The copied or shared text carries the source line, the Q&A as written and the files touched — not attachments", "sharenote.exportLog": "This package carries the whole session tree and its attachments as a ZIP — it can get large", "sharenote.exportMarkdown": "This document carries the body and images of the whole session tree — no other files", "sharenote.footer.full": "Source line: full", "sharenote.footer.date": "Source line: date only", "sharenote.footer.hidden": "Source line: hidden", "sharenote.footer.toggleHint": "Tap to switch: full / date only / hidden"};
      r1.en = r3;
      r3 = {"sharenote.shareImage": "この画像に入るのは、この質問と回答・日付・セッション名・プロジェクト・モデル。添付と会話ツリー全体は入りません", "sharenote.shareText": "コピーや共有で出るのはテキストで、出所・やり取りの原文・触ったファイルが入ります。添付は入りません", "sharenote.exportLog": "このパッケージに入るのは、会話ツリー全体と添付をまとめた ZIP。大きくなることがあります", "sharenote.exportMarkdown": "この文書に入るのは、会話ツリー全体の本文と画像。ほかのファイルは入りません", "sharenote.footer.full": "出所：すべて表示", "sharenote.footer.date": "出所：日付のみ", "sharenote.footer.hidden": "出所：非表示", "sharenote.footer.toggleHint": "タップで切り替え：すべて表示 / 日付のみ / 非表示"};
      r1.ja = r3;
      r3 = {"sharenote.shareImage": "이 이미지에는 이 질문과 답변, 날짜, 세션 이름, 프로젝트, 모델이 들어갑니다. 첨부와 전체 대화 트리는 빠집니다", "sharenote.shareText": "복사하거나 공유하는 텍스트에는 출처, 문답 원문, 건드린 파일이 들어갑니다. 첨부는 빠집니다", "sharenote.exportLog": "이 패키지에는 전체 대화 트리와 첨부가 ZIP으로 들어갑니다. 아주 클 수 있습니다", "sharenote.exportMarkdown": "이 문서에는 전체 대화 트리의 본문과 그림이 들어갑니다. 다른 파일은 없습니다", "sharenote.footer.full": "출처: 모두 표시", "sharenote.footer.date": "출처: 날짜만", "sharenote.footer.hidden": "출처: 숨김", "sharenote.footer.toggleHint": "탭하여 전환: 모두 표시 / 날짜만 / 숨김"};
      r1.ko = r3;
      r3 = {"sharenote.shareImage": "Dieses Bild enthält Frage und Antwort, Datum, Chatname, Projekt und Modell – keine Anhänge und keinen ganzen Chatbaum", "sharenote.shareText": "Der kopierte oder geteilte Text enthält die Herkunft, den Wortlaut und die berührten Dateien – keine Anhänge", "sharenote.exportLog": "Dieses Paket enthält den ganzen Chatbaum samt Anhängen als ZIP – es kann groß werden", "sharenote.exportMarkdown": "Dieses Dokument enthält Text und Bilder des ganzen Chatbaums – keine weiteren Dateien", "sharenote.footer.full": "Herkunft: vollständig", "sharenote.footer.date": "Herkunft: nur Datum", "sharenote.footer.hidden": "Herkunft: ausgeblendet", "sharenote.footer.toggleHint": "Tippen zum Umschalten: vollständig / nur Datum / ausgeblendet"};
      r1.de = r3;
      r3 = {"sharenote.shareImage": "Esta imagen lleva la pregunta y la respuesta, la fecha, el nombre de la sesión, el proyecto y el modelo; no los adjuntos ni todo el árbol de la sesión", "sharenote.shareText": "El texto copiado o compartido lleva la procedencia, la pregunta y la respuesta tal cual y los archivos tocados; no los adjuntos", "sharenote.exportLog": "Este paquete lleva todo el árbol de la sesión y sus adjuntos en un ZIP; puede ser grande", "sharenote.exportMarkdown": "Este documento lleva el texto y las imágenes de todo el árbol de la sesión; no otros archivos", "sharenote.footer.full": "Procedencia: completa", "sharenote.footer.date": "Procedencia: solo la fecha", "sharenote.footer.hidden": "Procedencia: oculta", "sharenote.footer.toggleHint": "Toca para cambiar: completa / solo la fecha / oculta"};
      r1.es = r3;
      r3 = {"sharenote.shareImage": "Cette image contient la question et la réponse, la date, le nom de la session, le projet et le modèle ; pas les pièces jointes ni tout l'arbre de la session", "sharenote.shareText": "Le texte copié ou partagé contient la provenance, les échanges tels quels et les fichiers touchés ; pas les pièces jointes", "sharenote.exportLog": "Ce paquet contient tout l'arbre de la session et ses pièces jointes en ZIP ; il peut être volumineux", "sharenote.exportMarkdown": "Ce document contient le texte et les images de tout l'arbre de la session ; pas d'autres fichiers", "sharenote.footer.full": "Provenance : complète", "sharenote.footer.date": "Provenance : date seule", "sharenote.footer.hidden": "Provenance : masquée", "sharenote.footer.toggleHint": "Toucher pour changer : complète / date seule / masquée"};
      r1.fr = r3;
      r3 = {"sharenote.shareImage": "Esta imagem leva a pergunta e a resposta, a data, o nome da sessão, o projeto e o modelo; não leva anexos nem a árvore inteira da sessão", "sharenote.shareText": "O texto copiado ou compartilhado leva a origem, o texto como está e os arquivos mexidos; não leva anexos", "sharenote.exportLog": "Este pacote leva a árvore inteira da sessão e os anexos em ZIP; pode ficar grande", "sharenote.exportMarkdown": "Este documento leva o texto e as imagens da árvore inteira da sessão; não leva outros arquivos", "sharenote.footer.full": "Origem: completa", "sharenote.footer.date": "Origem: só a data", "sharenote.footer.hidden": "Origem: oculta", "sharenote.footer.toggleHint": "Toque para alternar: completa / só a data / oculta"};
      r1.pt = r3;
      r3 = {"sharenote.shareImage": "На картинке вопрос и ответ, дата, имя сессии, проект и модель; вложений и всего дерева сессии нет", "sharenote.shareText": "Скопированный или отправленный текст содержит источник, текст как есть и затронутые файлы; вложений нет", "sharenote.exportLog": "В этом архиве всё дерево сессии и вложения в ZIP; он может быть большим", "sharenote.exportMarkdown": "В этом файле текст и картинки всего дерева сессии; других файлов нет", "sharenote.footer.full": "Источник: полностью", "sharenote.footer.date": "Источник: только дата", "sharenote.footer.hidden": "Источник: скрыт", "sharenote.footer.toggleHint": "Нажмите, чтобы переключить: полностью / только дата / скрыт"};
      r1.ru = r3;
      r3 = {"sharenote.shareImage": "Bu görsel şunları içerir: bu soru-cevap, tarih, oturum adı, proje ve model; ekler ve tüm oturum ağacı hariç", "sharenote.shareText": "Kopyalanan veya paylaşılan metin şunları içerir: kaynak, soru-cevap metni ve değiştirilen dosyalar; ekler hariç", "sharenote.exportLog": "Bu paket şunları içerir: tüm oturum ağacı ve ekler, ZIP olarak; büyük olabilir", "sharenote.exportMarkdown": "Bu belge şunları içerir: tüm oturum ağacının metni ve görselleri; diğer dosyalar hariç", "sharenote.footer.full": "Kaynak: tam", "sharenote.footer.date": "Kaynak: yalnızca tarih", "sharenote.footer.hidden": "Kaynak: gizlendi", "sharenote.footer.toggleHint": "Değiştirmek için dokun: tam / yalnızca tarih / gizle"};
      r1.tr = r3;
      r2.MESSAGES = r1;
      return r0;
    }, env);
  }

  return make559(void 0);
};
