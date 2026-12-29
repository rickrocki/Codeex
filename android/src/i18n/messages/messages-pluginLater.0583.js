// Metro 583 · messages-pluginLater
module.exports = function(H) {
  // F584
  function make584(env) {
    return H.capture(function module583(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["pluginLater."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"pluginLater.title": "过一会儿再更新", "pluginLater.h1": "1 小时后", "pluginLater.h24": "24 小时后", "pluginLater.d3": "3 天后", "pluginLater.cancel": "取消"};
      value3["zh-Hans"] = value4;
      const value5 = {"pluginLater.title": "過一會兒再更新", "pluginLater.h1": "1 小時後", "pluginLater.h24": "24 小時後", "pluginLater.d3": "3 天後", "pluginLater.cancel": "取消"};
      value3["zh-Hant"] = value5;
      const value6 = {"pluginLater.title": "Update later", "pluginLater.h1": "In 1 hour", "pluginLater.h24": "In 24 hours", "pluginLater.d3": "In 3 days", "pluginLater.cancel": "Cancel"};
      value3.en = value6;
      const value7 = {"pluginLater.title": "後で更新", "pluginLater.h1": "1 時間後", "pluginLater.h24": "24 時間後", "pluginLater.d3": "3 日後", "pluginLater.cancel": "キャンセル"};
      value3.ja = value7;
      const value8 = {"pluginLater.title": "나중에 업데이트", "pluginLater.h1": "1시간 후", "pluginLater.h24": "24시간 후", "pluginLater.d3": "3일 후", "pluginLater.cancel": "취소"};
      value3.ko = value8;
      const value9 = {"pluginLater.title": "Später aktualisieren", "pluginLater.h1": "In 1 Stunde", "pluginLater.h24": "In 24 Stunden", "pluginLater.d3": "In 3 Tagen", "pluginLater.cancel": "Abbrechen"};
      value3.de = value9;
      const value10 = {"pluginLater.title": "Actualizar más tarde", "pluginLater.h1": "En 1 hora", "pluginLater.h24": "En 24 horas", "pluginLater.d3": "En 3 días", "pluginLater.cancel": "Cancelar"};
      value3.es = value10;
      const value11 = {"pluginLater.title": "Mettre à jour plus tard", "pluginLater.h1": "Dans 1 heure", "pluginLater.h24": "Dans 24 heures", "pluginLater.d3": "Dans 3 jours", "pluginLater.cancel": "Annuler"};
      value3.fr = value11;
      const value12 = {"pluginLater.title": "Atualizar depois", "pluginLater.h1": "Em 1 hora", "pluginLater.h24": "Em 24 horas", "pluginLater.d3": "Em 3 dias", "pluginLater.cancel": "Cancelar"};
      value3.pt = value12;
      const value13 = {"pluginLater.title": "Обновить позже", "pluginLater.h1": "Через 1 час", "pluginLater.h24": "Через 24 часа", "pluginLater.d3": "Через 3 дня", "pluginLater.cancel": "Отмена"};
      value3.ru = value13;
      const value14 = {"pluginLater.title": "Daha sonra güncelle", "pluginLater.h1": "1 saat sonra", "pluginLater.h24": "24 saat sonra", "pluginLater.d3": "3 gün sonra", "pluginLater.cancel": "İptal"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make584(void 0);
};
