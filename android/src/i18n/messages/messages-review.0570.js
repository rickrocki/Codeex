// Metro 570 · messages-review
module.exports = function(H) {
  // F571
  function make571(env) {
    return H.capture(function module570(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["review."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"review.away.spanMinutes": "你离开这 {count} 分钟", "review.away.spanHours": "你离开这 {count} 小时", "review.away.spanDays": "你离开这 {count} 天", "review.away.doneOnly": "{span}，跑完 {done} 条", "review.away.failedOnly": "{span}，{failed} 条失败", "review.away.doneAndFailed": "{span}，跑完 {done} 条、{failed} 条失败", "review.connection.disconnected": "已断开", "review.connection.disconnectedSince": "{ago} · 已断开"};
      value3["zh-Hans"] = value4;
      const value5 = {"review.away.spanMinutes": "你離開這 {count} 分鐘", "review.away.spanHours": "你離開這 {count} 小時", "review.away.spanDays": "你離開這 {count} 天", "review.away.doneOnly": "{span}，跑完 {done} 條", "review.away.failedOnly": "{span}，{failed} 條失敗", "review.away.doneAndFailed": "{span}，跑完 {done} 條、{failed} 條失敗", "review.connection.disconnected": "已斷線", "review.connection.disconnectedSince": "{ago} · 已斷線"};
      value3["zh-Hant"] = value5;
      const value6 = {"review.away.spanMinutes": "Away for {count} min", "review.away.spanHours": "Away for {count} h", "review.away.spanDays": "Away for {count} d", "review.away.doneOnly": "{span}, {done} finished", "review.away.failedOnly": "{span}, {failed} failed", "review.away.doneAndFailed": "{span}, {done} finished, {failed} failed", "review.connection.disconnected": "Disconnected", "review.connection.disconnectedSince": "{ago} · disconnected"};
      value3.en = value6;
      const value7 = {"review.away.spanMinutes": "離席していた {count} 分", "review.away.spanHours": "離席していた {count} 時間", "review.away.spanDays": "離席していた {count} 日", "review.away.doneOnly": "{span}で {done} 件完了", "review.away.failedOnly": "{span}で {failed} 件失敗", "review.away.doneAndFailed": "{span}で {done} 件完了、{failed} 件失敗", "review.connection.disconnected": "切断されました", "review.connection.disconnectedSince": "{ago} · 切断"};
      value3.ja = value7;
      const value8 = {"review.away.spanMinutes": "{count}분 자리를 비움", "review.away.spanHours": "{count}시간 자리를 비움", "review.away.spanDays": "{count}일 자리를 비움", "review.away.doneOnly": "{span}, {done}개 완료", "review.away.failedOnly": "{span}, {failed}개 실패", "review.away.doneAndFailed": "{span}, {done}개 완료, {failed}개 실패", "review.connection.disconnected": "연결 끊김", "review.connection.disconnectedSince": "{ago} · 연결 끊김"};
      value3.ko = value8;
      const value9 = {"review.away.spanMinutes": "{count} Min. weg", "review.away.spanHours": "{count} Std. weg", "review.away.spanDays": "{count} Tage weg", "review.away.doneOnly": "{span}, {done} fertig", "review.away.failedOnly": "{span}, {failed} fehlgeschlagen", "review.away.doneAndFailed": "{span}, {done} fertig, {failed} fehlgeschlagen", "review.connection.disconnected": "Getrennt", "review.connection.disconnectedSince": "{ago} · getrennt"};
      value3.de = value9;
      const value10 = {"review.away.spanMinutes": "Fuera {count} min", "review.away.spanHours": "Fuera {count} h", "review.away.spanDays": "Fuera {count} d", "review.away.doneOnly": "{span}, {done} terminadas", "review.away.failedOnly": "{span}, {failed} con error", "review.away.doneAndFailed": "{span}, {done} terminadas, {failed} con error", "review.connection.disconnected": "Sin conexión", "review.connection.disconnectedSince": "{ago} · sin conexión"};
      value3.es = value10;
      const value11 = {"review.away.spanMinutes": "Absent {count} min", "review.away.spanHours": "Absent {count} h", "review.away.spanDays": "Absent {count} j", "review.away.doneOnly": "{span}, {done} terminées", "review.away.failedOnly": "{span}, {failed} en échec", "review.away.doneAndFailed": "{span}, {done} terminées, {failed} en échec", "review.connection.disconnected": "Déconnecté", "review.connection.disconnectedSince": "{ago} · déconnecté"};
      value3.fr = value11;
      const value12 = {"review.away.spanMinutes": "Fora por {count} min", "review.away.spanHours": "Fora por {count} h", "review.away.spanDays": "Fora por {count} d", "review.away.doneOnly": "{span}, {done} concluídas", "review.away.failedOnly": "{span}, {failed} com falha", "review.away.doneAndFailed": "{span}, {done} concluídas, {failed} com falha", "review.connection.disconnected": "Desconectado", "review.connection.disconnectedSince": "{ago} · desconectado"};
      value3.pt = value12;
      const value13 = {"review.away.spanMinutes": "Вас не было {count} мин", "review.away.spanHours": "Вас не было {count} ч", "review.away.spanDays": "Вас не было {count} дн.", "review.away.doneOnly": "{span}, готово {done}", "review.away.failedOnly": "{span}, сбоев: {failed}", "review.away.doneAndFailed": "{span}, готово {done}, сбоев: {failed}", "review.connection.disconnected": "Отключено", "review.connection.disconnectedSince": "{ago} · отключено"};
      value3.ru = value13;
      const value14 = {"review.away.spanMinutes": "Siz yokken {count} dakika", "review.away.spanHours": "Siz yokken {count} saat", "review.away.spanDays": "Siz yokken {count} gün", "review.away.doneOnly": "{span}, {done} öğe tamamlandı", "review.away.failedOnly": "{span}, {failed} öğe başarısız", "review.away.doneAndFailed": "{span}, {done} öğe tamamlandı, {failed} öğe başarısız", "review.connection.disconnected": "Bağlantı kesildi", "review.connection.disconnectedSince": "{ago} · Bağlantı kesildi"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make571(void 0);
};
