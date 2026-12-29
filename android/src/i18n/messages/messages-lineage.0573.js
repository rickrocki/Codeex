// Metro 573 · messages-lineage
module.exports = function(H) {
  // F574
  function make574(env) {
    return H.capture(function module573(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = ["lineage."];
      r2.PREFIXES = r1;
      r1 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      r3 = {"lineage.note.fromTurn": "从「{title}」· 第 {turn} 轮分出", "lineage.note.from": "从「{title}」分出", "lineage.note.children": "已分出 {count} 条", "lineage.note.untitled": "未命名会话", "lineage.note.separator": " · ", "lineage.side.title": "侧边提问", "lineage.side.caption": "就着「{title}」问一句，问完收起，不写进对话", "lineage.side.placeholder": "问一句…", "lineage.side.send": "问", "lineage.side.thinking": "正在回答…", "lineage.side.close": "关闭侧边提问", "lineage.side.failed": "这一问没答上来：{reason}", "lineage.side.retry": "再问一次", "lineage.side.unsupported": "这台电脑上的插件版本还不支持侧边提问，更新插件后可用。", "lineage.side.empty": "这一句不会进这条会话的历史，也不会被导出。"};
      r1["zh-Hans"] = r3;
      r3 = {"lineage.note.fromTurn": "從「{title}」· 第 {turn} 輪分出", "lineage.note.from": "從「{title}」分出", "lineage.note.children": "已分出 {count} 條", "lineage.note.untitled": "未命名會話", "lineage.note.separator": " · ", "lineage.side.title": "側邊提問", "lineage.side.caption": "就著「{title}」問一句，問完收起，不寫進對話", "lineage.side.placeholder": "問一句…", "lineage.side.send": "問", "lineage.side.thinking": "正在回答…", "lineage.side.close": "關閉側邊提問", "lineage.side.failed": "這一問沒答上來：{reason}", "lineage.side.retry": "再問一次", "lineage.side.unsupported": "這台電腦上的插件版本還不支援側邊提問，更新插件後可用。", "lineage.side.empty": "這一句不會進這條會話的歷史，也不會被匯出。"};
      r1["zh-Hant"] = r3;
      r3 = {"lineage.note.fromTurn": "Forked from \"{title}\" · turn {turn}", "lineage.note.from": "Forked from \"{title}\"", "lineage.note.children": "{count} forks", "lineage.note.untitled": "Untitled session", "lineage.note.separator": " · ", "lineage.side.title": "Side question", "lineage.side.caption": "Ask about \"{title}\". Close it when you are done; it stays out of the conversation.", "lineage.side.placeholder": "Ask something…", "lineage.side.send": "Ask", "lineage.side.thinking": "Answering…", "lineage.side.close": "Close side question", "lineage.side.failed": "No answer: {reason}", "lineage.side.retry": "Ask again", "lineage.side.unsupported": "The plugin on this computer does not support side questions yet. Update the plugin to use it.", "lineage.side.empty": "This stays out of the conversation history and out of exports."};
      r1.en = r3;
      r3 = {"lineage.note.fromTurn": "「{title}」から分岐 · 第 {turn} ターン", "lineage.note.from": "「{title}」から分岐", "lineage.note.children": "{count} 件に分岐", "lineage.note.untitled": "無題のセッション", "lineage.note.separator": " · ", "lineage.side.title": "サイド質問", "lineage.side.caption": "「{title}」について一言聞く。閉じると消え、会話には残らない", "lineage.side.placeholder": "質問を入力…", "lineage.side.send": "質問", "lineage.side.thinking": "回答中…", "lineage.side.close": "サイド質問を閉じる", "lineage.side.failed": "答えが返りませんでした：{reason}", "lineage.side.retry": "もう一度聞く", "lineage.side.unsupported": "このパソコンのプラグインはまだサイド質問に対応していません。プラグインを更新すると使えます。", "lineage.side.empty": "このやり取りは会話履歴にもエクスポートにも残りません。"};
      r1.ja = r3;
      r3 = {"lineage.note.fromTurn": "\"{title}\"에서 분기 · {turn}번째 턴", "lineage.note.from": "\"{title}\"에서 분기", "lineage.note.children": "{count}개 분기됨", "lineage.note.untitled": "제목 없는 세션", "lineage.note.separator": " · ", "lineage.side.title": "곁질문", "lineage.side.caption": "\"{title}\"에 대해 한마디 묻기. 닫으면 사라지고 대화에 남지 않습니다", "lineage.side.placeholder": "질문 입력…", "lineage.side.send": "묻기", "lineage.side.thinking": "답변 중…", "lineage.side.close": "곁질문 닫기", "lineage.side.failed": "답을 받지 못했습니다: {reason}", "lineage.side.retry": "다시 묻기", "lineage.side.unsupported": "이 컴퓨터의 플러그인이 아직 곁질문을 지원하지 않습니다. 플러그인을 업데이트하면 사용할 수 있습니다.", "lineage.side.empty": "이 문답은 대화 기록에도 내보내기에도 남지 않습니다."};
      r1.ko = r3;
      r3 = {"lineage.note.fromTurn": "Abgezweigt von „{title}\" · Runde {turn}", "lineage.note.from": "Abgezweigt von „{title}\"", "lineage.note.children": "{count} Abzweigungen", "lineage.note.untitled": "Unbenannte Sitzung", "lineage.note.separator": " · ", "lineage.side.title": "Seitenfrage", "lineage.side.caption": "Etwas zu „{title}“ fragen und danach schließen. Die Frage bleibt außerhalb des Verlaufs.", "lineage.side.placeholder": "Etwas fragen…", "lineage.side.send": "Fragen", "lineage.side.thinking": "Antwort läuft…", "lineage.side.close": "Seitenfrage schließen", "lineage.side.failed": "Keine Antwort: {reason}", "lineage.side.retry": "Noch einmal fragen", "lineage.side.unsupported": "Das Plugin auf diesem Rechner unterstützt Seitenfragen noch nicht. Nach einem Update ist es verfügbar.", "lineage.side.empty": "Diese Frage wird nicht in den Verlauf aufgenommen und nicht exportiert."};
      r1.de = r3;
      r3 = {"lineage.note.fromTurn": "Bifurcada de «{title}» · turno {turn}", "lineage.note.from": "Bifurcada de «{title}»", "lineage.note.children": "{count} bifurcaciones", "lineage.note.untitled": "Sesión sin título", "lineage.note.separator": " · ", "lineage.side.title": "Pregunta lateral", "lineage.side.caption": "Pregunta algo sobre «{title}». Ciérrala al terminar; no se guarda en la conversación.", "lineage.side.placeholder": "Pregunta algo…", "lineage.side.send": "Preguntar", "lineage.side.thinking": "Respondiendo…", "lineage.side.close": "Cerrar pregunta lateral", "lineage.side.failed": "Sin respuesta: {reason}", "lineage.side.retry": "Preguntar otra vez", "lineage.side.unsupported": "El complemento de este ordenador aún no admite preguntas laterales. Actualízalo para usarlo.", "lineage.side.empty": "Esta pregunta no entra en el historial ni se exporta."};
      r1.es = r3;
      r3 = {"lineage.note.fromTurn": "Dérivée de « {title} » · tour {turn}", "lineage.note.from": "Dérivée de « {title} »", "lineage.note.children": "{count} dérivations", "lineage.note.untitled": "Session sans titre", "lineage.note.separator": " · ", "lineage.side.title": "Question latérale", "lineage.side.caption": "Posez une question sur « {title} ». Fermez-la ensuite ; elle ne sera pas enregistrée dans la conversation.", "lineage.side.placeholder": "Poser une question…", "lineage.side.send": "Demander", "lineage.side.thinking": "Réponse en cours…", "lineage.side.close": "Fermer la question latérale", "lineage.side.failed": "Pas de réponse : {reason}", "lineage.side.retry": "Redemander", "lineage.side.unsupported": "Le greffon de cet ordinateur ne prend pas encore en charge les questions latérales. Mettez-le à jour pour l’utiliser.", "lineage.side.empty": "Cette question n’entre ni dans l’historique ni dans l’export."};
      r1.fr = r3;
      r3 = {"lineage.note.fromTurn": "Derivada de «{title}» · turno {turn}", "lineage.note.from": "Derivada de «{title}»", "lineage.note.children": "{count} derivações", "lineage.note.untitled": "Sessão sem título", "lineage.note.separator": " · ", "lineage.side.title": "Pergunta lateral", "lineage.side.caption": "Pergunte algo sobre «{title}». Feche ao terminar; não fica na conversa.", "lineage.side.placeholder": "Pergunte algo…", "lineage.side.send": "Perguntar", "lineage.side.thinking": "A responder…", "lineage.side.close": "Fechar pergunta lateral", "lineage.side.failed": "Sem resposta: {reason}", "lineage.side.retry": "Perguntar outra vez", "lineage.side.unsupported": "O plugin deste computador ainda não suporta perguntas laterais. Atualize-o para usar.", "lineage.side.empty": "Esta pergunta não entra no histórico nem na exportação."};
      r1.pt = r3;
      r3 = {"lineage.note.fromTurn": "Ответвлено от «{title}» · ход {turn}", "lineage.note.from": "Ответвлено от «{title}»", "lineage.note.children": "Ответвлений: {count}", "lineage.note.untitled": "Сессия без названия", "lineage.note.separator": " · ", "lineage.side.title": "Вопрос сбоку", "lineage.side.caption": "Спросите о «{title}». Прочитав ответ, закройте окно; в переписку это не попадёт.", "lineage.side.placeholder": "Спросите что-нибудь…", "lineage.side.send": "Спросить", "lineage.side.thinking": "Отвечаю…", "lineage.side.close": "Закрыть вопрос сбоку", "lineage.side.failed": "Ответа нет: {reason}", "lineage.side.retry": "Спросить ещё раз", "lineage.side.unsupported": "Плагин на этом компьютере пока не поддерживает вопросы сбоку. Обновите плагин.", "lineage.side.empty": "Этот вопрос не попадёт ни в историю, ни в экспорт."};
      r1.ru = r3;
      r3 = {"lineage.note.fromTurn": "«{title}» · {turn}. turdan ayrıldı", "lineage.note.from": "«{title}» konusundan ayrıldı", "lineage.note.children": "{count} dal ayrıldı", "lineage.note.untitled": "Adsız oturum", "lineage.note.separator": " · ", "lineage.side.title": "Yan soru", "lineage.side.caption": "«{title}» hakkında bir soru sor; kapatınca konuşmaya yazılmaz", "lineage.side.placeholder": "Bir soru sor…", "lineage.side.send": "Sor", "lineage.side.thinking": "Yanıtlanıyor…", "lineage.side.close": "Yan soruyu kapat", "lineage.side.failed": "Bu soru yanıtlanamadı: {reason}", "lineage.side.retry": "Tekrar sor", "lineage.side.unsupported": "Bu bilgisayardaki eklenti sürümü yan soruyu henüz desteklemiyor; eklentiyi güncelleyince kullanılabilir.", "lineage.side.empty": "Bu soru bu oturumun geçmişine girmez ve dışa aktarılmaz."};
      r1.tr = r3;
      r2.MESSAGES = r1;
      return r0;
    }, env);
  }

  return make574(void 0);
};
