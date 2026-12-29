// Metro 534 · messages-extensionConsent
module.exports = function(H) {
  // F535
  function make535(env) {
    return H.capture(function module534(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = ["extensionConsent."];
      r2.PREFIXES = r1;
      r1 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      r3 = {"extensionConsent.installTitle": "安装「{name}」？", "extensionConsent.installBody": "来源：{source}\n用途：{purpose}\n第三方扩展，代码不经过我们审查。它只能用这台电脑已经开放的服务。", "extensionConsent.notProvided": "作者未提供，请先核实", "extensionConsent.source": "来源：{source}", "extensionConsent.purpose": "用途：{purpose}", "extensionConsent.publicPage": "公开扩展详情"};
      r1["zh-Hans"] = r3;
      r3 = {"extensionConsent.installTitle": "安裝「{name}」？", "extensionConsent.installBody": "來源：{source}\n用途：{purpose}\n第三方擴充，程式碼不經過我們審查。它只能用這台電腦已經開放的服務。", "extensionConsent.notProvided": "作者未提供，請先核實", "extensionConsent.source": "來源：{source}", "extensionConsent.purpose": "用途：{purpose}", "extensionConsent.publicPage": "公開擴充詳情"};
      r1["zh-Hant"] = r3;
      r3 = {"extensionConsent.installTitle": "Install {name}?", "extensionConsent.installBody": "Source: {source}\nPurpose: {purpose}\nThird-party extension: its code is not reviewed by us. It can only use what this computer already exposes.", "extensionConsent.notProvided": "Not supplied by the author; verify first", "extensionConsent.source": "Source: {source}", "extensionConsent.purpose": "Purpose: {purpose}", "extensionConsent.publicPage": "Public extension details"};
      r1.en = r3;
      r3 = {"extensionConsent.installTitle": "「{name}」をインストールしますか？", "extensionConsent.installBody": "提供元：{source}\n用途：{purpose}\nサードパーティ製の拡張機能で、コードは当方では審査していません。この PC がすでに公開しているものだけを使えます。", "extensionConsent.notProvided": "作者からの情報なし。先に確認してください", "extensionConsent.source": "提供元：{source}", "extensionConsent.purpose": "用途：{purpose}", "extensionConsent.publicPage": "公開拡張詳細"};
      r1.ja = r3;
      r3 = {"extensionConsent.installTitle": "{name} 설치?", "extensionConsent.installBody": "출처: {source}\n목적: {purpose}\n서드파티 확장이며 코드는 당사가 검토하지 않습니다. 이 PC가 이미 공개한 것만 사용할 수 있습니다.", "extensionConsent.notProvided": "작성자가 제공하지 않음. 먼저 확인하세요", "extensionConsent.source": "출처: {source}", "extensionConsent.purpose": "목적: {purpose}", "extensionConsent.publicPage": "공개 확장 정보"};
      r1.ko = r3;
      r3 = {"extensionConsent.installTitle": "{name} installieren?", "extensionConsent.installBody": "Quelle: {source}\nZweck: {purpose}\nErweiterung eines Drittanbieters, ihr Code wird von uns nicht geprüft. Sie kann nur nutzen, was dieser Computer bereits freigibt.", "extensionConsent.notProvided": "Vom Autor nicht angegeben; bitte prüfen", "extensionConsent.source": "Quelle: {source}", "extensionConsent.purpose": "Zweck: {purpose}", "extensionConsent.publicPage": "Öffentliche Erweiterungsdetails"};
      r1.de = r3;
      r3 = {"extensionConsent.installTitle": "¿Instalar {name}?", "extensionConsent.installBody": "Origen: {source}\nFinalidad: {purpose}\nExtensión de terceros; no revisamos su código. Solo puede usar lo que este ordenador ya expone.", "extensionConsent.notProvided": "El autor no lo indicó; verifica primero", "extensionConsent.source": "Origen: {source}", "extensionConsent.purpose": "Finalidad: {purpose}", "extensionConsent.publicPage": "Detalles públicos de la extensión"};
      r1.es = r3;
      r3 = {"extensionConsent.installTitle": "Installer {name} ?", "extensionConsent.installBody": "Source : {source}\nUsage : {purpose}\nExtension tierce, dont nous ne relisons pas le code. Elle ne peut utiliser que ce que cet ordinateur expose déjà.", "extensionConsent.notProvided": "Non indiqué par l’auteur ; à vérifier", "extensionConsent.source": "Source : {source}", "extensionConsent.purpose": "Usage : {purpose}", "extensionConsent.publicPage": "Détails publics de l’extension"};
      r1.fr = r3;
      r3 = {"extensionConsent.installTitle": "Instalar {name}?", "extensionConsent.installBody": "Origem: {source}\nFinalidade: {purpose}\nExtensão de terceiros; não revisamos o código. Só pode usar o que este computador já expõe.", "extensionConsent.notProvided": "Não informado pelo autor; verifique antes", "extensionConsent.source": "Origem: {source}", "extensionConsent.purpose": "Finalidade: {purpose}", "extensionConsent.publicPage": "Detalhes públicos da extensão"};
      r1.pt = r3;
      r3 = {"extensionConsent.installTitle": "Установить {name}?", "extensionConsent.installBody": "Источник: {source}\nНазначение: {purpose}\nСтороннее расширение, его код мы не проверяем. Оно может пользоваться только тем, что этот компьютер уже открыл.", "extensionConsent.notProvided": "Автор не указал; сначала проверьте", "extensionConsent.source": "Источник: {source}", "extensionConsent.purpose": "Назначение: {purpose}", "extensionConsent.publicPage": "Общедоступные сведения о расширении"};
      r1.ru = r3;
      r3 = {"extensionConsent.installTitle": "{name} yüklensin mi?", "extensionConsent.installBody": "Kaynak: {source}\nAmaç: {purpose}\nÜçüncü taraf uzantısı; kodunu biz incelemiyoruz. Yalnızca bu bilgisayarın zaten açtığı şeyleri kullanabilir.", "extensionConsent.notProvided": "Yazar belirtmemiş; önce doğrulayın", "extensionConsent.source": "Kaynak: {source}", "extensionConsent.purpose": "Amaç: {purpose}", "extensionConsent.publicPage": "Herkese açık uzantı ayrıntıları"};
      r1.tr = r3;
      r2.MESSAGES = r1;
      return r0;
    }, env);
  }

  return make535(void 0);
};
