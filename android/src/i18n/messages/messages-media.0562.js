// Metro 562 · messages-media
module.exports = function(H) {
  // F563
  function make563(env) {
    return H.capture(function module562(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["media."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"media.action.captions": "逐句字幕", "media.captions.empty": "这一份旁边没有字幕", "media.captions.playFrom": "从 {time} 开始播"};
      value3["zh-Hans"] = value4;
      const value5 = {"media.action.captions": "逐句字幕", "media.captions.empty": "這一份旁邊沒有字幕", "media.captions.playFrom": "從 {time} 開始播"};
      value3["zh-Hant"] = value5;
      const value6 = {"media.action.captions": "Line-by-line captions", "media.captions.empty": "No captions next to this file", "media.captions.playFrom": "Play from {time}"};
      value3.en = value6;
      const value7 = {"media.action.captions": "一文ずつの字幕", "media.captions.empty": "このファイルの隣に字幕はありません", "media.captions.playFrom": "{time} から再生"};
      value3.ja = value7;
      const value8 = {"media.action.captions": "문장별 자막", "media.captions.empty": "이 파일 옆에 자막이 없습니다", "media.captions.playFrom": "{time}부터 재생"};
      value3.ko = value8;
      const value9 = {"media.action.captions": "Untertitel Zeile für Zeile", "media.captions.empty": "Neben dieser Datei liegen keine Untertitel", "media.captions.playFrom": "Ab {time} abspielen"};
      value3.de = value9;
      const value10 = {"media.action.captions": "Subtítulos línea por línea", "media.captions.empty": "Este archivo no tiene subtítulos al lado", "media.captions.playFrom": "Reproducir desde {time}"};
      value3.es = value10;
      const value11 = {"media.action.captions": "Sous-titres ligne par ligne", "media.captions.empty": "Aucun sous-titre à côté de ce fichier", "media.captions.playFrom": "Lire à partir de {time}"};
      value3.fr = value11;
      const value12 = {"media.action.captions": "Legendas linha por linha", "media.captions.empty": "Este arquivo não tem legendas ao lado", "media.captions.playFrom": "Reproduzir a partir de {time}"};
      value3.pt = value12;
      const value13 = {"media.action.captions": "Субтитры по строкам", "media.captions.empty": "Рядом с этим файлом нет субтитров", "media.captions.playFrom": "Воспроизвести с {time}"};
      value3.ru = value13;
      const value14 = {"media.action.captions": "Cümle cümle altyazı", "media.captions.empty": "Bunun yanında altyazı yok", "media.captions.playFrom": "{time} itibarıyla oynat"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make563(void 0);
};
