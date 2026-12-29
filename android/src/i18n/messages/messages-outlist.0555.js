// Metro 555 · messages-outlist
module.exports = function(H) {
  // F556
  function make556(env) {
    return H.capture(function module555(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["outlist."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"outlist.hiddenNote": "只显示最近 {shown} 项，还有 {hidden} 项", "outlist.localSaved": "本机已经有这一份了", "outlist.newerVersions": "后面还有 {n} 版", "outlist.imageFallback": "图片", "outlist.pageFallback": "网页"};
      value3["zh-Hans"] = value4;
      const value5 = {"outlist.hiddenNote": "只顯示最近 {shown} 項，還有 {hidden} 項", "outlist.localSaved": "本機已經有這一份了", "outlist.newerVersions": "後面還有 {n} 版", "outlist.imageFallback": "圖片", "outlist.pageFallback": "網頁"};
      value3["zh-Hant"] = value5;
      const value6 = {"outlist.hiddenNote": "Showing the latest {shown} items, {hidden} more", "outlist.localSaved": "Already on this device", "outlist.newerVersions": "{n} newer versions", "outlist.imageFallback": "Image", "outlist.pageFallback": "Web page"};
      value3.en = value6;
      const value7 = {"outlist.hiddenNote": "最新の {shown} 件を表示中、あと {hidden} 件", "outlist.localSaved": "この端末にすでにあります", "outlist.newerVersions": "この後に {n} 版あります", "outlist.imageFallback": "画像", "outlist.pageFallback": "ウェブページ"};
      value3.ja = value7;
      const value8 = {"outlist.hiddenNote": "최근 {shown}개만 표시, {hidden}개 더 있음", "outlist.localSaved": "이 기기에 이미 있습니다", "outlist.newerVersions": "이후 버전 {n}개", "outlist.imageFallback": "이미지", "outlist.pageFallback": "웹 페이지"};
      value3.ko = value8;
      const value9 = {"outlist.hiddenNote": "Die letzten {shown} Einträge werden angezeigt, {hidden} weitere", "outlist.localSaved": "Bereits auf diesem Gerät", "outlist.newerVersions": "Danach noch {n} Versionen", "outlist.imageFallback": "Bild", "outlist.pageFallback": "Webseite"};
      value3.de = value9;
      const value10 = {"outlist.hiddenNote": "Se muestran los últimos {shown} elementos, {hidden} más", "outlist.localSaved": "Ya está en este dispositivo", "outlist.newerVersions": "Hay {n} versiones más después", "outlist.imageFallback": "Imagen", "outlist.pageFallback": "Página web"};
      value3.es = value10;
      const value11 = {"outlist.hiddenNote": "Les {shown} derniers éléments sont affichés, {hidden} de plus", "outlist.localSaved": "Déjà sur cet appareil", "outlist.newerVersions": "{n} versions plus récentes", "outlist.imageFallback": "Image", "outlist.pageFallback": "Page web"};
      value3.fr = value11;
      const value12 = {"outlist.hiddenNote": "Mostrando os últimos {shown} itens, mais {hidden}", "outlist.localSaved": "Já está neste aparelho", "outlist.newerVersions": "Há mais {n} versões depois", "outlist.imageFallback": "Imagem", "outlist.pageFallback": "Página web"};
      value3.pt = value12;
      const value13 = {"outlist.hiddenNote": "Показано: {shown}, скрыто: {hidden}", "outlist.localSaved": "Уже есть на этом устройстве", "outlist.newerVersions": "Дальше ещё {n} версий", "outlist.imageFallback": "Изображение", "outlist.pageFallback": "Веб-страница"};
      value3.ru = value13;
      const value14 = {"outlist.hiddenNote": "Yalnızca son {shown} öğe gösteriliyor, {hidden} öğe daha var", "outlist.localSaved": "Bu zaten bu cihazda var", "outlist.newerVersions": "Sonrasında {n} sürüm daha var", "outlist.imageFallback": "Görsel", "outlist.pageFallback": "Web sayfası"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make556(void 0);
};
