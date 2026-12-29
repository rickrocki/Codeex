// Metro 560 · messages-imgver
module.exports = function(H) {
  // F561
  function make561(env) {
    return H.capture(function module560(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = ["imgver."];
      r2.PREFIXES = r1;
      r1 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      r3 = {"imgver.candidate.hint": "其余 {count} 张，点一张换过来", "imgver.candidate.pick": "选中第 {n} 张候选", "imgver.viewAll": "共 {count} 张 · 全看"};
      r1["zh-Hans"] = r3;
      r3 = {"imgver.candidate.hint": "其餘 {count} 張，點一張換過來", "imgver.candidate.pick": "選中第 {n} 張候選", "imgver.viewAll": "共 {count} 張 · 全看"};
      r1["zh-Hant"] = r3;
      r3 = {"imgver.candidate.hint": "The other {count} — tap one to switch", "imgver.candidate.pick": "Select candidate {n}", "imgver.viewAll": "All {count} · view all"};
      r1.en = r3;
      r3 = {"imgver.candidate.hint": "残り {count} 枚・タップで切り替え", "imgver.candidate.pick": "{n} 枚目の候補を選択", "imgver.viewAll": "計 {count} 枚 · すべて見る"};
      r1.ja = r3;
      r3 = {"imgver.candidate.hint": "나머지 {count}장 · 눌러서 전환", "imgver.candidate.pick": "{n}번째 후보 선택", "imgver.viewAll": "총 {count}장 · 모두 보기"};
      r1.ko = r3;
      r3 = {"imgver.candidate.hint": "Die übrigen {count} — zum Wechseln tippen", "imgver.candidate.pick": "Kandidat {n} auswählen", "imgver.viewAll": "Alle {count} · alle ansehen"};
      r1.de = r3;
      r3 = {"imgver.candidate.hint": "Las otras {count}: toca una para cambiar", "imgver.candidate.pick": "Seleccionar la candidata {n}", "imgver.viewAll": "Ver las {count}"};
      r1.es = r3;
      r3 = {"imgver.candidate.hint": "Les {count} autres : touchez-en une pour changer", "imgver.candidate.pick": "Sélectionner la candidate {n}", "imgver.viewAll": "Voir les {count}"};
      r1.fr = r3;
      r3 = {"imgver.candidate.hint": "As outras {count}: toque em uma para trocar", "imgver.candidate.pick": "Selecionar a candidata {n}", "imgver.viewAll": "Ver as {count}"};
      r1.pt = r3;
      r3 = {"imgver.candidate.hint": "Ещё {count} — коснитесь, чтобы выбрать", "imgver.candidate.pick": "Выбрать вариант {n}", "imgver.viewAll": "Все {count} · просмотреть"};
      r1.ru = r3;
      r3 = {"imgver.candidate.hint": "Diğer {count} görsel; değiştirmek için birine dokun", "imgver.candidate.pick": "{n}. adayı seç", "imgver.viewAll": "Toplam {count} görsel · tümünü gör"};
      r1.tr = r3;
      r2.MESSAGES = r1;
      return r0;
    }, env);
  }

  return make561(void 0);
};
