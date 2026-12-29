// Metro 580 · messages-localAgentMessage
module.exports = function(H) {
  // F581
  function make581(env) {
    return H.capture(function module580(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["localAgentMessage."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"localAgentMessage.more": "消息操作", "localAgentMessage.copy": "复制", "localAgentMessage.selectText": "选择文字", "localAgentMessage.copyAll": "复制全部", "localAgentMessage.close": "关闭", "localAgentMessage.previewAttachment": "预览 {name}", "localAgentMessage.previewUnsupported": "此文件暂不支持内容预览。附件仍保留在草稿中。", "localAgentMessage.previewFailed": "预览读取失败，附件仍保留在草稿中。", "localAgentMessage.pickerFailed": "未能读取所选附件，请重试"};
      value3["zh-Hans"] = value4;
      const value5 = {"localAgentMessage.more": "訊息操作", "localAgentMessage.copy": "複製", "localAgentMessage.selectText": "選擇文字", "localAgentMessage.copyAll": "複製全部", "localAgentMessage.close": "關閉", "localAgentMessage.previewAttachment": "預覽 {name}", "localAgentMessage.previewUnsupported": "此檔案暫不支援內容預覽。附件仍保留在草稿中。", "localAgentMessage.previewFailed": "預覽讀取失敗，附件仍保留在草稿中。", "localAgentMessage.pickerFailed": "無法讀取所選附件，請重試"};
      value3["zh-Hant"] = value5;
      const value6 = {"localAgentMessage.more": "Message actions", "localAgentMessage.copy": "Copy", "localAgentMessage.selectText": "Select text", "localAgentMessage.copyAll": "Copy all", "localAgentMessage.close": "Close", "localAgentMessage.previewAttachment": "Preview {name}", "localAgentMessage.previewUnsupported": "Content preview is not available for this file. The attachment stays in your draft.", "localAgentMessage.previewFailed": "Could not load the preview. The attachment stays in your draft.", "localAgentMessage.pickerFailed": "Could not read the selected attachment. Try again."};
      value3.en = value6;
      const value7 = {"localAgentMessage.more": "メッセージ操作", "localAgentMessage.copy": "コピー", "localAgentMessage.selectText": "テキストを選択", "localAgentMessage.copyAll": "すべてコピー", "localAgentMessage.close": "閉じる", "localAgentMessage.previewAttachment": "{name} をプレビュー", "localAgentMessage.previewUnsupported": "このファイルは内容をプレビューできません。添付は下書きに残ります。", "localAgentMessage.previewFailed": "プレビューを読み込めません。添付は下書きに残ります。", "localAgentMessage.pickerFailed": "選択した添付を読み込めません。再試行してください。"};
      value3.ja = value7;
      const value8 = {"localAgentMessage.more": "메시지 작업", "localAgentMessage.copy": "복사", "localAgentMessage.selectText": "텍스트 선택", "localAgentMessage.copyAll": "전체 복사", "localAgentMessage.close": "닫기", "localAgentMessage.previewAttachment": "{name} 미리보기", "localAgentMessage.previewUnsupported": "이 파일은 내용 미리보기를 지원하지 않습니다. 첨부는 초안에 유지됩니다.", "localAgentMessage.previewFailed": "미리보기를 불러오지 못했습니다. 첨부는 초안에 유지됩니다.", "localAgentMessage.pickerFailed": "선택한 첨부를 읽지 못했습니다. 다시 시도하세요."};
      value3.ko = value8;
      const value9 = {"localAgentMessage.more": "Nachrichtenaktionen", "localAgentMessage.copy": "Kopieren", "localAgentMessage.selectText": "Text auswählen", "localAgentMessage.copyAll": "Alles kopieren", "localAgentMessage.close": "Schließen", "localAgentMessage.previewAttachment": "{name} ansehen", "localAgentMessage.previewUnsupported": "Für diese Datei ist keine Inhaltsvorschau verfügbar. Der Anhang bleibt im Entwurf.", "localAgentMessage.previewFailed": "Vorschau konnte nicht geladen werden. Der Anhang bleibt im Entwurf.", "localAgentMessage.pickerFailed": "Der ausgewählte Anhang konnte nicht gelesen werden. Erneut versuchen."};
      value3.de = value9;
      const value10 = {"localAgentMessage.more": "Acciones del mensaje", "localAgentMessage.copy": "Copiar", "localAgentMessage.selectText": "Seleccionar texto", "localAgentMessage.copyAll": "Copiar todo", "localAgentMessage.close": "Cerrar", "localAgentMessage.previewAttachment": "Vista previa de {name}", "localAgentMessage.previewUnsupported": "Este archivo no admite vista previa del contenido. El adjunto permanece en el borrador.", "localAgentMessage.previewFailed": "No se pudo cargar la vista previa. El adjunto permanece en el borrador.", "localAgentMessage.pickerFailed": "No se pudo leer el adjunto seleccionado. Inténtalo de nuevo."};
      value3.es = value10;
      const value11 = {"localAgentMessage.more": "Actions du message", "localAgentMessage.copy": "Copier", "localAgentMessage.selectText": "Sélectionner du texte", "localAgentMessage.copyAll": "Tout copier", "localAgentMessage.close": "Fermer", "localAgentMessage.previewAttachment": "Aperçu de {name}", "localAgentMessage.previewUnsupported": "Aucun aperçu du contenu pour ce fichier. La pièce jointe reste dans le brouillon.", "localAgentMessage.previewFailed": "Aperçu indisponible. La pièce jointe reste dans le brouillon.", "localAgentMessage.pickerFailed": "Impossible de lire la pièce jointe choisie. Réessayez."};
      value3.fr = value11;
      const value12 = {"localAgentMessage.more": "Ações da mensagem", "localAgentMessage.copy": "Copiar", "localAgentMessage.selectText": "Selecionar texto", "localAgentMessage.copyAll": "Copiar tudo", "localAgentMessage.close": "Fechar", "localAgentMessage.previewAttachment": "Prévia de {name}", "localAgentMessage.previewUnsupported": "Este arquivo não oferece prévia do conteúdo. O anexo continua no rascunho.", "localAgentMessage.previewFailed": "Não foi possível abrir a prévia. O anexo continua no rascunho.", "localAgentMessage.pickerFailed": "Não foi possível ler o anexo selecionado. Tente novamente."};
      value3.pt = value12;
      const value13 = {"localAgentMessage.more": "Действия с сообщением", "localAgentMessage.copy": "Копировать", "localAgentMessage.selectText": "Выделить текст", "localAgentMessage.copyAll": "Копировать всё", "localAgentMessage.close": "Закрыть", "localAgentMessage.previewAttachment": "Просмотр {name}", "localAgentMessage.previewUnsupported": "Просмотр содержимого этого файла недоступен. Вложение остаётся в черновике.", "localAgentMessage.previewFailed": "Не удалось открыть просмотр. Вложение остаётся в черновике.", "localAgentMessage.pickerFailed": "Не удалось прочитать выбранное вложение. Повторите попытку."};
      value3.ru = value13;
      const value14 = {"localAgentMessage.more": "Mesaj işlemleri", "localAgentMessage.copy": "Kopyala", "localAgentMessage.selectText": "Metin seç", "localAgentMessage.copyAll": "Tümünü kopyala", "localAgentMessage.close": "Kapat", "localAgentMessage.previewAttachment": "{name} önizlemesi", "localAgentMessage.previewUnsupported": "Bu dosyanın içerik önizlemesi yok. Ek taslakta kalır.", "localAgentMessage.previewFailed": "Önizleme yüklenemedi. Ek taslakta kalır.", "localAgentMessage.pickerFailed": "Seçilen ek okunamadı. Yeniden deneyin."};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make581(void 0);
};
