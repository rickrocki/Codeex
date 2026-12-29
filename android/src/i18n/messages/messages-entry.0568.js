// Metro 568 · messages-entry
module.exports = function(H) {
  // F569
  function make569(env) {
    return H.capture(function module568(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["entry."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"entry.shortcut.recent": "最近一条", "entry.shortcut.inbox": "收件箱", "entry.accessory.running": "{title} 在跑", "entry.accessory.pending": "{title} 在等", "entry.accessory.both": "{running} 在跑 · {pending} 在等", "entry.accessory.counts": "{pending} 在等 · {running} 在跑", "entry.accessory.idle": "都闲了"};
      value3["zh-Hans"] = value4;
      const value5 = {"entry.shortcut.recent": "最近一則", "entry.shortcut.inbox": "收件匣", "entry.accessory.running": "{title} 在跑", "entry.accessory.pending": "{title} 在等", "entry.accessory.both": "{running} 在跑 · {pending} 在等", "entry.accessory.counts": "{pending} 在等 · {running} 在跑", "entry.accessory.idle": "都閒了"};
      value3["zh-Hant"] = value5;
      const value6 = {"entry.shortcut.recent": "Recent", "entry.shortcut.inbox": "Inbox", "entry.accessory.running": "{title} running", "entry.accessory.pending": "{title} waiting", "entry.accessory.both": "{running} running · {pending} waiting", "entry.accessory.counts": "{pending} waiting · {running} running", "entry.accessory.idle": "All quiet"};
      value3.en = value6;
      const value7 = {"entry.shortcut.recent": "最近の1件", "entry.shortcut.inbox": "受信トレイ", "entry.accessory.running": "{title} 実行中", "entry.accessory.pending": "{title} 対応待ち", "entry.accessory.both": "{running} 実行中 · {pending} 対応待ち", "entry.accessory.counts": "{pending} 対応待ち · {running} 実行中", "entry.accessory.idle": "すべて待機中"};
      value3.ja = value7;
      const value8 = {"entry.shortcut.recent": "최근 항목", "entry.shortcut.inbox": "받은편지함", "entry.accessory.running": "{title} 실행 중", "entry.accessory.pending": "{title} 대기 중", "entry.accessory.both": "{running} 실행 중 · {pending} 대기 중", "entry.accessory.counts": "{pending} 대기 중 · {running} 실행 중", "entry.accessory.idle": "모두 한가함"};
      value3.ko = value8;
      const value9 = {"entry.shortcut.recent": "Zuletzt", "entry.shortcut.inbox": "Posteingang", "entry.accessory.running": "{title} läuft", "entry.accessory.pending": "{title} wartet", "entry.accessory.both": "{running} laufen · {pending} warten", "entry.accessory.counts": "{pending} warten · {running} laufen", "entry.accessory.idle": "Alles ruhig"};
      value3.de = value9;
      const value10 = {"entry.shortcut.recent": "Reciente", "entry.shortcut.inbox": "Bandeja de entrada", "entry.accessory.running": "{title} en ejecución", "entry.accessory.pending": "{title} esperando", "entry.accessory.both": "{running} en ejecución · {pending} esperando", "entry.accessory.counts": "{pending} esperando · {running} en ejecución", "entry.accessory.idle": "Todo en calma"};
      value3.es = value10;
      const value11 = {"entry.shortcut.recent": "Récent", "entry.shortcut.inbox": "Boîte de réception", "entry.accessory.running": "{title} en cours", "entry.accessory.pending": "{title} en attente", "entry.accessory.both": "{running} en cours · {pending} en attente", "entry.accessory.counts": "{pending} en attente · {running} en cours", "entry.accessory.idle": "Tout est calme"};
      value3.fr = value11;
      const value12 = {"entry.shortcut.recent": "Recente", "entry.shortcut.inbox": "Caixa de entrada", "entry.accessory.running": "{title} em execução", "entry.accessory.pending": "{title} esperando", "entry.accessory.both": "{running} em execução · {pending} esperando", "entry.accessory.counts": "{pending} esperando · {running} em execução", "entry.accessory.idle": "Tudo tranquilo"};
      value3.pt = value12;
      const value13 = {"entry.shortcut.recent": "Недавнее", "entry.shortcut.inbox": "Входящие", "entry.accessory.running": "{title} выполняется", "entry.accessory.pending": "{title} ждёт", "entry.accessory.both": "{running} выполняются · {pending} ждут", "entry.accessory.counts": "{pending} ждут · {running} выполняются", "entry.accessory.idle": "Всё тихо"};
      value3.ru = value13;
      const value14 = {"entry.shortcut.recent": "En son", "entry.shortcut.inbox": "Gelen kutusu", "entry.accessory.running": "{title} çalışıyor", "entry.accessory.pending": "{title} bekliyor", "entry.accessory.both": "{running} çalışıyor · {pending} bekliyor", "entry.accessory.counts": "{pending} bekliyor · {running} çalışıyor", "entry.accessory.idle": "Hepsi boşta"};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make569(void 0);
};
