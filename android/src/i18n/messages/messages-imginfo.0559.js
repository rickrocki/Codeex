// Metro 559 · messages-imginfo
module.exports = function(H) {
  // F560
  function make560(env) {
    return H.capture(function module559(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["imginfo."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"imginfo.genModel": "模型 {model}", "imginfo.genPrompt": "提示词「{prompt}」", "imginfo.genRatio": "比例 {ratio}", "imginfo.hostPath": "电脑上：{path}", "imginfo.deviceFrom": "来自 {device}", "imginfo.day.today": "今天 {clock}", "imginfo.day.yesterday": "昨天 {clock}", "imginfo.day.sameYear": "{month}月{day}日 {clock}", "imginfo.day.otherYear": "{year}年{month}月{day}日", "imginfo.copyA11y": "复制这张图的来历与信息", "imginfo.copied": "图片信息已复制", "imginfo.saveTemplate": "存成常用语", "imginfo.templateSaved": "已存成常用语"};
      value3["zh-Hans"] = value4;
      const value5 = {"imginfo.genModel": "模型 {model}", "imginfo.genPrompt": "提示詞「{prompt}」", "imginfo.genRatio": "比例 {ratio}", "imginfo.hostPath": "電腦上：{path}", "imginfo.deviceFrom": "來自 {device}", "imginfo.day.today": "今天 {clock}", "imginfo.day.yesterday": "昨天 {clock}", "imginfo.day.sameYear": "{month}月{day}日 {clock}", "imginfo.day.otherYear": "{year}年{month}月{day}日", "imginfo.copyA11y": "複製這張圖的來歷與資訊", "imginfo.copied": "圖片資訊已複製", "imginfo.saveTemplate": "存成常用語", "imginfo.templateSaved": "已存成常用語"};
      value3["zh-Hant"] = value5;
      const value6 = {"imginfo.genModel": "Model {model}", "imginfo.genPrompt": "Prompt “{prompt}”", "imginfo.genRatio": "Ratio {ratio}", "imginfo.hostPath": "On the computer: {path}", "imginfo.deviceFrom": "From {device}", "imginfo.day.today": "Today {clock}", "imginfo.day.yesterday": "Yesterday {clock}", "imginfo.day.sameYear": "{month}/{day} {clock}", "imginfo.day.otherYear": "{month}/{day}/{year}", "imginfo.copyA11y": "Copy how this image was made and its details", "imginfo.copied": "Image details copied", "imginfo.saveTemplate": "Save as snippet", "imginfo.templateSaved": "Saved as snippet"};
      value3.en = value6;
      const value7 = {"imginfo.genModel": "モデル {model}", "imginfo.genPrompt": "プロンプト「{prompt}」", "imginfo.genRatio": "比率 {ratio}", "imginfo.hostPath": "パソコン上：{path}", "imginfo.deviceFrom": "{device} から", "imginfo.day.today": "今日 {clock}", "imginfo.day.yesterday": "昨日 {clock}", "imginfo.day.sameYear": "{month}月{day}日 {clock}", "imginfo.day.otherYear": "{year}年{month}月{day}日", "imginfo.copyA11y": "この画像の生成元と情報をコピー", "imginfo.copied": "画像の情報をコピーしました", "imginfo.saveTemplate": "定型文として保存", "imginfo.templateSaved": "定型文に保存しました"};
      value3.ja = value7;
      const value8 = {"imginfo.genModel": "모델 {model}", "imginfo.genPrompt": "프롬프트 “{prompt}”", "imginfo.genRatio": "비율 {ratio}", "imginfo.hostPath": "컴퓨터에서: {path}", "imginfo.deviceFrom": "{device}에서", "imginfo.day.today": "오늘 {clock}", "imginfo.day.yesterday": "어제 {clock}", "imginfo.day.sameYear": "{month}월 {day}일 {clock}", "imginfo.day.otherYear": "{year}년 {month}월 {day}일", "imginfo.copyA11y": "이 이미지의 생성 정보 복사", "imginfo.copied": "이미지 정보를 복사했습니다", "imginfo.saveTemplate": "상용구로 저장", "imginfo.templateSaved": "상용구로 저장했어요"};
      value3.ko = value8;
      const value9 = {"imginfo.genModel": "Modell {model}", "imginfo.genPrompt": "Prompt „{prompt}“", "imginfo.genRatio": "Seitenverhältnis {ratio}", "imginfo.hostPath": "Auf dem Rechner: {path}", "imginfo.deviceFrom": "Von {device}", "imginfo.day.today": "Heute {clock}", "imginfo.day.yesterday": "Gestern {clock}", "imginfo.day.sameYear": "{day}.{month}. {clock}", "imginfo.day.otherYear": "{day}.{month}.{year}", "imginfo.copyA11y": "Herkunft und Details dieses Bildes kopieren", "imginfo.copied": "Bilddetails kopiert", "imginfo.saveTemplate": "Als Baustein speichern", "imginfo.templateSaved": "Als Baustein gespeichert"};
      value3.de = value9;
      const value10 = {"imginfo.genModel": "Modelo {model}", "imginfo.genPrompt": "Prompt «{prompt}»", "imginfo.genRatio": "Proporción {ratio}", "imginfo.hostPath": "En el ordenador: {path}", "imginfo.deviceFrom": "Desde {device}", "imginfo.day.today": "Hoy {clock}", "imginfo.day.yesterday": "Ayer {clock}", "imginfo.day.sameYear": "{day}/{month} {clock}", "imginfo.day.otherYear": "{day}/{month}/{year}", "imginfo.copyA11y": "Copiar el origen y los datos de esta imagen", "imginfo.copied": "Datos de la imagen copiados", "imginfo.saveTemplate": "Guardar como frase", "imginfo.templateSaved": "Guardado como frase"};
      value3.es = value10;
      const value11 = {"imginfo.genModel": "Modèle {model}", "imginfo.genPrompt": "Prompt « {prompt} »", "imginfo.genRatio": "Rapport {ratio}", "imginfo.hostPath": "Sur l’ordinateur : {path}", "imginfo.deviceFrom": "Depuis {device}", "imginfo.day.today": "Aujourd’hui {clock}", "imginfo.day.yesterday": "Hier {clock}", "imginfo.day.sameYear": "{day}/{month} {clock}", "imginfo.day.otherYear": "{day}/{month}/{year}", "imginfo.copyA11y": "Copier l’origine et les informations de cette image", "imginfo.copied": "Informations de l’image copiées", "imginfo.saveTemplate": "Enregistrer comme phrase", "imginfo.templateSaved": "Phrase enregistrée"};
      value3.fr = value11;
      const value12 = {"imginfo.genModel": "Modelo {model}", "imginfo.genPrompt": "Prompt «{prompt}»", "imginfo.genRatio": "Proporção {ratio}", "imginfo.hostPath": "No computador: {path}", "imginfo.deviceFrom": "De {device}", "imginfo.day.today": "Hoje {clock}", "imginfo.day.yesterday": "Ontem {clock}", "imginfo.day.sameYear": "{day}/{month} {clock}", "imginfo.day.otherYear": "{day}/{month}/{year}", "imginfo.copyA11y": "Copiar a origem e as informações desta imagem", "imginfo.copied": "Informações da imagem copiadas", "imginfo.saveTemplate": "Salvar como frase", "imginfo.templateSaved": "Frase salva"};
      value3.pt = value12;
      const value13 = {"imginfo.genModel": "Модель {model}", "imginfo.genPrompt": "Промпт «{prompt}»", "imginfo.genRatio": "Соотношение {ratio}", "imginfo.hostPath": "На компьютере: {path}", "imginfo.deviceFrom": "С {device}", "imginfo.day.today": "Сегодня {clock}", "imginfo.day.yesterday": "Вчера {clock}", "imginfo.day.sameYear": "{day}.{month} {clock}", "imginfo.day.otherYear": "{day}.{month}.{year}", "imginfo.copyA11y": "Скопировать происхождение и сведения об изображении", "imginfo.copied": "Сведения об изображении скопированы", "imginfo.saveTemplate": "Сохранить как заготовку", "imginfo.templateSaved": "Заготовка сохранена"};
      value3.ru = value13;
      const value14 = {"imginfo.genModel": "Model: {model}", "imginfo.genPrompt": "İstem: «{prompt}»", "imginfo.genRatio": "Oran: {ratio}", "imginfo.hostPath": "Bilgisayarda: {path}", "imginfo.deviceFrom": "{device} cihazından", "imginfo.day.today": "Bugün {clock}", "imginfo.day.yesterday": "Dün {clock}", "imginfo.day.sameYear": "{day}.{month} {clock}", "imginfo.day.otherYear": "{day}.{month}.{year}", "imginfo.copyA11y": "Bu görselin kaynağını ve bilgilerini kopyala", "imginfo.copied": "Görsel bilgileri kopyalandı", "imginfo.saveTemplate": "Sık kullanılanlara kaydet", "imginfo.templateSaved": "Sık kullanılanlara kaydedildi"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make560(void 0);
};
