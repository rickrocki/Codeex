// Metro 590 · messages-browser-annotate
module.exports = function(H) {
  // F591
  function make591(env) {
    return H.capture(function module590(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = ["browser.annotate."];
      r2.PREFIXES = r1;
      r1 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      r3 = {"browser.annotate.menu": "标注页面元素", "browser.annotate.hint": "点页面上的元素，写一句要改什么", "browser.annotate.placeholder": "要改什么？", "browser.annotate.cancel": "取消", "browser.annotate.send": "发到对话", "browser.annotate.needChat": "先打开一个对话，批注才有地方发", "browser.annotate.text": "【页面批注】{label}\n{comment}\n定位：{selector}\n视口：{width} × {height}"};
      r1["zh-Hans"] = r3;
      r3 = {"browser.annotate.menu": "標註頁面元素", "browser.annotate.hint": "點頁面上的元素，寫一句要改什麼", "browser.annotate.placeholder": "要改什麼？", "browser.annotate.cancel": "取消", "browser.annotate.send": "發到對話", "browser.annotate.needChat": "先開啟一個對話，批註才有地方送", "browser.annotate.text": "【頁面批註】{label}\n{comment}\n定位：{selector}\n視區：{width} × {height}"};
      r1["zh-Hant"] = r3;
      r3 = {"browser.annotate.menu": "Annotate elements", "browser.annotate.hint": "Tap an element on the page, then say what should change", "browser.annotate.placeholder": "What should change?", "browser.annotate.cancel": "Cancel", "browser.annotate.send": "Send to chat", "browser.annotate.needChat": "Open a chat first — comments need somewhere to go", "browser.annotate.text": "[Page comment] {label}\n{comment}\nTarget: {selector}\nViewport: {width} × {height}"};
      r1.en = r3;
      r3 = {"browser.annotate.menu": "要素に注釈", "browser.annotate.hint": "ページ上の要素をタップして、直したいことを書きます", "browser.annotate.placeholder": "何を直しますか？", "browser.annotate.cancel": "キャンセル", "browser.annotate.send": "会話に送る", "browser.annotate.needChat": "先に会話を開いてください。コメントの送り先がありません", "browser.annotate.text": "【ページのコメント】{label}\n{comment}\n位置：{selector}\nビューポート：{width} × {height}"};
      r1.ja = r3;
      r3 = {"browser.annotate.menu": "요소에 주석", "browser.annotate.hint": "페이지에서 요소를 탭하고 고칠 내용을 한 줄 적으세요", "browser.annotate.placeholder": "무엇을 고칠까요?", "browser.annotate.cancel": "취소", "browser.annotate.send": "대화로 보내기", "browser.annotate.needChat": "대화를 먼저 열어야 주석을 보낼 곳이 생깁니다", "browser.annotate.text": "【페이지 주석】{label}\n{comment}\n위치: {selector}\n뷰포트: {width} × {height}"};
      r1.ko = r3;
      r3 = {"browser.annotate.menu": "Elemente markieren", "browser.annotate.hint": "Tippe ein Element auf der Seite an und schreib kurz, was sich ändern soll", "browser.annotate.placeholder": "Was soll sich ändern?", "browser.annotate.cancel": "Abbrechen", "browser.annotate.send": "In den Chat senden", "browser.annotate.needChat": "Öffne zuerst einen Chat, sonst kann der Kommentar nirgendwohin", "browser.annotate.text": "【Seiten-Kommentar】{label}\n{comment}\nFundstelle: {selector}\nViewport: {width} × {height}"};
      r1.de = r3;
      r3 = {"browser.annotate.menu": "Marcar elementos", "browser.annotate.hint": "Toca un elemento de la página y escribe qué cambiar", "browser.annotate.placeholder": "¿Qué hay que cambiar?", "browser.annotate.cancel": "Cancelar", "browser.annotate.send": "Enviar al chat", "browser.annotate.needChat": "Abre primero un chat, si no el comentario no tiene dónde ir", "browser.annotate.text": "【Comentario de la página】{label}\n{comment}\nUbicación: {selector}\nViewport: {width} × {height}"};
      r1.es = r3;
      r3 = {"browser.annotate.menu": "Annoter les éléments", "browser.annotate.hint": "Touche un élément de la page et dis ce qu'il faut changer", "browser.annotate.placeholder": "Qu'est-ce qu'il faut changer ?", "browser.annotate.cancel": "Annuler", "browser.annotate.send": "Envoyer dans le chat", "browser.annotate.needChat": "Ouvre d'abord un chat, sinon le commentaire n'a nulle part où aller", "browser.annotate.text": "【Commentaire de page】{label}\n{comment}\nPosition : {selector}\nAffichage : {width} × {height}"};
      r1.fr = r3;
      r3 = {"browser.annotate.menu": "Anotar elementos", "browser.annotate.hint": "Toque em um elemento da página e escreva o que mudar", "browser.annotate.placeholder": "O que precisa mudar?", "browser.annotate.cancel": "Cancelar", "browser.annotate.send": "Enviar para o chat", "browser.annotate.needChat": "Abra um chat primeiro, senão o comentário não tem para onde ir", "browser.annotate.text": "【Comentário da página】{label}\n{comment}\nLocal: {selector}\nVisualização: {width} × {height}"};
      r1.pt = r3;
      r3 = {"browser.annotate.menu": "Разметка элементов", "browser.annotate.hint": "Нажмите на элемент страницы и напишите, что поменять", "browser.annotate.placeholder": "Что изменить?", "browser.annotate.cancel": "Отмена", "browser.annotate.send": "Отправить в чат", "browser.annotate.needChat": "Сначала откройте чат, иначе комментарий некуда отправить", "browser.annotate.text": "【Комментарий к странице】{label}\n{comment}\nМесто: {selector}\nВьюпорт: {width} × {height}"};
      r1.ru = r3;
      r3 = {"browser.annotate.menu": "Sayfa öğesine not ekle", "browser.annotate.hint": "Sayfadaki bir öğeye dokunun, neyin değişeceğini yazın", "browser.annotate.placeholder": "Ne değişecek?", "browser.annotate.cancel": "İptal", "browser.annotate.send": "Sohbete gönder", "browser.annotate.needChat": "Önce bir sohbet açın; not ancak o zaman gönderilebilir", "browser.annotate.text": "【Sayfa notu】{label}\n{comment}\nKonum: {selector}\nGörünüm: {width} × {height}"};
      r1.tr = r3;
      r2.MESSAGES = r1;
      return r0;
    }, env);
  }

  return make591(void 0);
};
