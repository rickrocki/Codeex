// Metro 582 · messages-pluginUpdates
module.exports = function(H) {
  // F583
  function make583(env) {
    return H.capture(function module582(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = ["pluginUpdates."];
      r2.PREFIXES = r1;
      r1 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      r3 = {"pluginUpdates.title": "插件更新", "pluginUpdates.summary": "{updatable} 台可更新 · 共 {total} 台", "pluginUpdates.later": "以后再说", "pluginUpdates.updateAll": "全部更新（{count} 台）", "pluginUpdates.updateAllTitle": "全部更新插件？", "pluginUpdates.updateAllBody": "将把这 {count} 台电脑上的插件一起更新到最新版本。各台更新互不影响，过程中请稍候。", "pluginUpdates.upToDate": "已是最新", "pluginUpdates.autoUpdate": "自动更新", "pluginUpdates.manageAll": "管理所有设备的插件更新", "pluginUpdates.close": "关闭", "pluginUpdates.entryTitle": "插件管理", "pluginUpdates.entrySummary": "查看并管理各设备的插件版本与更新"};
      r1["zh-Hans"] = r3;
      r3 = {"pluginUpdates.title": "外掛更新", "pluginUpdates.summary": "{updatable} 台可更新 · 共 {total} 台", "pluginUpdates.later": "以後再說", "pluginUpdates.updateAll": "全部更新（{count} 台）", "pluginUpdates.updateAllTitle": "全部更新外掛？", "pluginUpdates.updateAllBody": "將把這 {count} 台電腦上的外掛一起更新到最新版本。各台更新互不影響，過程中請稍候。", "pluginUpdates.upToDate": "已是最新", "pluginUpdates.autoUpdate": "自動更新", "pluginUpdates.manageAll": "管理所有裝置的外掛更新", "pluginUpdates.close": "關閉", "pluginUpdates.entryTitle": "外掛管理", "pluginUpdates.entrySummary": "檢視並管理各裝置的外掛版本與更新"};
      r1["zh-Hant"] = r3;
      r3 = {"pluginUpdates.title": "Plugin updates", "pluginUpdates.summary": "{updatable} of {total} devices can update", "pluginUpdates.later": "Later", "pluginUpdates.updateAll": "Update all ({count})", "pluginUpdates.updateAllTitle": "Update all plugins?", "pluginUpdates.updateAllBody": "This updates the plugins on all {count} computers to the latest version. Each updates independently — please wait a moment.", "pluginUpdates.upToDate": "Up to date", "pluginUpdates.autoUpdate": "Auto-update", "pluginUpdates.manageAll": "Manage plugin updates for all devices", "pluginUpdates.close": "Close", "pluginUpdates.entryTitle": "Plugin management", "pluginUpdates.entrySummary": "View and manage plugin versions and updates for each device"};
      r1.en = r3;
      r3 = {"pluginUpdates.title": "外掛の更新", "pluginUpdates.summary": "「{updatable}/{total}」台が更新可能", "pluginUpdates.later": "後で", "pluginUpdates.updateAll": "すべて更新（{count} 台）", "pluginUpdates.updateAllTitle": "すべての外掛を更新しますか？", "pluginUpdates.updateAllBody": "{count} 台のコンピューターの外掛を最新バージョンにまとめて更新します。各台は独立して更新されるので、しばらくお待ちください。", "pluginUpdates.upToDate": "最新です", "pluginUpdates.autoUpdate": "自動更新", "pluginUpdates.manageAll": "すべてのデバイスの外掛更新を管理", "pluginUpdates.close": "閉じる", "pluginUpdates.entryTitle": "外掛の管理", "pluginUpdates.entrySummary": "各デバイスの外掛バージョンと更新を表示・管理"};
      r1.ja = r3;
      r3 = {"pluginUpdates.title": "플러그인 업데이트", "pluginUpdates.summary": "{total}대 중 {updatable}대 업데이트 가능", "pluginUpdates.later": "나중에", "pluginUpdates.updateAll": "모두 업데이트 ({count}대)", "pluginUpdates.updateAllTitle": "모든 플러그인을 업데이트할까요?", "pluginUpdates.updateAllBody": "{count}대 컴퓨터의 플러그인을 최신 버전으로 함께 업데이트합니다. 각 기기는 독립적으로 업데이트되니 잠시 기다려 주세요.", "pluginUpdates.upToDate": "최신 상태", "pluginUpdates.autoUpdate": "자동 업데이트", "pluginUpdates.manageAll": "모든 기기의 플러그인 업데이트 관리", "pluginUpdates.close": "닫기", "pluginUpdates.entryTitle": "플러그인 관리", "pluginUpdates.entrySummary": "기기별 플러그인 버전과 업데이트 보기 및 관리"};
      r1.ko = r3;
      r3 = {"pluginUpdates.title": "Plugin-Updates", "pluginUpdates.summary": "{updatable} von {total} Geräten aktualisierbar", "pluginUpdates.later": "Später", "pluginUpdates.updateAll": "Alle aktualisieren ({count})", "pluginUpdates.updateAllTitle": "Alle Plugins aktualisieren?", "pluginUpdates.updateAllBody": "Die Plugins auf allen {count} Computern werden auf die neueste Version aktualisiert. Jeder aktualisiert sich unabhängig — bitte einen Moment warten.", "pluginUpdates.upToDate": "Aktuell", "pluginUpdates.autoUpdate": "Automatisches Update", "pluginUpdates.manageAll": "Plugin-Updates aller Geräte verwalten", "pluginUpdates.close": "Schließen", "pluginUpdates.entryTitle": "Plugin-Verwaltung", "pluginUpdates.entrySummary": "Plugin-Versionen und -Updates je Gerät ansehen und verwalten"};
      r1.de = r3;
      r3 = {"pluginUpdates.title": "Actualizaciones de plugins", "pluginUpdates.summary": "{updatable} de {total} dispositivos actualizables", "pluginUpdates.later": "Más tarde", "pluginUpdates.updateAll": "Actualizar todo ({count})", "pluginUpdates.updateAllTitle": "¿Actualizar todos los plugins?", "pluginUpdates.updateAllBody": "Esto actualiza los plugins de los {count} ordenadores a la última versión. Cada uno se actualiza por separado; espera un momento.", "pluginUpdates.upToDate": "Al día", "pluginUpdates.autoUpdate": "Actualización automática", "pluginUpdates.manageAll": "Gestionar las actualizaciones de todos los dispositivos", "pluginUpdates.close": "Cerrar", "pluginUpdates.entryTitle": "Gestión de plugins", "pluginUpdates.entrySummary": "Ver y gestionar versiones y actualizaciones de plugins por dispositivo"};
      r1.es = r3;
      r3 = {"pluginUpdates.title": "Mises à jour des plugins", "pluginUpdates.summary": "{updatable} sur {total} appareils à mettre à jour", "pluginUpdates.later": "Plus tard", "pluginUpdates.updateAll": "Tout mettre à jour ({count})", "pluginUpdates.updateAllTitle": "Mettre à jour tous les plugins ?", "pluginUpdates.updateAllBody": "Ceci met à jour les plugins des {count} ordinateurs vers la dernière version. Chacun se met à jour indépendamment — veuillez patienter.", "pluginUpdates.upToDate": "À jour", "pluginUpdates.autoUpdate": "Mise à jour auto", "pluginUpdates.manageAll": "Gérer les mises à jour de tous les appareils", "pluginUpdates.close": "Fermer", "pluginUpdates.entryTitle": "Gestion des plugins", "pluginUpdates.entrySummary": "Voir et gérer les versions et mises à jour des plugins par appareil"};
      r1.fr = r3;
      r3 = {"pluginUpdates.title": "Atualizações de plugins", "pluginUpdates.summary": "{updatable} de {total} dispositivos atualizáveis", "pluginUpdates.later": "Depois", "pluginUpdates.updateAll": "Atualizar todos ({count})", "pluginUpdates.updateAllTitle": "Atualizar todos os plugins?", "pluginUpdates.updateAllBody": "Isso atualiza os plugins dos {count} computadores para a versão mais recente. Cada um é atualizado separadamente — aguarde um momento.", "pluginUpdates.upToDate": "Atualizado", "pluginUpdates.autoUpdate": "Atualização automática", "pluginUpdates.manageAll": "Gerenciar atualizações de plugins de todos os dispositivos", "pluginUpdates.close": "Fechar", "pluginUpdates.entryTitle": "Gerenciamento de plugins", "pluginUpdates.entrySummary": "Ver e gerenciar versões e atualizações de plugins por dispositivo"};
      r1.pt = r3;
      r3 = {"pluginUpdates.title": "Обновления плагинов", "pluginUpdates.summary": "Доступно обновление для {updatable} из {total} устройств", "pluginUpdates.later": "Позже", "pluginUpdates.updateAll": "Обновить все ({count})", "pluginUpdates.updateAllTitle": "Обновить все плагины?", "pluginUpdates.updateAllBody": "Это обновит плагины на всех {count} компьютерах до последней версии. Каждый обновляется независимо — подождите немного.", "pluginUpdates.upToDate": "Актуально", "pluginUpdates.autoUpdate": "Автообновление", "pluginUpdates.manageAll": "Управление обновлениями плагинов на всех устройствах", "pluginUpdates.close": "Закрыть", "pluginUpdates.entryTitle": "Управление плагинами", "pluginUpdates.entrySummary": "Просмотр и управление версиями и обновлениями плагинов на устройствах"};
      r1.ru = r3;
      r3 = {"pluginUpdates.title": "Eklenti güncellemeleri", "pluginUpdates.summary": "{total} cihazdan {updatable} tanesi güncellenebilir", "pluginUpdates.later": "Daha sonra", "pluginUpdates.updateAll": "Tümünü güncelle ({count})", "pluginUpdates.updateAllTitle": "Tüm eklentiler güncellensin mi?", "pluginUpdates.updateAllBody": "Bu, {count} bilgisayardaki eklentileri en son sürüme günceller. Her biri bağımsız güncellenir — lütfen bekleyin.", "pluginUpdates.upToDate": "Güncel", "pluginUpdates.autoUpdate": "Otomatik güncelleme", "pluginUpdates.manageAll": "Tüm cihazların eklenti güncellemelerini yönet", "pluginUpdates.close": "Kapat", "pluginUpdates.entryTitle": "Eklenti yönetimi", "pluginUpdates.entrySummary": "Cihaz başına eklenti sürümlerini ve güncellemelerini görüntüle ve yönet"};
      r1.tr = r3;
      r2.MESSAGES = r1;
      return r0;
    }, env);
  }

  return make583(void 0);
};
