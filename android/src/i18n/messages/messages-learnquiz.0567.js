// Metro 567 · messages-learnquiz
module.exports = function(H) {
  // F568
  function make568(env) {
    return H.capture(function module567(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = ["learnquiz."];
      r2.PREFIXES = r1;
      r1 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      r3 = {"learnquiz.assumption": "假设", "learnquiz.assumptionHint": "如果不对，可以换个读法", "learnquiz.assumptionChange": "换一种读法", "learnquiz.compareYours": "你的写法", "learnquiz.compareCorrect": "正确写法", "learnquiz.compareAnother": "再来一例", "learnquiz.indexTitle": "这一页 {count} 道题", "learnquiz.indexHint": "点哪道答哪道，答过的打勾", "learnquiz.problem": "第 {number} 题", "learnquiz.practiceStart": "练一道", "learnquiz.indexBack": "回题号目录", "learnquiz.practiceTitle": "同类练习", "learnquiz.practiceAgain": "再来一道"};
      r1["zh-Hans"] = r3;
      r3 = {"learnquiz.assumption": "假設", "learnquiz.assumptionHint": "如果不對，可以換個讀法", "learnquiz.assumptionChange": "換一種讀法", "learnquiz.compareYours": "你的寫法", "learnquiz.compareCorrect": "正確寫法", "learnquiz.compareAnother": "再來一例", "learnquiz.indexTitle": "這一頁 {count} 道題", "learnquiz.indexHint": "點哪道答哪道，答過的打勾", "learnquiz.problem": "第 {number} 題", "learnquiz.practiceStart": "練一道", "learnquiz.indexBack": "回題號目錄", "learnquiz.practiceTitle": "同類練習", "learnquiz.practiceAgain": "再來一道"};
      r1["zh-Hant"] = r3;
      r3 = {"learnquiz.assumption": "Assumption", "learnquiz.assumptionHint": "If this is wrong, pick another reading", "learnquiz.assumptionChange": "Change the reading", "learnquiz.compareYours": "Your version", "learnquiz.compareCorrect": "Correct version", "learnquiz.compareAnother": "One more example", "learnquiz.indexTitle": "{count} problems on this page", "learnquiz.indexHint": "Tap a number to answer it; answered ones are checked", "learnquiz.problem": "Problem {number}", "learnquiz.practiceStart": "Practice one", "learnquiz.indexBack": "Back to the index", "learnquiz.practiceTitle": "Practice", "learnquiz.practiceAgain": "Another one"};
      r1.en = r3;
      r3 = {"learnquiz.assumption": "前提", "learnquiz.assumptionHint": "違う場合は別の読み方を選べます", "learnquiz.assumptionChange": "読み方を変える", "learnquiz.compareYours": "あなたの書き方", "learnquiz.compareCorrect": "正しい書き方", "learnquiz.compareAnother": "もう一例", "learnquiz.indexTitle": "このページに {count} 問", "learnquiz.indexHint": "番号を押すとその問題に答えます。答えた問題には印が付きます", "learnquiz.problem": "第 {number} 問", "learnquiz.practiceStart": "一問練習する", "learnquiz.indexBack": "問題一覧に戻る", "learnquiz.practiceTitle": "類題", "learnquiz.practiceAgain": "もう一問"};
      r1.ja = r3;
      r3 = {"learnquiz.assumption": "전제", "learnquiz.assumptionHint": "다르면 다른 해석을 고를 수 있습니다", "learnquiz.assumptionChange": "해석 바꾸기", "learnquiz.compareYours": "내가 쓴 것", "learnquiz.compareCorrect": "바른 것", "learnquiz.compareAnother": "한 예 더", "learnquiz.indexTitle": "이 페이지에 {count}문제", "learnquiz.indexHint": "번호를 누르면 그 문제를 풉니다. 푼 문제에는 표시가 붙습니다", "learnquiz.problem": "{number}번 문제", "learnquiz.practiceStart": "한 문제 풀기", "learnquiz.indexBack": "문제 목록으로", "learnquiz.practiceTitle": "같은 유형 연습", "learnquiz.practiceAgain": "한 문제 더"};
      r1.ko = r3;
      r3 = {"learnquiz.assumption": "Annahme", "learnquiz.assumptionHint": "Falls das nicht stimmt, lies es anders", "learnquiz.assumptionChange": "Anders lesen", "learnquiz.compareYours": "Deine Fassung", "learnquiz.compareCorrect": "Die richtige Fassung", "learnquiz.compareAnother": "Noch ein Beispiel", "learnquiz.indexTitle": "{count} Aufgaben auf dieser Seite", "learnquiz.indexHint": "Tippe eine Nummer an, um sie zu lösen; gelöste sind abgehakt", "learnquiz.problem": "Aufgabe {number}", "learnquiz.practiceStart": "Eine üben", "learnquiz.indexBack": "Zurück zur Übersicht", "learnquiz.practiceTitle": "Übung", "learnquiz.practiceAgain": "Noch eine"};
      r1.de = r3;
      r3 = {"learnquiz.assumption": "Supuesto", "learnquiz.assumptionHint": "Si no es así, elige otra lectura", "learnquiz.assumptionChange": "Cambiar la lectura", "learnquiz.compareYours": "Tu versión", "learnquiz.compareCorrect": "La versión correcta", "learnquiz.compareAnother": "Otro ejemplo", "learnquiz.indexTitle": "{count} problemas en esta página", "learnquiz.indexHint": "Toca un número para responder; se marcan los ya respondidos", "learnquiz.problem": "Problema {number}", "learnquiz.practiceStart": "Practicar uno", "learnquiz.indexBack": "Volver al índice", "learnquiz.practiceTitle": "Práctica", "learnquiz.practiceAgain": "Otro más"};
      r1.es = r3;
      r3 = {"learnquiz.assumption": "Hypothèse", "learnquiz.assumptionHint": "Si ce n’est pas ça, choisis une autre lecture", "learnquiz.assumptionChange": "Changer la lecture", "learnquiz.compareYours": "Ta version", "learnquiz.compareCorrect": "La version correcte", "learnquiz.compareAnother": "Un autre exemple", "learnquiz.indexTitle": "{count} exercices sur cette page", "learnquiz.indexHint": "Touche un numéro pour répondre ; les exercices déjà traités sont cochés", "learnquiz.problem": "Exercice {number}", "learnquiz.practiceStart": "En faire un", "learnquiz.indexBack": "Revenir à l’index", "learnquiz.practiceTitle": "Entraînement", "learnquiz.practiceAgain": "Un autre"};
      r1.fr = r3;
      r3 = {"learnquiz.assumption": "Premissa", "learnquiz.assumptionHint": "Se não for assim, escolha outra leitura", "learnquiz.assumptionChange": "Trocar a leitura", "learnquiz.compareYours": "Sua versão", "learnquiz.compareCorrect": "A versão correta", "learnquiz.compareAnother": "Mais um exemplo", "learnquiz.indexTitle": "{count} questões nesta página", "learnquiz.indexHint": "Toque num número para responder; as respondidas ficam marcadas", "learnquiz.problem": "Questão {number}", "learnquiz.practiceStart": "Praticar uma", "learnquiz.indexBack": "Voltar ao índice", "learnquiz.practiceTitle": "Prática", "learnquiz.practiceAgain": "Mais uma"};
      r1.pt = r3;
      r3 = {"learnquiz.assumption": "Допущение", "learnquiz.assumptionHint": "Если это неверно, выбери другую трактовку", "learnquiz.assumptionChange": "Сменить трактовку", "learnquiz.compareYours": "Твой вариант", "learnquiz.compareCorrect": "Правильный вариант", "learnquiz.compareAnother": "Ещё пример", "learnquiz.indexTitle": "На этой странице задач: {count}", "learnquiz.indexHint": "Нажми номер, чтобы решить; решённые отмечены", "learnquiz.problem": "Задача {number}", "learnquiz.practiceStart": "Решить одну", "learnquiz.indexBack": "К списку задач", "learnquiz.practiceTitle": "Тренировка", "learnquiz.practiceAgain": "Ещё одну"};
      r1.ru = r3;
      r3 = {"learnquiz.assumption": "Varsayım", "learnquiz.assumptionHint": "Yanlışsa farklı bir okuma deneyebilirsiniz", "learnquiz.assumptionChange": "Farklı okuma", "learnquiz.compareYours": "Sizin yazımınız", "learnquiz.compareCorrect": "Doğru yazım", "learnquiz.compareAnother": "Bir örnek daha", "learnquiz.indexTitle": "Bu sayfada {count} soru", "learnquiz.indexHint": "Hangi soruya dokunursanız onu yanıtlayın; yanıtlananlar işaretlenir", "learnquiz.problem": "{number}. soru", "learnquiz.practiceStart": "Bir tane çöz", "learnquiz.indexBack": "Soru listesine dön", "learnquiz.practiceTitle": "Benzer alıştırma", "learnquiz.practiceAgain": "Bir tane daha"};
      r1.tr = r3;
      r2.MESSAGES = r1;
      return r0;
    }, env);
  }

  return make568(void 0);
};
