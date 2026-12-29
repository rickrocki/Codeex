// Metro 552 · messages-refs
module.exports = function(H) {
  // F553
  function make553(env) {
    return H.capture(function module552(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = ["refs."];
      r2.PREFIXES = r1;
      r1 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      r3 = {"refs.newBadge": "这一轮新读的", "refs.newNote": "另有 {count} 份前面读过", "refs.copyRow": "复制这一条", "refs.copyRowHint": "长按可复制这一条", "refs.copiedRow": "已复制这一条", "refs.openStepHint": "跳到第 {step} 步", "refs.scope": "只看这几份：{list}，其余别用", "refs.scopeJoin": "、", "refs.scopeEnter": "挑几份只用它们", "refs.scopeExit": "退出勾选", "refs.scopeAsk": "就这几份再问", "refs.scopeRowHint": "点一下勾选这一份，下一问只用勾中的"};
      r1["zh-Hans"] = r3;
      r3 = {"refs.newBadge": "這一輪新讀的", "refs.newNote": "另有 {count} 份前面讀過", "refs.copyRow": "複製這一條", "refs.copyRowHint": "長按可複製這一條", "refs.copiedRow": "已複製這一條", "refs.openStepHint": "跳到第 {step} 步", "refs.scope": "只看這幾份：{list}，其餘別用", "refs.scopeJoin": "、", "refs.scopeEnter": "挑幾份只用它們", "refs.scopeExit": "退出勾選", "refs.scopeAsk": "就這幾份再問", "refs.scopeRowHint": "點一下勾選這一份，下一問只用勾中的"};
      r1["zh-Hant"] = r3;
      r3 = {"refs.newBadge": "Read this turn", "refs.newNote": "{count} were read earlier", "refs.copyRow": "Copy this line", "refs.copyRowHint": "Long press to copy this line", "refs.copiedRow": "Line copied", "refs.openStepHint": "Jump to step {step}", "refs.scope": "Use only these: {list}. Nothing else.", "refs.scopeJoin": ", ", "refs.scopeEnter": "Choose sources", "refs.scopeExit": "Done picking", "refs.scopeAsk": "Ask again with only these", "refs.scopeRowHint": "Tap to select this one; the next question uses only the selected ones"};
      r1.en = r3;
      r3 = {"refs.newBadge": "今回読んだもの", "refs.newNote": "ほか {count} 件は前に読んだもの", "refs.copyRow": "この行をコピー", "refs.copyRowHint": "長押しでこの行をコピー", "refs.copiedRow": "この行をコピーしました", "refs.openStepHint": "ステップ {step} へ移動", "refs.scope": "これだけを見て：{list}。ほかは使わないで。", "refs.scopeJoin": "、", "refs.scopeEnter": "使う資料を選ぶ", "refs.scopeExit": "選択を終える", "refs.scopeAsk": "これだけで聞き直す", "refs.scopeRowHint": "タップで選択。次の質問は選んだものだけを使います"};
      r1.ja = r3;
      r3 = {"refs.newBadge": "이번 턴에 읽음", "refs.newNote": "이전에 읽은 {count}개", "refs.copyRow": "이 줄 복사", "refs.copyRowHint": "길게 눌러 이 줄 복사", "refs.copiedRow": "이 줄을 복사했습니다", "refs.openStepHint": "{step}번째 단계로 이동", "refs.scope": "이것만 보고: {list}. 나머지는 쓰지 마.", "refs.scopeJoin": ", ", "refs.scopeEnter": "쓸 자료 고르기", "refs.scopeExit": "선택 끝내기", "refs.scopeAsk": "이것들로만 다시 묻기", "refs.scopeRowHint": "눌러서 선택하세요. 다음 질문은 선택한 것만 사용해요"};
      r1.ko = r3;
      r3 = {"refs.newBadge": "In diesem Durchgang gelesen", "refs.newNote": "{count} wurden vorher gelesen", "refs.copyRow": "Diese Zeile kopieren", "refs.copyRowHint": "Lange drücken, um diese Zeile zu kopieren", "refs.copiedRow": "Zeile kopiert", "refs.openStepHint": "Zu Schritt {step} springen", "refs.scope": "Nur diese verwenden: {list}. Nichts anderes.", "refs.scopeJoin": ", ", "refs.scopeEnter": "Quellen auswählen", "refs.scopeExit": "Auswahl beenden", "refs.scopeAsk": "Nur damit erneut fragen", "refs.scopeRowHint": "Tippen zum Auswählen; die nächste Frage nutzt nur die Ausgewählten"};
      r1.de = r3;
      r3 = {"refs.newBadge": "Leído en este turno", "refs.newNote": "{count} ya se habían leído", "refs.copyRow": "Copiar esta línea", "refs.copyRowHint": "Mantén pulsado para copiar esta línea", "refs.copiedRow": "Línea copiada", "refs.openStepHint": "Ir al paso {step}", "refs.scope": "Usa solo estos: {list}. Nada más.", "refs.scopeJoin": ", ", "refs.scopeEnter": "Elegir fuentes", "refs.scopeExit": "Terminar selección", "refs.scopeAsk": "Preguntar solo con estos", "refs.scopeRowHint": "Toca para elegir; la próxima pregunta usa solo los elegidos"};
      r1.es = r3;
      r3 = {"refs.newBadge": "Lu dans ce tour", "refs.newNote": "{count} déjà lus auparavant", "refs.copyRow": "Copier cette ligne", "refs.copyRowHint": "Appui long pour copier cette ligne", "refs.copiedRow": "Ligne copiée", "refs.openStepHint": "Aller à l’étape {step}", "refs.scope": "Utilise seulement ceux-ci : {list}. Rien d’autre.", "refs.scopeJoin": ", ", "refs.scopeEnter": "Choisir des sources", "refs.scopeExit": "Terminer la sélection", "refs.scopeAsk": "Redemander avec ceux-ci", "refs.scopeRowHint": "Touchez pour choisir ; la prochaine question n’utilisera que ceux-ci"};
      r1.fr = r3;
      r3 = {"refs.newBadge": "Lido neste turno", "refs.newNote": "{count} já lidos antes", "refs.copyRow": "Copiar esta linha", "refs.copyRowHint": "Toque e segure para copiar esta linha", "refs.copiedRow": "Linha copiada", "refs.openStepHint": "Ir para a etapa {step}", "refs.scope": "Use apenas estes: {list}. Nada além.", "refs.scopeJoin": ", ", "refs.scopeEnter": "Escolher fontes", "refs.scopeExit": "Concluir seleção", "refs.scopeAsk": "Perguntar só com estes", "refs.scopeRowHint": "Toque para escolher; a próxima pergunta usa só os escolhidos"};
      r1.pt = r3;
      r3 = {"refs.newBadge": "Прочитано в этом ходе", "refs.newNote": "Ещё {count} прочитано раньше", "refs.copyRow": "Скопировать эту строку", "refs.copyRowHint": "Долгое нажатие — скопировать эту строку", "refs.copiedRow": "Строка скопирована", "refs.openStepHint": "Перейти к шагу {step}", "refs.scope": "Используй только это: {list}. Больше ничего.", "refs.scopeJoin": ", ", "refs.scopeEnter": "Выбрать источники", "refs.scopeExit": "Закончить выбор", "refs.scopeAsk": "Спросить только по этим", "refs.scopeRowHint": "Коснитесь, чтобы выбрать; следующий вопрос использует только выбранные"};
      r1.ru = r3;
      r3 = {"refs.newBadge": "Bu turda yeni okunan", "refs.newNote": "Ayrıca daha önce okunan {count} öğe var", "refs.copyRow": "Bu öğeyi kopyala", "refs.copyRowHint": "Kopyalamak için basılı tutun", "refs.copiedRow": "Bu öğe kopyalandı", "refs.openStepHint": "{step}. adıma git", "refs.scope": "Yalnızca bunlara bak: {list}, diğerlerini kullanma", "refs.scopeJoin": ", ", "refs.scopeEnter": "Birkaçını seç ve yalnızca onları kullan", "refs.scopeExit": "Seçimden çık", "refs.scopeAsk": "Yalnızca bunlarla tekrar sor", "refs.scopeRowHint": "Seçmek için dokunun; sonraki soruda yalnızca seçilenler kullanılır"};
      r1.tr = r3;
      r2.MESSAGES = r1;
      return r0;
    }, env);
  }

  return make553(void 0);
};
