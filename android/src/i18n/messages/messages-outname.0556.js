// Metro 556 · messages-outname
module.exports = function(H) {
  // F557
  function make557(env) {
    return H.capture(function module556(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["outname."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"outname.summary": "{count} 个文件 · 约 {size}", "outname.summaryPartial": "{count} 个文件 · 已知 {size}", "outname.summaryNoSize": "{count} 个文件", "outname.archiveFolder": "第 {turn} 轮", "outname.archiveFolderUnknown": "其它文件"};
      value3["zh-Hans"] = value4;
      const value5 = {"outname.summary": "{count} 個檔案 · 約 {size}", "outname.summaryPartial": "{count} 個檔案 · 已知 {size}", "outname.summaryNoSize": "{count} 個檔案", "outname.archiveFolder": "第 {turn} 輪", "outname.archiveFolderUnknown": "其他檔案"};
      value3["zh-Hant"] = value5;
      const value6 = {"outname.summary": "{count} files · about {size}", "outname.summaryPartial": "{count} files · {size} known", "outname.summaryNoSize": "{count} files", "outname.archiveFolder": "Turn {turn}", "outname.archiveFolderUnknown": "Other files"};
      value3.en = value6;
      const value7 = {"outname.summary": "{count} 件 · 約 {size}", "outname.summaryPartial": "{count} 件 · 判明 {size}", "outname.summaryNoSize": "{count} 件", "outname.archiveFolder": "第 {turn} ターン", "outname.archiveFolderUnknown": "その他のファイル"};
      value3.ja = value7;
      const value8 = {"outname.summary": "파일 {count}개 · 약 {size}", "outname.summaryPartial": "파일 {count}개 · 확인된 크기 {size}", "outname.summaryNoSize": "파일 {count}개", "outname.archiveFolder": "{turn}번째 턴", "outname.archiveFolderUnknown": "기타 파일"};
      value3.ko = value8;
      const value9 = {"outname.summary": "{count} Dateien · etwa {size}", "outname.summaryPartial": "{count} Dateien · {size} bekannt", "outname.summaryNoSize": "{count} Dateien", "outname.archiveFolder": "Runde {turn}", "outname.archiveFolderUnknown": "Weitere Dateien"};
      value3.de = value9;
      const value10 = {"outname.summary": "{count} archivos · unos {size}", "outname.summaryPartial": "{count} archivos · {size} conocidos", "outname.summaryNoSize": "{count} archivos", "outname.archiveFolder": "Turno {turn}", "outname.archiveFolderUnknown": "Otros archivos"};
      value3.es = value10;
      const value11 = {"outname.summary": "{count} fichiers · environ {size}", "outname.summaryPartial": "{count} fichiers · {size} connus", "outname.summaryNoSize": "{count} fichiers", "outname.archiveFolder": "Tour {turn}", "outname.archiveFolderUnknown": "Autres fichiers"};
      value3.fr = value11;
      const value12 = {"outname.summary": "{count} arquivos · cerca de {size}", "outname.summaryPartial": "{count} arquivos · {size} conhecidos", "outname.summaryNoSize": "{count} arquivos", "outname.archiveFolder": "Turno {turn}", "outname.archiveFolderUnknown": "Outros arquivos"};
      value3.pt = value12;
      const value13 = {"outname.summary": "Файлов: {count} · около {size}", "outname.summaryPartial": "Файлов: {count} · известно {size}", "outname.summaryNoSize": "Файлов: {count}", "outname.archiveFolder": "Раунд {turn}", "outname.archiveFolderUnknown": "Прочие файлы"};
      value3.ru = value13;
      const value14 = {"outname.summary": "{count} dosya · yaklaşık {size}", "outname.summaryPartial": "{count} dosya · bilinen {size}", "outname.summaryNoSize": "{count} dosya", "outname.archiveFolder": "{turn}. tur", "outname.archiveFolderUnknown": "Diğer dosyalar"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make557(void 0);
};
