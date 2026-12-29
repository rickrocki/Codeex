// Metro 563 · messages-pinseg
module.exports = function(H) {
  // F564
  function make564(env) {
    return H.capture(function module563(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["pinseg."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"pinseg.action": "钉住这一段", "pinseg.count": "已钉住 {count} 段", "pinseg.insert": "写进输入框", "pinseg.intro": "下面这几段原样保留，只改其余部分：", "pinseg.clear": "清空", "pinseg.remove": "撤掉第 {index} 段"};
      value3["zh-Hans"] = value4;
      const value5 = {"pinseg.action": "釘住這一段", "pinseg.count": "已釘住 {count} 段", "pinseg.insert": "寫進輸入框", "pinseg.intro": "下面這幾段原樣保留，只改其餘部分：", "pinseg.clear": "清空", "pinseg.remove": "撤掉第 {index} 段"};
      value3["zh-Hant"] = value5;
      const value6 = {"pinseg.action": "Pin this passage", "pinseg.count": "{count} passages pinned", "pinseg.insert": "Write to draft", "pinseg.intro": "Keep the following passages exactly as they are, change only the rest:", "pinseg.clear": "Clear", "pinseg.remove": "Remove passage {index}"};
      value3.en = value6;
      const value7 = {"pinseg.action": "この段落を固定", "pinseg.count": "{count} 段落を固定中", "pinseg.insert": "入力欄に入れる", "pinseg.intro": "次の段落はそのまま残し、それ以外だけを変更してください：", "pinseg.clear": "クリア", "pinseg.remove": "{index} 番目の段落を外す"};
      value3.ja = value7;
      const value8 = {"pinseg.action": "이 단락 고정", "pinseg.count": "{count}개 단락 고정됨", "pinseg.insert": "입력란에 넣기", "pinseg.intro": "다음 단락은 그대로 두고 나머지만 수정하세요:", "pinseg.clear": "지우기", "pinseg.remove": "{index}번째 단락 해제"};
      value3.ko = value8;
      const value9 = {"pinseg.action": "Diesen Absatz anheften", "pinseg.count": "{count} Absätze angeheftet", "pinseg.insert": "In den Entwurf schreiben", "pinseg.intro": "Die folgenden Absätze unverändert lassen, nur den Rest ändern:", "pinseg.clear": "Leeren", "pinseg.remove": "Absatz {index} lösen"};
      value3.de = value9;
      const value10 = {"pinseg.action": "Fijar este pasaje", "pinseg.count": "{count} pasajes fijados", "pinseg.insert": "Escribir en el borrador", "pinseg.intro": "Deja tal cual los siguientes pasajes y cambia solo el resto:", "pinseg.clear": "Vaciar", "pinseg.remove": "Quitar el pasaje {index}"};
      value3.es = value10;
      const value11 = {"pinseg.action": "Épingler ce passage", "pinseg.count": "{count} passages épinglés", "pinseg.insert": "Écrire dans le brouillon", "pinseg.intro": "Laisse les passages suivants tels quels et ne change que le reste :", "pinseg.clear": "Vider", "pinseg.remove": "Retirer le passage {index}"};
      value3.fr = value11;
      const value12 = {"pinseg.action": "Fixar este trecho", "pinseg.count": "{count} trechos fixados", "pinseg.insert": "Escrever no rascunho", "pinseg.intro": "Mantenha os trechos abaixo como estão e altere apenas o restante:", "pinseg.clear": "Limpar", "pinseg.remove": "Remover o trecho {index}"};
      value3.pt = value12;
      const value13 = {"pinseg.action": "Закрепить этот фрагмент", "pinseg.count": "Закреплено фрагментов: {count}", "pinseg.insert": "Записать в черновик", "pinseg.intro": "Оставь следующие фрагменты без изменений, измени только остальное:", "pinseg.clear": "Очистить", "pinseg.remove": "Убрать фрагмент {index}"};
      value3.ru = value13;
      const value14 = {"pinseg.action": "Bu bölümü sabitle", "pinseg.count": "{count} bölüm sabitlendi", "pinseg.insert": "Giriş alanına yaz", "pinseg.intro": "Aşağıdaki bölümler olduğu gibi kalacak, yalnızca geri kalanı değiştir:", "pinseg.clear": "Temizle", "pinseg.remove": "{index}. bölümü kaldır"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make564(void 0);
};
