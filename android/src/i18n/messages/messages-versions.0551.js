// Metro 551 · messages-versions
module.exports = function(H) {
  // F552
  function make552(env) {
    return H.capture(function module551(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = ["versions."];
      r2.PREFIXES = r1;
      r1 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      r3 = {"versions.badge": "第 {n} 版", "versions.menu.title": "这个文件有 {count} 版", "versions.menu.current": "第 {n} 版（这一轮）", "versions.menu.previous": "第 {n} 版（第 {turn} 轮）", "versions.menu.compare": "对比第 {from} 版与第 {to} 版", "versions.menu.missing": "这一版没在本机打开过，看不到旧内容", "versions.diff.title": "{name} · 第 {from} 版 → 第 {to} 版", "versions.diff.summary": "{add} 行新增 · {del} 行删除", "versions.diff.tooLarge": "两版改动太大，只能整段对比", "versions.diff.truncated": "只显示前 {shown} 行（共 {total} 行）", "versions.diff.unchanged": "两版内容一样"};
      r1["zh-Hans"] = r3;
      r3 = {"versions.badge": "第 {n} 版", "versions.menu.title": "這個檔案有 {count} 版", "versions.menu.current": "第 {n} 版（這一輪）", "versions.menu.previous": "第 {n} 版（第 {turn} 輪）", "versions.menu.compare": "對比第 {from} 版與第 {to} 版", "versions.menu.missing": "這一版沒在本機開啟過，看不到舊內容", "versions.diff.title": "{name} · 第 {from} 版 → 第 {to} 版", "versions.diff.summary": "{add} 行新增 · {del} 行刪除", "versions.diff.tooLarge": "兩版改動太大，只能整段對比", "versions.diff.truncated": "只顯示前 {shown} 行（共 {total} 行）", "versions.diff.unchanged": "兩版內容一樣"};
      r1["zh-Hant"] = r3;
      r3 = {"versions.badge": "Version {n}", "versions.menu.title": "This file has {count} versions", "versions.menu.current": "Version {n} (this turn)", "versions.menu.previous": "Version {n} (turn {turn})", "versions.menu.compare": "Compare version {from} with {to}", "versions.menu.missing": "This version was never opened on this device, so the old content is not available", "versions.diff.title": "{name} · version {from} → {to}", "versions.diff.summary": "{add} lines added · {del} lines removed", "versions.diff.tooLarge": "The two versions differ too much; showing a whole-block comparison only", "versions.diff.truncated": "Showing the first {shown} lines (of {total})", "versions.diff.unchanged": "Both versions are identical"};
      r1.en = r3;
      r3 = {"versions.badge": "第 {n} 版", "versions.menu.title": "このファイルには {count} 版あります", "versions.menu.current": "第 {n} 版（今回のターン）", "versions.menu.previous": "第 {n} 版（第 {turn} ターン）", "versions.menu.compare": "第 {from} 版と第 {to} 版を比較", "versions.menu.missing": "この版はこの端末で開いたことがないため、古い内容は表示できません", "versions.diff.title": "{name} · 第 {from} 版 → 第 {to} 版", "versions.diff.summary": "{add} 行追加 · {del} 行削除", "versions.diff.tooLarge": "2 つの版の違いが大きすぎるため、全体の比較のみ表示します", "versions.diff.truncated": "先頭 {shown} 行のみ表示（全 {total} 行）", "versions.diff.unchanged": "2 つの版は同じ内容です"};
      r1.ja = r3;
      r3 = {"versions.badge": "{n}판", "versions.menu.title": "이 파일에는 {count}개 버전이 있습니다", "versions.menu.current": "{n}판 (이번 턴)", "versions.menu.previous": "{n}판 ({turn}번째 턴)", "versions.menu.compare": "{from}판과 {to}판 비교", "versions.menu.missing": "이 버전은 이 기기에서 열어 본 적이 없어 이전 내용을 볼 수 없습니다", "versions.diff.title": "{name} · {from}판 → {to}판", "versions.diff.summary": "{add}줄 추가 · {del}줄 삭제", "versions.diff.tooLarge": "두 버전의 차이가 너무 커서 전체 비교만 표시합니다", "versions.diff.truncated": "앞 {shown}줄만 표시 (전체 {total}줄)", "versions.diff.unchanged": "두 버전의 내용이 같습니다"};
      r1.ko = r3;
      r3 = {"versions.badge": "Version {n}", "versions.menu.title": "Diese Datei hat {count} Versionen", "versions.menu.current": "Version {n} (dieser Zug)", "versions.menu.previous": "Version {n} (Zug {turn})", "versions.menu.compare": "Version {from} mit Version {to} vergleichen", "versions.menu.missing": "Diese Version wurde auf diesem Gerät nie geöffnet, der alte Inhalt ist nicht verfügbar", "versions.diff.title": "{name} · Version {from} → {to}", "versions.diff.summary": "{add} Zeilen hinzugefügt · {del} Zeilen entfernt", "versions.diff.tooLarge": "Die Unterschiede sind zu groß, daher nur der ganze Block", "versions.diff.truncated": "Nur die ersten {shown} Zeilen (von {total})", "versions.diff.unchanged": "Beide Versionen sind identisch"};
      r1.de = r3;
      r3 = {"versions.badge": "Versión {n}", "versions.menu.title": "Este archivo tiene {count} versiones", "versions.menu.current": "Versión {n} (este turno)", "versions.menu.previous": "Versión {n} (turno {turn})", "versions.menu.compare": "Comparar la versión {from} con la {to}", "versions.menu.missing": "Esta versión nunca se abrió en este dispositivo, el contenido anterior no está disponible", "versions.diff.title": "{name} · versión {from} → {to}", "versions.diff.summary": "{add} líneas añadidas · {del} líneas eliminadas", "versions.diff.tooLarge": "Las versiones cambian demasiado, solo se muestra la comparación completa", "versions.diff.truncated": "Solo se muestran las primeras {shown} líneas (de {total})", "versions.diff.unchanged": "Las dos versiones son idénticas"};
      r1.es = r3;
      r3 = {"versions.badge": "Version {n}", "versions.menu.title": "Ce fichier a {count} versions", "versions.menu.current": "Version {n} (ce tour)", "versions.menu.previous": "Version {n} (tour {turn})", "versions.menu.compare": "Comparer la version {from} et la {to}", "versions.menu.missing": "Cette version n'a jamais été ouverte sur cet appareil, le contenu précédent est indisponible", "versions.diff.title": "{name} · version {from} → {to}", "versions.diff.summary": "{add} lignes ajoutées · {del} lignes supprimées", "versions.diff.tooLarge": "Les deux versions diffèrent trop, seul le bloc complet est affiché", "versions.diff.truncated": "Seules les {shown} premières lignes sont affichées (sur {total})", "versions.diff.unchanged": "Les deux versions sont identiques"};
      r1.fr = r3;
      r3 = {"versions.badge": "Versão {n}", "versions.menu.title": "Este arquivo tem {count} versões", "versions.menu.current": "Versão {n} (este turno)", "versions.menu.previous": "Versão {n} (turno {turn})", "versions.menu.compare": "Comparar a versão {from} com a {to}", "versions.menu.missing": "Esta versão nunca foi aberta neste aparelho, o conteúdo antigo não está disponível", "versions.diff.title": "{name} · versão {from} → {to}", "versions.diff.summary": "{add} linhas adicionadas · {del} linhas removidas", "versions.diff.tooLarge": "As versões mudam demais, apenas a comparação completa é exibida", "versions.diff.truncated": "Mostrando apenas as primeiras {shown} linhas (de {total})", "versions.diff.unchanged": "As duas versões são iguais"};
      r1.pt = r3;
      r3 = {"versions.badge": "Версия {n}", "versions.menu.title": "В этом файле {count} версий", "versions.menu.current": "Версия {n} (этот ход)", "versions.menu.previous": "Версия {n} (ход {turn})", "versions.menu.compare": "Сравнить версию {from} с версией {to}", "versions.menu.missing": "Эта версия ни разу не открывалась на этом устройстве, старое содержимое недоступно", "versions.diff.title": "{name} · версия {from} → {to}", "versions.diff.summary": "Добавлено строк: {add} · удалено: {del}", "versions.diff.tooLarge": "Версии слишком сильно отличаются, показано только сравнение целиком", "versions.diff.truncated": "Показаны только первые {shown} строк (всего {total})", "versions.diff.unchanged": "Обе версии одинаковы"};
      r1.ru = r3;
      r3 = {"versions.badge": "{n}. sürüm", "versions.menu.title": "Bu dosyanın {count} sürümü var", "versions.menu.current": "{n}. sürüm (bu tur)", "versions.menu.previous": "{n}. sürüm ({turn}. tur)", "versions.menu.compare": "{from}. ve {to}. sürümleri karşılaştır", "versions.menu.missing": "Bu sürüm bu cihazda açılmadı, eski içerik görülemiyor", "versions.diff.title": "{name} · {from}. sürüm → {to}. sürüm", "versions.diff.summary": "{add} satır eklendi · {del} satır silindi", "versions.diff.tooLarge": "İki sürüm arasındaki değişiklik çok büyük, yalnızca blok olarak karşılaştırılabilir", "versions.diff.truncated": "Yalnızca ilk {shown} satır gösteriliyor (toplam {total} satır)", "versions.diff.unchanged": "İki sürümün içeriği aynı"};
      r1.tr = r3;
      r2.MESSAGES = r1;
      return r0;
    }, env);
  }

  return make552(void 0);
};
