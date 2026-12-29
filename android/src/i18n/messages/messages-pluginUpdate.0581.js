// Metro 581 · messages-pluginUpdate
module.exports = function(H) {
  // F582
  function make582(env) {
    return H.capture(function module581(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["pluginUpdate."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"pluginUpdate.notesTitle": "更新内容", "pluginUpdate.notesEmpty": "这一版没有提供更新说明", "pluginUpdate.badge.security": "安全修复", "pluginUpdate.badge.feature": "功能更新", "pluginUpdate.badge.fix": "问题修复"};
      value3["zh-Hans"] = value4;
      const value5 = {"pluginUpdate.notesTitle": "更新內容", "pluginUpdate.notesEmpty": "這一版沒有提供更新說明", "pluginUpdate.badge.security": "安全修復", "pluginUpdate.badge.feature": "功能更新", "pluginUpdate.badge.fix": "問題修復"};
      value3["zh-Hant"] = value5;
      const value6 = {"pluginUpdate.notesTitle": "What's new", "pluginUpdate.notesEmpty": "No release notes for this version", "pluginUpdate.badge.security": "Security fix", "pluginUpdate.badge.feature": "New features", "pluginUpdate.badge.fix": "Bug fixes"};
      value3.en = value6;
      const value7 = {"pluginUpdate.notesTitle": "更新内容", "pluginUpdate.notesEmpty": "このバージョンの更新内容はありません", "pluginUpdate.badge.security": "セキュリティ修正", "pluginUpdate.badge.feature": "機能追加", "pluginUpdate.badge.fix": "不具合修正"};
      value3.ja = value7;
      const value8 = {"pluginUpdate.notesTitle": "업데이트 내용", "pluginUpdate.notesEmpty": "이 버전에는 업데이트 설명이 없습니다", "pluginUpdate.badge.security": "보안 수정", "pluginUpdate.badge.feature": "기능 추가", "pluginUpdate.badge.fix": "버그 수정"};
      value3.ko = value8;
      const value9 = {"pluginUpdate.notesTitle": "Neuerungen", "pluginUpdate.notesEmpty": "Für diese Version gibt es keine Versionshinweise", "pluginUpdate.badge.security": "Sicherheitsfix", "pluginUpdate.badge.feature": "Neue Funktionen", "pluginUpdate.badge.fix": "Fehlerbehebungen"};
      value3.de = value9;
      const value10 = {"pluginUpdate.notesTitle": "Novedades", "pluginUpdate.notesEmpty": "Esta versión no incluye notas de la versión", "pluginUpdate.badge.security": "Corrección de seguridad", "pluginUpdate.badge.feature": "Novedades", "pluginUpdate.badge.fix": "Corrección de errores"};
      value3.es = value10;
      const value11 = {"pluginUpdate.notesTitle": "Nouveautés", "pluginUpdate.notesEmpty": "Aucune note de version pour cette version", "pluginUpdate.badge.security": "Correctif de sécurité", "pluginUpdate.badge.feature": "Nouvelles fonctions", "pluginUpdate.badge.fix": "Corrections de bugs"};
      value3.fr = value11;
      const value12 = {"pluginUpdate.notesTitle": "Novidades", "pluginUpdate.notesEmpty": "Esta versão não traz notas de versão", "pluginUpdate.badge.security": "Correção de segurança", "pluginUpdate.badge.feature": "Novos recursos", "pluginUpdate.badge.fix": "Correções de bugs"};
      value3.pt = value12;
      const value13 = {"pluginUpdate.notesTitle": "Что нового", "pluginUpdate.notesEmpty": "Для этой версии нет описания обновления", "pluginUpdate.badge.security": "Патч безопасности", "pluginUpdate.badge.feature": "Новые функции", "pluginUpdate.badge.fix": "Исправления ошибок"};
      value3.ru = value13;
      const value14 = {"pluginUpdate.notesTitle": "Yenilikler", "pluginUpdate.notesEmpty": "Bu sürüm için güncelleme notu yok", "pluginUpdate.badge.security": "Güvenlik düzeltmesi", "pluginUpdate.badge.feature": "Yeni özellikler", "pluginUpdate.badge.fix": "Hata düzeltmeleri"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make582(void 0);
};
