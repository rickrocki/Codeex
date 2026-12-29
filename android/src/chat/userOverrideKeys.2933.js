// Metro 2933 · userOverrideKeys
module.exports = function(H) {
  // F2934
  function make2934(env) {
    return H.capture(function module2933(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r2 = H.scope(env);
      r8 = metroRequire;
      r2[0] = r8;
      r3 = exports;
      r4 = dependencies;
      r2[1] = r4;
      r1 = void 0;
      r5 = make18801(r1);
      r2[9] = r5;
      r5 = make18802(r1);
      r2[10] = r5;
      r10 = make18803(r2);
      r2[11] = r10;
      r11 = make18813(r1);
      r2[12] = r11;
      r9 = make18819(r1);
      r2[13] = r9;
      r5 = make18830(r2);
      r2[18] = r5;
      r7 = make18833(r1);
      r2[21] = r7;
      r12 = make18837(r2);
      r2[23] = r12;
      r6 = globalThis;
      r16 = H.globalValue("Object");
      r15 = r16.defineProperty;
      r14 = "__esModule";
      r13 = {value: true};
      r13 = Reflect.apply(r15, r16, [r3, r14, r13]);
      r3.HOST_SETTINGS_EDIT_MAX_KEYS = r1;
      r3.HOST_SETTINGS_STEPPER_SPAN = r1;
      r3.HOST_SETTINGS_VALUE_MAX_CHARS = r1;
      r3.HOST_SETTING_SECTIONS = r1;
      r3.LOCALE_CHOICES = r1;
      r3.LOCALE_FIELD = r1;
      r3.LOCALE_NAMESPACE = r1;
      r3.MODEL_NAMESPACE = r1;
      r3.SETTINGS_EDIT_HINT = r1;
      r3.SETTINGS_NO_DOCUMENT_HINT = r1;
      r3.SETTINGS_READONLY_HINT = r1;
      r3.SETTINGS_SECRET_EMPTY_HINT = r1;
      r3.SETTINGS_SECRET_ENV_HINT = r1;
      r3.SETTINGS_SECRET_HINT = r1;
      r3.SETTINGS_UNAVAILABLE_HINT = r1;
      r3.SETTING_OVERRIDE_LABEL = r1;
      r13 = make18820(r1);
      r3.activeProvider = r13;
      r13 = make18821(r2);
      r3.activeProviderLabel = r13;
      r13 = make18805(r2);
      r3.appliesLabel = r13;
      r13 = make18838(r2);
      r3.buildSettingOps = r13;
      r13 = make18845(r1);
      r3.canEditNamespaceSecret = r13;
      r13 = make18812(r2);
      r3.choiceLabelText = r13;
      r3.coerceSettingText = r12;
      r12 = make18847(r2);
      r3.credentialErrorText = r12;
      r12 = make18846(r2);
      r3.credentialSourceLabel = r12;
      r12 = make18817(r1);
      r3.fieldChoices = r12;
      r12 = make18811(r2);
      r3.fieldLabelText = r12;
      r3.fieldMetaOf = r11;
      r11 = make18823(r1);
      r3.findNamespace = r11;
      r3.formatSettingValue = r10;
      r10 = make18799(r2);
      r3.groupSettingNamespaces = r10;
      r10 = make18825(r2);
      r3.hostSettingsErrorText = r10;
      r10 = make18824(r2);
      r3.hostSettingsSummary = r10;
      r10 = make18841(r2);
      r3.hostSettingsWriteErrorText = r10;
      r10 = make18810(r1);
      r3.humanizeSettingIdentifier = r10;
      r10 = make18829(r2);
      r3.isAutoManagedField = r10;
      r10 = make18827(r2);
      r3.isEditableNamespace = r10;
      r10 = make18831(r2);
      r3.isLocaleField = r10;
      r10 = make18826(r1);
      r3.isPrimitiveSettingValue = r10;
      r10 = make18804(r1);
      r3.isUserOverridden = r10;
      r10 = make18834(r2);
      r3.mapEntryKey = r10;
      r10 = make18839(r1);
      r3.mapEntryOps = r10;
      r10 = make18835(r1);
      r3.mapPointerChoices = r10;
      r10 = make18836(r2);
      r3.mapPointerTarget = r10;
      r10 = make18818(r2);
      r3.mergeModelCatalog = r10;
      r10 = make18822(r1);
      r3.modelSummary = r10;
      r10 = make18842(r1);
      r3.namespaceCredentialRef = r10;
      r10 = make18809(r2);
      r3.namespaceFlagSummary = r10;
      r10 = make18843(r1);
      r3.namespaceSecretField = r10;
      r10 = make18844(r1);
      r3.namespaceSecretSet = r10;
      r10 = make18800(r2);
      r3.namespaceTitle = r10;
      r3.providerLabel = r9;
      r9 = make18806(r2);
      r3.secretLabels = r9;
      r9 = make18807(r2);
      r3.secretSummary = r9;
      r9 = make18828(r2);
      r3.settingFieldKeys = r9;
      r9 = make18808(r2);
      r3.settingRowSummary = r9;
      r3.settingText = r7;
      r3.settingsEditHint = r1;
      r3.settingsNoDocumentHint = r1;
      r3.settingsReadOnlyHint = r1;
      r3.settingsSecretEmptyHint = r1;
      r3.settingsSecretEnvHint = r1;
      r3.settingsSecretHint = r1;
      r3.settingsUnavailableHint = r1;
      r3.sourceHostSettingsText = r1;
      r7 = make18832(r2);
      r3.stepperRange = r7;
      r7 = make18840(r1);
      r3.userOverrideKeys = r7;
      r3.visibleSettingFields = r5;
      r5 = make18798(r2);
      r3.visibleSettingNamespaces = r5;
      r5 = make18815(r1);
      r3.webCredentialSlots = r5;
      r5 = make18814(r2);
      r3.webProviderChoices = r5;
      r5 = make18816(r1);
      r3.webSettingHint = r5;
      r5 = make18848(r2);
      r2[2] = r5;
      r3.sourceHostSettingsText = r5;
      r0 = 120;
      r3.HOST_SETTINGS_VALUE_MAX_CHARS = r0;
      r2[3] = r0;
      r5 = "agent-default-model";
      r3.MODEL_NAMESPACE = r5;
      r7 = r4[0];
      r7 = Reflect.apply(r8, r1, [r7]);
      r12 = r7.translate;
      r11 = "devices.host.unavailable";
      r7 = r11.startsWith;
      r9 = "modelSearch.";
      r7 = Reflect.apply(r7, r11, [r9]);
      if (!(r7)) {
        r7 = r4[2];
        r7 = Reflect.apply(r8, r1, [r7]);
        r10 = r7.MESSAGES;
      } else {
        r7 = r4[1];
        r7 = Reflect.apply(r8, r1, [r7]);
        r10 = r7.MESSAGES;
      }
      r7 = r4[3];
      r7 = Reflect.apply(r8, r1, [r7]);
      r19 = r7.SOURCE_LANGUAGE;
      r21 = void 0;
      r20 = r10;
      r18 = r11;
      r17 = void 0;
      r7 = Reflect.apply(r12, r21, [r20, r19, r18, r17]);
      r3.SETTINGS_UNAVAILABLE_HINT = r7;
      r7 = r4[0];
      r7 = Reflect.apply(r8, r1, [r7]);
      r12 = r7.translate;
      r11 = "devices.host.noDocument";
      r7 = r11.startsWith;
      r7 = Reflect.apply(r7, r11, [r9]);
      if (!(r7)) {
        r7 = r4[2];
        r7 = Reflect.apply(r8, r1, [r7]);
        r10 = r7.MESSAGES;
      } else {
        r7 = r4[1];
        r7 = Reflect.apply(r8, r1, [r7]);
        r10 = r7.MESSAGES;
      }
      r7 = r4[3];
      r7 = Reflect.apply(r8, r1, [r7]);
      r19 = r7.SOURCE_LANGUAGE;
      r21 = void 0;
      r20 = r10;
      r18 = r11;
      r17 = void 0;
      r7 = Reflect.apply(r12, r21, [r20, r19, r18, r17]);
      r3.SETTINGS_NO_DOCUMENT_HINT = r7;
      r7 = r4[0];
      r7 = Reflect.apply(r8, r1, [r7]);
      r12 = r7.translate;
      r11 = "devices.host.readOnly";
      r7 = r11.startsWith;
      r7 = Reflect.apply(r7, r11, [r9]);
      if (!(r7)) {
        r7 = r4[2];
        r7 = Reflect.apply(r8, r1, [r7]);
        r10 = r7.MESSAGES;
      } else {
        r7 = r4[1];
        r7 = Reflect.apply(r8, r1, [r7]);
        r10 = r7.MESSAGES;
      }
      r7 = r4[3];
      r7 = Reflect.apply(r8, r1, [r7]);
      r19 = r7.SOURCE_LANGUAGE;
      r21 = void 0;
      r20 = r10;
      r18 = r11;
      r17 = void 0;
      r7 = Reflect.apply(r12, r21, [r20, r19, r18, r17]);
      r3.SETTINGS_READONLY_HINT = r7;
      r7 = make18849(r2);
      r2[4] = r7;
      r3.settingsUnavailableHint = r7;
      r7 = make18850(r2);
      r2[5] = r7;
      r3.settingsNoDocumentHint = r7;
      r7 = make18851(r2);
      r3.settingsReadOnlyHint = r7;
      r7 = {"agent-default-model": "devices.host.nsDefaultModel", "ui-onboarding": "devices.host.nsOnboarding", "web-search-deepseek": "devices.host.nsWebSearch", "web-deepseek-api": "devices.host.nsWebApi", "ui-chat": "devices.host.nsChat", "ui-settings": "devices.host.nsCodeTools", "ui-settings-account": "devices.host.nsAccountGuide", "ui-theme": "devices.host.nsTheme", "system-prompt": "devices.host.nsSystemPrompt", "dsh-context": "devices.host.nsContext", "agent-loop": "devices.host.nsAgentLoop", shell: "devices.host.nsShell", "session-log-deepseek": "devices.host.nsSessionLog", subagent: "devices.host.nsSubagent", web: "devices.host.nsWeb", permission: "devices.host.nsPermission"};
      r2[6] = r7;
      r11 = H.globalValue("Set");
      r7 = [];
      r7[0] = r5;
      r5 = "ui-settings-account";
      r7[1] = r5;
      r5 = "ui-theme";
      r7[2] = r5;
      r5 = "ui-chat";
      r7[3] = r5;
      r5 = "ui-onboarding";
      r7[4] = r5;
      r5 = "ui-settings";
      r7[5] = r5;
      r5 = "session-log-deepseek";
      r7[6] = r5;
      r5 = "locale";
      r7[7] = r5;
      r10 = void 0;
      r21 = r10;
      r20 = r7;
      r7 = Reflect.construct(r11, [r20]);
      r7 = H.isObject(r7) ? r7 : r10;
      r2[7] = r7;
      r10 = {id: "agent", titleKey: "host.section.agent", namespaces: null};
      r7 = ["agent-loop", "subagent", "system-prompt", "dsh-context", "shell", "permission"];
      r10.namespaces = r7;
      r7 = [];
      r7[0] = r10;
      r10 = {id: "web", titleKey: "host.section.web", namespaces: null};
      r11 = ["web-search-deepseek", "web-deepseek-api", "web"];
      r10.namespaces = r11;
      r7[1] = r10;
      r10 = {id: "other", titleKey: "host.section.other", namespaces: null};
      r11 = [];
      r10.namespaces = r11;
      r7[2] = r10;
      r3.HOST_SETTING_SECTIONS = r7;
      r2[8] = r7;
      r7 = r4[0];
      r7 = Reflect.apply(r8, r1, [r7]);
      r12 = r7.translate;
      r11 = "devices.host.overridden";
      r7 = r11.startsWith;
      r7 = Reflect.apply(r7, r11, [r9]);
      if (!(r7)) {
        r7 = r4[2];
        r7 = Reflect.apply(r8, r1, [r7]);
        r10 = r7.MESSAGES;
      } else {
        r7 = r4[1];
        r7 = Reflect.apply(r8, r1, [r7]);
        r10 = r7.MESSAGES;
      }
      r7 = r4[3];
      r7 = Reflect.apply(r8, r1, [r7]);
      r19 = r7.SOURCE_LANGUAGE;
      r21 = void 0;
      r20 = r10;
      r18 = r11;
      r17 = void 0;
      r7 = Reflect.apply(r12, r21, [r20, r19, r18, r17]);
      r3.SETTING_OVERRIDE_LABEL = r7;
      r0 = 24;
      r3.HOST_SETTINGS_EDIT_MAX_KEYS = r0;
      r2[14] = r0;
      r0 = 200;
      r3.HOST_SETTINGS_STEPPER_SPAN = r0;
      r2[15] = r0;
      r7 = r4[0];
      r7 = Reflect.apply(r8, r1, [r7]);
      r12 = r7.translate;
      r11 = "devices.host.editHint";
      r7 = r11.startsWith;
      r7 = Reflect.apply(r7, r11, [r9]);
      if (!(r7)) {
        r7 = r4[2];
        r7 = Reflect.apply(r8, r1, [r7]);
        r10 = r7.MESSAGES;
      } else {
        r7 = r4[1];
        r7 = Reflect.apply(r8, r1, [r7]);
        r10 = r7.MESSAGES;
      }
      r7 = r4[3];
      r7 = Reflect.apply(r8, r1, [r7]);
      r19 = r7.SOURCE_LANGUAGE;
      r21 = void 0;
      r20 = r10;
      r18 = r11;
      r17 = void 0;
      r7 = Reflect.apply(r12, r21, [r20, r19, r18, r17]);
      r3.SETTINGS_EDIT_HINT = r7;
      r7 = make18852(r2);
      r3.settingsEditHint = r7;
      r7 = [];
      r10 = new RegExp("Ms$", "");
      r7[0] = r10;
      r10 = new RegExp("Timeout", "i");
      r7[1] = r10;
      r10 = new RegExp("Bytes$", "");
      r7[2] = r10;
      r10 = new RegExp("Byte$", "");
      r7[3] = r10;
      r10 = new RegExp("Quantum", "i");
      r7[4] = r10;
      r10 = new RegExp("Interval", "i");
      r7[5] = r10;
      r10 = new RegExp("Retry", "i");
      r7[6] = r10;
      r10 = new RegExp("Margin", "i");
      r7[7] = r10;
      r10 = new RegExp("Batch", "i");
      r7[8] = r10;
      r10 = new RegExp("Expires", "i");
      r7[9] = r10;
      r10 = new RegExp("MaxAge", "i");
      r7[10] = r10;
      r2[16] = r7;
      r10 = H.globalValue("Set");
      r7 = void 0;
      r20 = ["version", "step", "purpose", "process", "completion", "usage", "developerTools", "welcomeNoticeVersion", "contactFormUrl", "contactSource", "retryPolicy", "models", "modelOverrides"];
      r21 = r7;
      r6 = Reflect.construct(r10, [r20]);
      r6 = H.isObject(r6) ? r6 : r7;
      r2[17] = r6;
      r3.LOCALE_NAMESPACE = r5;
      r2[19] = r5;
      r5 = "preference";
      r3.LOCALE_FIELD = r5;
      r2[20] = r5;
      r5 = [];
      r6 = {value: "zh"};
      r5[0] = r6;
      r6 = {value: "en"};
      r5[1] = r6;
      r3.LOCALE_CHOICES = r5;
      r5 = ["defaultPreset", "default", "current", "active"];
      r2[22] = r5;
      r5 = r4[0];
      r5 = Reflect.apply(r8, r1, [r5]);
      r10 = r5.translate;
      r7 = "devices.host.secretHint";
      r5 = r7.startsWith;
      r5 = Reflect.apply(r5, r7, [r9]);
      if (!(r5)) {
        r5 = r4[2];
        r5 = Reflect.apply(r8, r1, [r5]);
        r6 = r5.MESSAGES;
      } else {
        r5 = r4[1];
        r5 = Reflect.apply(r8, r1, [r5]);
        r6 = r5.MESSAGES;
      }
      r5 = r4[3];
      r5 = Reflect.apply(r8, r1, [r5]);
      r19 = r5.SOURCE_LANGUAGE;
      r21 = void 0;
      r20 = r6;
      r18 = r7;
      r17 = void 0;
      r5 = Reflect.apply(r10, r21, [r20, r19, r18, r17]);
      r3.SETTINGS_SECRET_HINT = r5;
      r5 = r4[0];
      r5 = Reflect.apply(r8, r1, [r5]);
      r10 = r5.translate;
      r7 = "devices.host.secretEnvHint";
      r5 = r7.startsWith;
      r5 = Reflect.apply(r5, r7, [r9]);
      if (!(r5)) {
        r5 = r4[2];
        r5 = Reflect.apply(r8, r1, [r5]);
        r6 = r5.MESSAGES;
      } else {
        r5 = r4[1];
        r5 = Reflect.apply(r8, r1, [r5]);
        r6 = r5.MESSAGES;
      }
      r5 = r4[3];
      r5 = Reflect.apply(r8, r1, [r5]);
      r19 = r5.SOURCE_LANGUAGE;
      r21 = void 0;
      r20 = r6;
      r18 = r7;
      r17 = void 0;
      r5 = Reflect.apply(r10, r21, [r20, r19, r18, r17]);
      r3.SETTINGS_SECRET_ENV_HINT = r5;
      r5 = r4[0];
      r5 = Reflect.apply(r8, r1, [r5]);
      r7 = r5.translate;
      r6 = "devices.host.secretUnset";
      r5 = r6.startsWith;
      r5 = Reflect.apply(r5, r6, [r9]);
      if (!(r5)) {
        r5 = r4[2];
        r5 = Reflect.apply(r8, r1, [r5]);
        r5 = r5.MESSAGES;
      } else {
        r9 = r4[1];
        r9 = Reflect.apply(r8, r1, [r9]);
        r5 = r9.MESSAGES;
      }
      r4 = r4[3];
      r4 = Reflect.apply(r8, r1, [r4]);
      r19 = r4.SOURCE_LANGUAGE;
      r21 = void 0;
      r20 = r5;
      r18 = r6;
      r17 = void 0;
      r4 = Reflect.apply(r7, r21, [r20, r19, r18, r17]);
      r3.SETTINGS_SECRET_EMPTY_HINT = r4;
      r4 = make18853(r2);
      r3.settingsSecretHint = r4;
      r4 = make18854(r2);
      r3.settingsSecretEnvHint = r4;
      r2 = make18855(r2);
      r3.settingsSecretEmptyHint = r2;
      return r1;
    }, env);
  }

  // F18798 · visibleSettingNamespaces
  function make18798(env) {
    return H.capture(function visibleSettingNamespaces(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = arg2;
      if (!(r0)) {
        r0 = [];
        return r0;
      }
      r1 = arg1;
      r0 = globalThis;
      r2 = H.globalValue("Array");
      r0 = r2.isArray;
      r0 = Reflect.apply(r0, r2, [r1]);
      r3 = r1;
      if (!(r0)) {
        r3 = [];
      }
      r0 = env;
      r2 = r3.filter;
      r1 = make29722(r0);
      r2 = Reflect.apply(r2, r3, [r1]);
      r1 = r2.filter;
      r0 = make29723(r0);
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F18799 · groupSettingNamespaces
  function make18799(env) {
    return H.capture(function groupSettingNamespaces(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r6 = void 0;
              r2 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = globalThis;
              r3 = H.globalValue("Map");
              r4 = void 0;
              r19 = r4;
              r3 = Reflect.construct(r3, []);
              r3 = H.isObject(r3) ? r3 : r4;
              r4 = H.globalValue("Array");
              r0 = r4.isArray;
              r0 = Reflect.apply(r0, r4, [r1]);
              r4 = r1;
              if (r0) { block = 64; continue; }
              r4 = [];
            case 64:
              handler = -1;
              r0 = r4;
              r1 = H.begin(r0);
            case 70:
              handler = -1;
              r4 = r0;
              step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
              r5 = r1;
              if (r5 === r6) { block = 148; continue; }
              handler = 141;
              r2 = r4;
              if (!r4) { block = 139; continue; }
              r4 = r2;
              r4 = r4.ns;
              if (!(typeof r4 === "string")) { block = 139; continue; }
              r4 = r2;
              r4 = r4.ns;
              if (!r4) { block = 139; continue; }
              r11 = r3.set;
              r5 = r2;
              r4 = r5.ns;
              r4 = Reflect.apply(r11, r3, [r4, r5]);
            case 139:
              handler = 141;
              block = 70; continue;
            case 141:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 148:
              handler = -1;
              r1 = env;
              r0 = [];
              r1 = r1[8];
              r5 = r1;
              r4 = H.begin(r5);
              r2 = 0;
              r1 = "other";
            case 171:
              handler = -1;
              r11 = r5;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r12 = r4;
              if (r12 === r6) { block = 371; continue; }
              handler = 364;
              r10 = r11;
              r11 = r11.id;
              if (r11 === r1) { block = 359; continue; }
              r9 = [];
              r11 = r10;
              r13 = r11.namespaces;
              r11 = r13;
              r12 = H.begin(r11);
            case 222:
              handler = 364;
              r13 = r11;
              step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
              r13 = r12;
              if (r13 === r6) { block = 293; continue; }
              handler = 286;
              r8 = r14;
              r13 = r3.get;
              r13 = Reflect.apply(r13, r3, [r14]);
              r7 = r13;
              if (!r13) { block = 284; continue; }
              r15 = r9;
              r14 = r15.push;
              r13 = r7;
              r13 = Reflect.apply(r14, r15, [r13]);
              r14 = r3.delete;
              r13 = r8;
              r13 = Reflect.apply(r14, r3, [r13]);
            case 284:
              handler = 286;
              block = 222; continue;
            case 286:
              handler = 364;
              r11 = caught;
              H.close(r12, true);
              throw r11;
            case 293:
              handler = 364;
              r11 = r9;
              r11 = r11.length;
              if (!(r11 > r2)) { block = 354; continue; }
              r12 = r0.push;
              r11 = {id: null, titleKey: null, items: null};
              r13 = r10;
              r14 = r13.id;
              r11.id = r14;
              r13 = r13.titleKey;
              r11.titleKey = r13;
              r13 = r9;
              r11.items = r13;
              r11 = Reflect.apply(r12, r0, [r11]);
            case 354:
              handler = 364;
              block = 171; continue;
            case 359:
              handler = 364;
              block = 171; continue;
            case 364:
              handler = -1;
              r1 = caught;
              H.close(r4, true);
              throw r1;
            case 371:
              handler = -1;
              r1 = r3.values;
              r17 = Reflect.apply(r1, r3, []);
              r3 = [];
              r18 = r3;
              r16 = 0;
              r1 = H.append(r18, r17, r16);
              r1 = r3.length;
              if (!(r1 > r2)) { block = 426; continue; }
              r2 = r0.push;
              r1 = {id: "other", titleKey: "host.section.other", items: null};
              r1.items = r3;
              r1 = Reflect.apply(r2, r0, [r1]);
            case 426:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F18800 · namespaceTitle
  function make18800(env) {
    return H.capture(function namespaceTitle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = arguments[1];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r3 = r2[2];
      }
      r6 = arg1;
      if (!(r6)) {
        r4 = "";
        return r4;
      }
      r2 = r2[6];
      r2 = r2[r6];
      if (!(r2)) {
        r5 = r6.startsWith;
        r4 = "llm-";
        r4 = Reflect.apply(r5, r6, [r4]);
        if (!(r4)) {
          return r6;
        }
        r5 = {name: null};
        r4 = r6.slice;
        r0 = 4;
        r4 = Reflect.apply(r4, r6, [r0]);
        r5.name = r4;
        r4 = "devices.host.nsProvider";
        r4 = Reflect.apply(r3, r1, [r4, r5]);
        return r4;
      }
      r2 = Reflect.apply(r3, r1, [r2]);
      return r2;
    }, env);
  }

  // F18801 · isEmptyContainer
  function make18801(env) {
    return H.capture(function isEmptyContainer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r4 = Reflect.apply(r4, r5, [r2]);
            if (r4) { block = 68; continue; }
            if (!r2) { block = 35; continue; }
            if (typeof r2 === "object") { block = 39; continue; }
          case 35:
            r1 = false;
            return r1;
          case 39:
            r4 = H.globalValue("Object");
            r3 = r4.keys;
            r3 = Reflect.apply(r3, r4, [r2]);
            r3 = r3.length;
            r0 = 0;
            r1 = r3 === r0;
            return r1;
          case 68:
            r2 = r2.length;
            r0 = 0;
            r1 = r2 === r0;
            return r1;
        }
      }
    }, env);
  }

  // F18802 · truncate
  function make18802(env) {
    return H.capture(function truncate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r5 = arg2;
      r3 = globalThis;
      r4 = H.globalValue("Number");
      r2 = r4.isFinite;
      r2 = Reflect.apply(r2, r4, [r5]);
      if (r2) {
        r0 = 0;
        if (!(r5 <= r0)) {
          r4 = r1.length;
          r2 = r1;
          if (!(!(r4 > r5))) {
            r4 = r1.slice;
            r6 = Reflect.apply(r4, r1, [r0, r5]);
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r4 = "…";
            r3 = "";
            r2 = Reflect.apply(r5, r3, [r6, r4]);
          }
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F18803 · formatSettingValue
  function make18803(env) {
    return H.capture(function formatSettingValue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arguments[1];
              r2 = void 0;
              if (!(r3 === r2)) { block = 16; continue; }
              r3 = r0[3];
            case 16:
              handler = -1;
              r5 = arguments[2];
              if (!(r5 === r2)) { block = 27; continue; }
              r5 = r0[2];
            case 27:
              handler = -1;
              r1 = arg1;
              r4 = void 0;
              r6 = null;
              if (r1 === r6) { block = 192; continue; }
              if (r1 === r2) { block = 192; continue; }
              if (typeof r1 === "string") { block = 180; continue; }
              if (typeof r1 === "number") { block = 165; continue; }
              if (typeof r1 === "boolean") { block = 165; continue; }
              r6 = r0[9];
              r6 = Reflect.apply(r6, r2, [r1]);
              if (r6) { block = 154; continue; }
              handler = 127;
              r6 = globalThis;
              r7 = H.globalValue("JSON");
              r6 = r7.stringify;
              r6 = Reflect.apply(r6, r7, [r1]);
              r4 = r6;
              if (typeof r6 === "string") { block = 115; continue; }
              block = 129; continue;
            case 115:
              handler = 127;
              r6 = r0[10];
              r4 = Reflect.apply(r6, r2, [r4, r3]);
              handler = -1;
              return r4;
            case 127:
              handler = -1;
              r4 = caught;
            case 129:
              handler = -1;
              r6 = r0[10];
              r4 = globalThis;
              r4 = H.globalValue("String");
              r4 = Reflect.apply(r4, r2, [r1]);
              r4 = Reflect.apply(r6, r2, [r4, r3]);
              return r4;
            case 154:
              handler = -1;
              r4 = "devices.host.emptyValue";
              r4 = Reflect.apply(r5, r2, [r4]);
              return r4;
            case 165:
              handler = -1;
              r4 = globalThis;
              r4 = H.globalValue("String");
              r4 = Reflect.apply(r4, r2, [r1]);
              return r4;
            case 180:
              handler = -1;
              r0 = r0[10];
              r0 = Reflect.apply(r0, r2, [r1, r3]);
              return r0;
            case 192:
              handler = -1;
              r0 = "—";
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F18804 · isUserOverridden
  function make18804(env) {
    return H.capture(function isUserOverridden(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = null;
      r1 = r2 == r1;
      r4 = void 0;
      if (!(r1)) {
        r4 = r2.user;
      }
      if (r4) {
        if (!(!(typeof r4 === "object"))) {
          r2 = globalThis;
          r5 = H.globalValue("Array");
          r3 = r5.isArray;
          r3 = Reflect.apply(r3, r5, [r4]);
          if (!(r3)) {
            r3 = H.globalValue("Object");
            r2 = r3.keys;
            r2 = Reflect.apply(r2, r3, [r4]);
            r2 = r2.length;
            r0 = 0;
            r1 = r2 > r0;
            return r1;
          }
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F18805 · appliesLabel
  function make18805(env) {
    return H.capture(function appliesLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = env;
        r3 = r1[2];
      }
      r2 = arg1;
      r1 = "restart";
      if (!(r2 === r1)) {
        r1 = "devices.host.appliesLive";
        r1 = Reflect.apply(r3, r0, [r1]);
      } else {
        r2 = "devices.host.appliesRestart";
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F18806 · secretLabels
  function make18806(env) {
    return H.capture(function secretLabels(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arguments[1];
            r0 = void 0;
            if (!(r3 === r0)) { block = 16; continue; }
            r1 = env;
            r3 = r1[2];
          case 16:
            r1 = H.scope(null);
            r2 = arg1;
            r1[0] = r3;
            if (!r2) { block = 59; continue; }
            r3 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r3 = r2.secrets;
            r3 = Reflect.apply(r4, r5, [r3]);
            if (r3) { block = 65; continue; }
          case 59:
            r3 = [];
            return r3;
          case 65:
            r4 = r2.secrets;
            r3 = r4.filter;
            r2 = make29724(r0);
            r3 = Reflect.apply(r3, r4, [r2]);
            r2 = r3.map;
            r1 = make29725(r1);
            r1 = Reflect.apply(r2, r3, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F18807 · secretSummary
  function make18807(env) {
    return H.capture(function secretSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r2 = env;
        r5 = r2[2];
      }
      r3 = arg1;
      if (r3) {
        r2 = globalThis;
        r6 = H.globalValue("Array");
        r4 = r6.isArray;
        r2 = r3.secrets;
        r2 = Reflect.apply(r4, r6, [r2]);
        if (r2) {
          r2 = r3.secrets;
          r2 = r2.length;
          r0 = 0;
          if (!(r2 === r0)) {
            r6 = r3.secrets;
            r4 = r6.filter;
            r2 = make29726(r1);
            r2 = Reflect.apply(r4, r6, [r2]);
            r2 = r2.length;
            if (!(r2 === r0)) {
              r4 = {set: null, total: null};
              r4.set = r2;
              r2 = r3.secrets;
              r2 = r2.length;
              r4.total = r2;
              r2 = "devices.host.secretSummary";
              r2 = Reflect.apply(r5, r1, [r2, r4]);
            } else {
              r4 = {count: null};
              r3 = r3.secrets;
              r3 = r3.length;
              r4.count = r3;
              r3 = "devices.host.secretNone";
              r2 = Reflect.apply(r5, r1, [r3, r4]);
            }
            return r2;
          }
        }
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F18808 · settingRowSummary
  function make18808(env) {
    return H.capture(function settingRowSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r10 = env;
      r9 = arguments[1];
      r2 = void 0;
      if (!(!(r9 === r2))) {
        r9 = r10[2];
      }
      r11 = arg1;
      r3 = null;
      r1 = r11 == r3;
      r7 = void 0;
      if (!(r1)) {
        r7 = r11.user;
      }
      r1 = false;
      if (r7) {
        r1 = false;
        if (!(!(typeof r7 === "object"))) {
          r5 = globalThis;
          r8 = H.globalValue("Array");
          r6 = r8.isArray;
          r6 = Reflect.apply(r6, r8, [r7]);
          r1 = false;
          if (!(r6)) {
            r6 = H.globalValue("Object");
            r5 = r6.keys;
            r5 = Reflect.apply(r5, r6, [r7]);
            r5 = r5.length;
            r0 = 0;
            r1 = r5 > r0;
          }
        }
      }
      r7 = [];
      if (r1) {
        r6 = r7.push;
        r5 = "devices.host.overridden";
        r5 = Reflect.apply(r9, r2, [r5]);
        r5 = Reflect.apply(r6, r7, [r5]);
      }
      r1 = r11 == r3;
      r5 = void 0;
      if (!(r1)) {
        r5 = r11.applies;
      }
      r8 = "restart";
      if (!(!(r5 === r8))) {
        r6 = r7.push;
        r5 = r11.applies;
        r12 = r9;
        if (!(!(r9 === r2))) {
          r12 = r10[2];
        }
        if (!(r5 === r8)) {
          r5 = "devices.host.appliesLive";
          r5 = Reflect.apply(r12, r2, [r5]);
        } else {
          r8 = "devices.host.appliesRestart";
          r5 = Reflect.apply(r12, r2, [r8]);
        }
        r5 = Reflect.apply(r6, r7, [r5]);
      }
      r13 = r9;
      if (!(!(r13 === r2))) {
        r13 = r10[2];
      }
      r8 = "";
      r6 = r8;
      if (r11) {
        r5 = globalThis;
        r14 = H.globalValue("Array");
        r12 = r14.isArray;
        r5 = r11.secrets;
        r5 = Reflect.apply(r12, r14, [r5]);
        r6 = r8;
        if (r5) {
          r5 = r11.secrets;
          r5 = r5.length;
          r0 = 0;
          r6 = r8;
          if (!(r5 === r0)) {
            r12 = r11.secrets;
            r8 = r12.filter;
            r5 = make29726(r2);
            r5 = Reflect.apply(r8, r12, [r5]);
            r5 = r5.length;
            if (!(r5 === r0)) {
              r8 = {set: null, total: null};
              r8.set = r5;
              r5 = r11.secrets;
              r5 = r5.length;
              r8.total = r5;
              r5 = "devices.host.secretSummary";
              r5 = Reflect.apply(r13, r2, [r5, r8]);
            } else {
              r12 = {count: null};
              r8 = r11.secrets;
              r8 = r8.length;
              r12.count = r8;
              r8 = "devices.host.secretNone";
              r5 = Reflect.apply(r13, r2, [r8, r12]);
            }
            r6 = r5;
          }
        }
      }
      if (r6) {
        r5 = r7.push;
        r5 = Reflect.apply(r5, r7, [r6]);
      }
      r6 = r7.push;
      r8 = r10[11];
      r3 = r11 == r3;
      r5 = void 0;
      if (!(r3)) {
        r5 = r11.value;
      }
      r3 = r10[3];
      r5 = Reflect.apply(r8, r2, [r5, r3, r9]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r6 = r7.join;
      r5 = " · ";
      r5 = Reflect.apply(r6, r7, [r5]);
      return r5;
    }, env);
  }

  // F18809 · namespaceFlagSummary
  function make18809(env) {
    return H.capture(function namespaceFlagSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r8 = arguments[1];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = r3[2];
      }
      r6 = arg1;
      r2 = null;
      r2 = r6 == r2;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.applies;
      }
      r5 = [];
      r9 = "restart";
      if (!(!(r4 === r9))) {
        r7 = r5.push;
        r4 = r6.applies;
        r10 = r8;
        if (!(!(r8 === r1))) {
          r10 = r3[2];
        }
        if (!(r4 === r9)) {
          r4 = "devices.host.appliesLive";
          r4 = Reflect.apply(r10, r1, [r4]);
        } else {
          r9 = "devices.host.appliesRestart";
          r4 = Reflect.apply(r10, r1, [r9]);
        }
        r4 = Reflect.apply(r7, r5, [r4]);
      }
      if (!(!(r8 === r1))) {
        r8 = r3[2];
      }
      r7 = "";
      r4 = r7;
      if (r6) {
        r3 = globalThis;
        r10 = H.globalValue("Array");
        r9 = r10.isArray;
        r3 = r6.secrets;
        r3 = Reflect.apply(r9, r10, [r3]);
        r4 = r7;
        if (r3) {
          r3 = r6.secrets;
          r3 = r3.length;
          r0 = 0;
          r4 = r7;
          if (!(r3 === r0)) {
            r9 = r6.secrets;
            r7 = r9.filter;
            r3 = make29726(r1);
            r3 = Reflect.apply(r7, r9, [r3]);
            r3 = r3.length;
            if (!(r3 === r0)) {
              r7 = {set: null, total: null};
              r7.set = r3;
              r3 = r6.secrets;
              r3 = r3.length;
              r7.total = r3;
              r3 = "devices.host.secretSummary";
              r3 = Reflect.apply(r8, r1, [r3, r7]);
            } else {
              r7 = {count: null};
              r6 = r6.secrets;
              r6 = r6.length;
              r7.count = r6;
              r6 = "devices.host.secretNone";
              r3 = Reflect.apply(r8, r1, [r6, r7]);
            }
            r4 = r3;
          }
        }
      }
      if (r4) {
        r3 = r5.push;
        r3 = Reflect.apply(r3, r5, [r4]);
      }
      r4 = r5.join;
      r3 = " · ";
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F18810 · humanizeSettingIdentifier
  function make18810(env) {
    return H.capture(function humanizeSettingIdentifier(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = "";
      r4 = r1;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r4 = Reflect.apply(r2, r3, []);
      }
      if (!(r4)) {
        return r1;
      }
      r2 = r4.replace;
      r3 = " ";
      r1 = new RegExp("[_-]+", "g");
      r5 = Reflect.apply(r2, r4, [r1, r3]);
      r4 = r5.replace;
      r2 = "$1 $2";
      r1 = new RegExp("([a-z0-9])([A-Z])", "g");
      r2 = Reflect.apply(r4, r5, [r1, r2]);
      r1 = r2.trim;
      r4 = Reflect.apply(r1, r2, []);
      r2 = r4.split;
      r1 = new RegExp("\\s+", "");
      r4 = Reflect.apply(r2, r4, [r1]);
      r2 = r4.filter;
      r1 = globalThis;
      r1 = H.globalValue("Boolean");
      r4 = Reflect.apply(r2, r4, [r1]);
      r2 = r4.map;
      r0 = void 0;
      r1 = make29727(r0);
      r2 = Reflect.apply(r2, r4, [r1]);
      r1 = r2.join;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F18811 · fieldLabelText
  function make18811(env) {
    return H.capture(function fieldLabelText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arguments[1];
            r0 = void 0;
            if (!(r2 === r0)) { block = 16; continue; }
            r1 = env;
            r2 = r1[2];
          case 16:
            r3 = arg1;
            switch (r3) {
              case "provider": block = 675; break;
              case "model": block = 664; break;
              case "reasoningEffort": block = 653; break;
              case "transcriptView": block = 642; break;
              case "collapseTiming": block = 631; break;
              case "performanceUsage": block = 620; break;
              case "linkOpening": block = 609; break;
              case "version": block = 598; break;
              case "step": block = 587; break;
              case "purpose": block = 576; break;
              case "process": block = 565; break;
              case "completion": block = 554; break;
              case "usage": block = 543; break;
              case "developerTools": block = 532; break;
              case "enabled": block = 521; break;
              case "preference": block = 510; break;
              case "searchProvider": block = 499; break;
              case "fetchProvider": block = 488; break;
              case "searchBilling": block = 477; break;
              case "fetchBilling": block = 466; break;
              case "searchBaseURL": block = 455; break;
              case "fetchBaseURL": block = 444; break;
              case "searchApiKeyEnv": block = 433; break;
              case "fetchApiKeyEnv": block = 422; break;
              case "defaultPlacement": block = 411; break;
              case "maxActiveSubagents": block = 400; break;
              case "includeHarnessIdentity": block = 389; break;
              case "personaPrefix": block = 378; break;
              case "personaSuffix": block = 367; break;
              case "includeRuntimeContext": block = 356; break;
              case "quickQuotaMode": block = 345; break;
              case "speedMode": block = 334; break;
              case "outputVerbosity": block = 323; break;
              case "contextMode": block = 312; break;
              case "quotaAlerts": block = 301; break;
              case "defaultPreset": block = 290; break;
              case "usageDisplay": block = 279; break;
              case "refreshMinutes": block = 268; break;
              case "apiKeyEnv": block = 257; break;
              case "apiKey": block = 246; break;
              case "fontSize": block = 235; break;
              case "codeFontSize": block = 224; break;
              case "terminalFontSize": block = 213; break;
              case "textFontFamily": block = 202; break;
              case "codeFontFamily": block = 191; break;
              case "terminalFontFamily": block = 180; break;
              case "thinking": block = 169; break;
              case "busyEnter": block = 158; break;
              case "maxParallelToolCalls": block = 147; break;
              case "maxDepth": block = 136; break;
              case "maxBytes": block = 125; break;
              case "timeoutMs": block = 114; break;
              case "maxOutputBytes": block = 103; break;
              case "baseURL": block = 92; break;
              case "apiVersion": block = 81; break;
              case "maxTokens": block = 70; break;
              case "maxUses": block = 59; break;
              case "count": block = 48; break;
              case "sendOriginalQuestion": block = 37; break;
              default: block = 686;
            }
            continue;
          case 37:
            r1 = "host.field.sendOriginalQuestion";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 48:
            r1 = "host.field.count";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 59:
            r1 = "host.field.maxUses";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 70:
            r1 = "host.field.maxTokens";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 81:
            r1 = "host.field.apiVersion";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 92:
            r1 = "host.field.baseURL";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 103:
            r1 = "host.field.maxOutputBytes";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 114:
            r1 = "host.field.timeoutMs";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 125:
            r1 = "host.field.maxBytes";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 136:
            r1 = "host.field.maxDepth";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 147:
            r1 = "host.field.maxParallelToolCalls";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 158:
            r1 = "host.field.busyEnter";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 169:
            r1 = "host.field.thinking";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 180:
            r1 = "host.field.terminalFontFamily";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 191:
            r1 = "host.field.codeFontFamily";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 202:
            r1 = "host.field.textFontFamily";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 213:
            r1 = "host.field.terminalFontSize";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 224:
            r1 = "host.field.codeFontSize";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 235:
            r1 = "host.field.fontSize";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 246:
            r1 = "host.field.apiKey";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 257:
            r1 = "host.field.apiKeyEnv";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 268:
            r1 = "host.field.refreshMinutes";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 279:
            r1 = "host.field.usageDisplay";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 290:
            r1 = "host.field.defaultPreset";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 301:
            r1 = "host.field.quotaAlerts";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 312:
            r1 = "host.field.contextMode";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 323:
            r1 = "host.field.outputVerbosity";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 334:
            r1 = "host.field.speedMode";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 345:
            r1 = "host.field.quickQuotaMode";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 356:
            r1 = "host.field.includeRuntimeContext";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 367:
            r1 = "host.field.personaSuffix";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 378:
            r1 = "host.field.personaPrefix";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 389:
            r1 = "host.field.includeHarnessIdentity";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 400:
            r1 = "host.field.maxActiveSubagents";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 411:
            r1 = "host.field.defaultPlacement";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 422:
            r1 = "modelSearch.fetchRef";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 433:
            r1 = "modelSearch.searchRef";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 444:
            r1 = "modelSearch.fetchUrl";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 455:
            r1 = "modelSearch.searchUrl";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 466:
            r1 = "modelSearch.fetchBilling";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 477:
            r1 = "modelSearch.searchBilling";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 488:
            r1 = "host.field.fetchProvider";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 499:
            r1 = "host.field.searchProvider";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 510:
            r1 = "host.field.preference";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 521:
            r1 = "host.field.enabled";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 532:
            r1 = "host.field.developerTools";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 543:
            r1 = "host.field.usage";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 554:
            r1 = "host.field.completion";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 565:
            r1 = "host.field.process";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 576:
            r1 = "host.field.purpose";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 587:
            r1 = "host.field.step";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 598:
            r1 = "host.field.version";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 609:
            r1 = "host.field.linkOpening";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 620:
            r1 = "host.field.performanceUsage";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 631:
            r1 = "host.field.collapseTiming";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 642:
            r1 = "host.field.transcriptView";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 653:
            r1 = "host.field.reasoningEffort";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 664:
            r1 = "host.field.model";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 675:
            r1 = "host.field.provider";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 686:
            r1 = "";
            r5 = r1;
            if (!(typeof r3 === "string")) { block = 710; continue; }
            r2 = r3.trim;
            r5 = Reflect.apply(r2, r3, []);
          case 710:
            if (!r5) { block = 852; continue; }
            r3 = r5.replace;
            r4 = " ";
            r2 = new RegExp("[_-]+", "g");
            r6 = Reflect.apply(r3, r5, [r2, r4]);
            r5 = r6.replace;
            r3 = "$1 $2";
            r2 = new RegExp("([a-z0-9])([A-Z])", "g");
            r3 = Reflect.apply(r5, r6, [r2, r3]);
            r2 = r3.trim;
            r5 = Reflect.apply(r2, r3, []);
            r3 = r5.split;
            r2 = new RegExp("\\s+", "");
            r5 = Reflect.apply(r3, r5, [r2]);
            r3 = r5.filter;
            r2 = globalThis;
            r2 = H.globalValue("Boolean");
            r5 = Reflect.apply(r3, r5, [r2]);
            r3 = r5.map;
            r2 = make29727(r0);
            r3 = Reflect.apply(r3, r5, [r2]);
            r2 = r3.join;
            r1 = Reflect.apply(r2, r3, [r4]);
          case 852:
            return r1;
        }
      }
    }, env);
  }

  // F18812 · choiceLabelText
  function make18812(env) {
    return H.capture(function choiceLabelText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arguments[1];
            r0 = void 0;
            if (!(r5 === r0)) { block = 16; continue; }
            r1 = env;
            r5 = r1[2];
          case 16:
            r2 = arg1;
            if (typeof r2 === "number") { block = 657; continue; }
            if (typeof r2 === "boolean") { block = 642; continue; }
            r1 = "";
            r4 = r1;
            if (!(typeof r2 === "string")) { block = 59; continue; }
            r3 = r2.trim;
            r4 = Reflect.apply(r3, r2, []);
          case 59:
            if (r4) { block = 64; continue; }
            return r1;
          case 64:
            switch (r4) {
              case "standard": block = 467; break;
              case "compact": block = 456; break;
              case "detailed": block = 445; break;
              case "verbose": block = 434; break;
              case "normal": block = 423; break;
              case "completion": block = 412; break;
              case "next-input": block = 401; break;
              case "sidebar": block = 390; break;
              case "new-tab": block = 379; break;
              case "done": block = 368; break;
              case "skipped": block = 357; break;
              case "percent": block = 346; break;
              case "auto": block = 335; break;
              case "account": block = 324; break;
              case "api-key": block = 313; break;
              case "fast": block = 302; break;
              case "default": block = 291; break;
              case "extended": block = 280; break;
              case "important": block = 269; break;
              case "dark": block = 258; break;
              case "light": block = 247; break;
              case "system": block = 236; break;
              case "inline": block = 225; break;
              case "ddg": block = 214; break;
              case "fs-quality-fetch": block = 203; break;
              case "low": block = 192; break;
              case "high": block = 181; break;
              case "max": block = 170; break;
              case "off": block = 159; break;
              case "enabled": block = 148; break;
              case "disabled": block = 137; break;
              case "queue": block = 126; break;
              case "steer": block = 115; break;
              case "read-only": block = 104; break;
              case "workspace-write": block = 93; break;
              case "danger-full-access": block = 82; break;
              default: block = 478;
            }
            continue;
          case 82:
            r3 = "host.choice.danger-full-access";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 93:
            r3 = "host.choice.workspace-write";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 104:
            r3 = "host.choice.read-only";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 115:
            r3 = "host.choice.steer";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 126:
            r3 = "host.choice.queue";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 137:
            r3 = "host.choice.disabled";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 148:
            r3 = "host.choice.enabled";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 159:
            r3 = "host.choice.off";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 170:
            r3 = "host.choice.max";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 181:
            r3 = "host.choice.high";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 192:
            r3 = "host.choice.low";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 203:
            r3 = "host.choice.fs-quality-fetch";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 214:
            r3 = "host.choice.ddg";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 225:
            r3 = "host.choice.inline";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 236:
            r3 = "host.choice.system";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 247:
            r3 = "host.choice.light";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 258:
            r3 = "host.choice.dark";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 269:
            r3 = "host.choice.important";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 280:
            r3 = "host.choice.extended";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 291:
            r3 = "host.choice.default";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 302:
            r3 = "host.choice.fast";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 313:
            r3 = "modelSearch.apiKey";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 324:
            r3 = "modelSearch.account";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 335:
            r3 = "host.choice.auto";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 346:
            r3 = "host.choice.percent";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 357:
            r3 = "host.choice.skipped";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 368:
            r3 = "host.choice.done";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 379:
            r3 = "host.choice.new-tab";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 390:
            r3 = "host.choice.sidebar";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 401:
            r3 = "host.choice.next-input";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 412:
            r3 = "host.choice.completion";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 423:
            r3 = "host.choice.normal";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 434:
            r3 = "host.choice.verbose";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 445:
            r3 = "host.choice.detailed";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 456:
            r3 = "host.choice.compact";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 467:
            r3 = "host.choice.standard";
            r3 = Reflect.apply(r5, r0, [r3]);
            return r3;
          case 478:
            r6 = r1;
            if (!(typeof r4 === "string")) { block = 498; continue; }
            r3 = r4.trim;
            r6 = Reflect.apply(r3, r4, []);
          case 498:
            if (!r6) { block = 640; continue; }
            r4 = r6.replace;
            r5 = " ";
            r3 = new RegExp("[_-]+", "g");
            r7 = Reflect.apply(r4, r6, [r3, r5]);
            r6 = r7.replace;
            r4 = "$1 $2";
            r3 = new RegExp("([a-z0-9])([A-Z])", "g");
            r4 = Reflect.apply(r6, r7, [r3, r4]);
            r3 = r4.trim;
            r6 = Reflect.apply(r3, r4, []);
            r4 = r6.split;
            r3 = new RegExp("\\s+", "");
            r6 = Reflect.apply(r4, r6, [r3]);
            r4 = r6.filter;
            r3 = globalThis;
            r3 = H.globalValue("Boolean");
            r6 = Reflect.apply(r4, r6, [r3]);
            r4 = r6.map;
            r3 = make29727(r0);
            r4 = Reflect.apply(r4, r6, [r3]);
            r3 = r4.join;
            r1 = Reflect.apply(r3, r4, [r5]);
          case 640:
            return r1;
          case 642:
            r1 = globalThis;
            r1 = H.globalValue("String");
            r1 = Reflect.apply(r1, r0, [r2]);
            return r1;
          case 657:
            r1 = globalThis;
            r1 = H.globalValue("String");
            r1 = Reflect.apply(r1, r0, [r2]);
            return r1;
        }
      }
    }, env);
  }

  // F18813 · fieldMetaOf
  function make18813(env) {
    return H.capture(function fieldMetaOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r4 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = {};
              r1 = globalThis;
              r7 = H.globalValue("Array");
              r3 = r7.isArray;
              r1 = null;
              r8 = r2 == r1;
              r1 = void 0;
              if (r8) { block = 41; continue; }
              r1 = r2.fields;
            case 41:
              handler = -1;
              r1 = Reflect.apply(r3, r7, [r1]);
              if (r1) { block = 55; continue; }
              r1 = [];
              block = 61; continue;
            case 55:
              handler = -1;
              r1 = r2.fields;
            case 61:
              handler = -1;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "";
            case 71:
              handler = -1;
              r7 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 167; continue; }
              handler = 160;
              r6 = r7;
              if (!r7) { block = 158; continue; }
              r7 = r6;
              if (!(typeof r7 === "object")) { block = 158; continue; }
              r7 = r6;
              r8 = r7.key;
              r7 = r1;
              if (!(typeof r8 === "string")) { block = 138; continue; }
              r8 = r6;
              r9 = r8.key;
              r8 = r9.trim;
              r7 = Reflect.apply(r8, r9, []);
            case 138:
              handler = 160;
              r5 = r7;
              if (r7) { block = 146; continue; }
              block = 71; continue;
            case 146:
              handler = 160;
              r8 = r5;
              r7 = r6;
              r0[r8] = r7;
              block = 71; continue;
            case 158:
              handler = 160;
              block = 71; continue;
            case 160:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 167:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F18814 · webProviderChoices
  function make18814(env) {
    return H.capture(function webProviderChoices(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = arguments[3];
            r2 = void 0;
            if (!(r7 === r2)) { block = 16; continue; }
            r7 = r4[2];
          case 16:
            r5 = arguments[4];
            if (!(r5 === r2)) { block = 46; continue; }
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[3];
            r4 = Reflect.apply(r6, r2, [r4]);
            r5 = r4.SOURCE_LANGUAGE;
          case 46:
            r4 = H.scope(env);
            r9 = arg1;
            r8 = arg2;
            r4[0] = r5;
            r5 = "web-deepseek-api";
            if (!(r9 === r5)) { block = 95; continue; }
            r5 = "searchBilling";
            if (r8 === r5) { block = 230; continue; }
            r5 = "fetchBilling";
            if (r8 === r5) { block = 230; continue; }
          case 95:
            r5 = arg3;
            if (!r5) { block = 228; continue; }
            r6 = "web";
            if (!(r9 === r6)) { block = 228; continue; }
            r6 = "searchProvider";
            if (r8 === r6) { block = 132; continue; }
            r9 = "fetchProvider";
            if (!(r8 === r9)) { block = 228; continue; }
          case 132:
            if (r8 === r6) { block = 144; continue; }
            r8 = r5.fetch;
            block = 150; continue;
          case 144:
            r8 = r5.search;
          case 150:
            r6 = {value: "", label: null};
            r5 = "modelSearch.auto";
            r5 = Reflect.apply(r7, r2, [r5]);
            r6.label = r5;
            r5 = [];
            r5[0] = r6;
            r6 = r8.map;
            r4 = make29728(r4);
            r11 = Reflect.apply(r6, r8, [r4]);
            r0 = 1;
            r12 = r5;
            r10 = r0;
            r1 = H.append(r12, r11, r10);
            r4 = r5.length;
            r3 = r4 > r0;
            r4 = void 0;
            if (!r3) { block = 226; continue; }
            r4 = r5;
          case 226:
            return r4;
          case 228:
            return r2;
          case 230:
            r5 = {value: "auto", label: null};
            r4 = "modelSearch.auto";
            r4 = Reflect.apply(r7, r2, [r4]);
            r5.label = r4;
            r4 = [];
            r4[0] = r5;
            r5 = {value: "account", label: null};
            r6 = "modelSearch.account";
            r6 = Reflect.apply(r7, r2, [r6]);
            r5.label = r6;
            r4[1] = r5;
            r5 = {value: "api-key", label: null};
            r6 = "modelSearch.apiKey";
            r6 = Reflect.apply(r7, r2, [r6]);
            r5.label = r6;
            r4[2] = r5;
            return r4;
        }
      }
    }, env);
  }

  // F18815 · webCredentialSlots
  function make18815(env) {
    return H.capture(function webCredentialSlots(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r6 = arg2;
              r5 = void 0;
              r8 = void 0;
              r7 = void 0;
              r4 = null;
              r0 = r2 == r4;
              r1 = void 0;
              if (r0) { block = 29; continue; }
              r1 = r2.ns;
            case 29:
              handler = -1;
              r0 = "web-deepseek-api";
              if (!(r1 === r0)) { block = 367; continue; }
              r0 = globalThis;
              r1 = H.globalValue("Map");
              r3 = void 0;
              r16 = r3;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r3;
              r9 = H.globalValue("Array");
              r3 = r9.isArray;
              r0 = r2.credentialRefs;
              r0 = Reflect.apply(r3, r9, [r0]);
              if (r0) { block = 96; continue; }
              r0 = [];
              block = 102; continue;
            case 96:
              handler = -1;
              r0 = r2.credentialRefs;
            case 102:
              handler = -1;
              r3 = r0;
              r2 = H.begin(r3);
              r0 = "DEEPSEEK_API_KEY";
            case 114:
              handler = -1;
              r9 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r5) { block = 343; continue; }
              handler = 336;
              r8 = r9;
              if (!r9) { block = 160; continue; }
              r9 = r8;
              r9 = r9.field;
              if (!r9) { block = 160; continue; }
              r9 = r8;
              r9 = r9.ref;
              if (r9) { block = 162; continue; }
            case 160:
              handler = 336;
              block = 114; continue;
            case 162:
              handler = 336;
              r10 = r1.get;
              r9 = r8;
              r9 = r9.ref;
              r10 = Reflect.apply(r10, r1, [r9]);
              if (!(r10 == r4)) { block = 217; continue; }
              r9 = {fields: null, ref: null, changed: false};
              r11 = [];
              r9.fields = r11;
              r11 = r8;
              r11 = r11.ref;
              r9.ref = r11;
              r10 = r9;
            case 217:
              handler = 336;
              r7 = r10;
              r12 = r10.fields;
              r11 = r12.push;
              r9 = r8;
              r9 = r9.field;
              r9 = Reflect.apply(r11, r12, [r9]);
              r9 = r10.changed;
              if (r9) { block = 309; continue; }
              r9 = r8;
              r9 = r9.field;
              r12 = r6[r9];
              r9 = r12 == r4;
              r11 = void 0;
              if (r9) { block = 285; continue; }
              r9 = r12.trim;
              r11 = Reflect.apply(r9, r12, []);
            case 285:
              handler = 336;
              if (r11) { block = 291; continue; }
              r11 = r0;
            case 291:
              handler = 336;
              r9 = r8;
              r9 = r9.ref;
              r9 = r11 !== r9;
              r10.changed = r9;
            case 309:
              handler = 336;
              r11 = r1.set;
              r9 = r8;
              r10 = r9.ref;
              r9 = r7;
              r9 = Reflect.apply(r11, r1, [r10, r9]);
              block = 114; continue;
            case 336:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 343:
              handler = -1;
              r0 = r1.values;
              r14 = Reflect.apply(r0, r1, []);
              r0 = [];
              r13 = 0;
              r15 = r0;
              r1 = H.append(r15, r14, r13);
              return r0;
            case 367:
              handler = -1;
              r0 = [];
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F18816 · webSettingHint
  function make18816(env) {
    return H.capture(function webSettingHint(arg1) {
      var r0, r1, r2;
      r0 = "";
      r2 = "web-deepseek-api";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r0 = "modelSearch.credentialsHint";
      }
      return r0;
    }, env);
  }

  // F18817 · fieldChoices
  function make18817(env) {
    return H.capture(function fieldChoices(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r1 = void 0;
      r4 = void 0;
      if (r3) {
        r6 = r3.type;
        r5 = "enum";
        r4 = void 0;
        if (!(!(r6 === r5))) {
          r5 = globalThis;
          r7 = H.globalValue("Array");
          r6 = r7.isArray;
          r5 = r3.options;
          r5 = Reflect.apply(r6, r7, [r5]);
          r4 = void 0;
          if (r5) {
            r6 = r3.options;
            r5 = r6.map;
            r3 = make29729(r1);
            r4 = Reflect.apply(r5, r6, [r3]);
          }
        }
      }
      r2 = null;
      if (!(!(r4 == r2))) {
        r4 = arg2;
      }
      r3 = globalThis;
      r5 = H.globalValue("Array");
      r3 = r5.isArray;
      r3 = Reflect.apply(r3, r5, [r4]);
      if (r3) {
        r3 = r4.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r7 = arg3;
          r3 = r4.slice;
          r4 = Reflect.apply(r3, r4, []);
          r5 = "";
          r6 = r5;
          if (!(!(typeof r7 === "string"))) {
            r3 = r7.trim;
            r6 = Reflect.apply(r3, r7, []);
          }
          r3 = H.scope(env);
          r3[0] = r6;
          if (!(r6 === r5)) {
            r5 = r4.some;
            r3 = make29730(r3);
            r3 = Reflect.apply(r5, r4, [r3]);
            if (!(r3)) {
              r5 = r4.unshift;
              r3 = {value: null};
              r3.value = r6;
              r3 = Reflect.apply(r5, r4, [r3]);
            }
          }
          r3 = r4.length;
          r0 = 2;
          r2 = r3 >= r0;
          r3 = void 0;
          if (r2) {
            r3 = r4;
          }
          return r3;
        }
      }
      return r1;
    }, env);
  }

  // F18818 · mergeModelCatalog
  function make18818(env) {
    return H.capture(function mergeModelCatalog(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r4 = arg1;
              r6 = void 0;
              r8 = void 0;
              r7 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r0 = Reflect.apply(r0, r2, [r4]);
              if (r0) { block = 39; continue; }
              r2 = [];
              block = 54; continue;
            case 39:
              handler = -1;
              r3 = r4.filter;
              r0 = make29731(r6);
              r2 = Reflect.apply(r3, r4, [r0]);
            case 54:
              handler = -1;
              r0 = arg2;
              r5 = H.globalValue("Set");
              r4 = r2.map;
              r3 = make29732(r6);
              r16 = Reflect.apply(r4, r2, [r3]);
              r4 = void 0;
              r17 = r4;
              r3 = Reflect.construct(r5, [r16]);
              r5 = H.isObject(r3) ? r3 : r4;
              r3 = [];
              r4 = H.globalValue("Array");
              r1 = r4.isArray;
              r1 = Reflect.apply(r1, r4, [r0]);
              r4 = r2;
              if (r1) { block = 123; continue; }
              r0 = [];
            case 123:
              handler = -1;
              r2 = r0;
              r1 = H.begin(r2);
              r0 = "";
            case 133:
              handler = -1;
              r10 = r2;
              step = H.next(r1); if (step) { r11 = step.value; } else { r1 = r11 = void 0; };
              r10 = r1;
              if (r10 === r6) { block = 301; continue; }
              handler = 294;
              r8 = r11;
              r10 = r0;
              if (!r11) { block = 195; continue; }
              r11 = r8;
              r11 = r11.provider;
              r10 = r0;
              if (!(typeof r11 === "string")) { block = 195; continue; }
              r11 = r8;
              r12 = r11.provider;
              r11 = r12.trim;
              r10 = Reflect.apply(r11, r12, []);
            case 195:
              handler = 294;
              r7 = r10;
              if (!r10) { block = 289; continue; }
              r11 = r5.has;
              r10 = r7;
              r10 = Reflect.apply(r11, r5, [r10]);
              if (r10) { block = 289; continue; }
              r10 = r5.add;
              r12 = r7;
              r10 = Reflect.apply(r10, r5, [r12]);
              r11 = r3.push;
              r10 = {provider: null, displayName: null, models: null};
              r10.provider = r12;
              r13 = r9[13];
              r12 = r8;
              r12 = Reflect.apply(r13, r6, [r12]);
              if (r12) { block = 267; continue; }
              r12 = r7;
            case 267:
              handler = 294;
              r10.displayName = r12;
              r12 = [];
              r10.models = r12;
              r10 = Reflect.apply(r11, r3, [r10]);
              block = 133; continue;
            case 289:
              handler = 294;
              block = 133; continue;
            case 294:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 301:
              handler = -1;
              r1 = r3.length;
              r2 = 0;
              r0 = r4;
              if (!(r1 > r2)) { block = 344; continue; }
              r1 = [];
              r16 = r1;
              r15 = r4;
              r14 = 0;
              r14 = H.append(r16, r15, r14);
              r16 = r1;
              r15 = r3;
              r2 = H.append(r16, r15, r14);
              r0 = r1;
            case 344:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F18819 · providerLabel
  function make18819(env) {
    return H.capture(function providerLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = "";
      if (!(r2)) {
        return r1;
      }
      r3 = r2.displayName;
      r0 = r1;
      if (!(!(typeof r3 === "string"))) {
        r4 = r2.displayName;
        r3 = r4.trim;
        r0 = Reflect.apply(r3, r4, []);
      }
      if (!(r0)) {
        r3 = r2.provider;
        if (!(!(typeof r3 === "string"))) {
          r1 = r2.provider;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F18820 · activeProvider
  function make18820(env) {
    return H.capture(function activeProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Array");
      r1 = r2.isArray;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r2 = r3.find;
      r1 = make29733(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F18821 · activeProviderLabel
  function make18821(env) {
    return H.capture(function activeProviderLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r4 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r1 = r3.isArray;
      r1 = Reflect.apply(r1, r3, [r4]);
      r5 = void 0;
      if (r1) {
        r3 = r4.find;
        r1 = make29733(r0);
        r5 = Reflect.apply(r3, r4, [r1]);
      }
      if (!(r5)) {
        r1 = "devices.host.providerNone";
        r1 = Reflect.apply(r2, r0, [r1]);
      } else {
        r4 = "";
        r2 = r4;
        if (r5) {
          r6 = r5.displayName;
          r3 = r4;
          if (!(!(typeof r6 === "string"))) {
            r7 = r5.displayName;
            r6 = r7.trim;
            r3 = Reflect.apply(r6, r7, []);
          }
          if (!(r3)) {
            r6 = r5.provider;
            if (!(!(typeof r6 === "string"))) {
              r4 = r5.provider;
            }
            r3 = r4;
          }
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F18822 · modelSummary
  function make18822(env) {
    return H.capture(function modelSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = arg1;
            if (!r0) { block = 103; continue; }
            if (!(typeof r0 === "object")) { block = 103; continue; }
            r1 = r0.provider;
            r4 = "";
            r3 = r4;
            if (!(typeof r1 === "string")) { block = 39; continue; }
            r3 = r0.provider;
          case 39:
            r1 = r0.model;
            r2 = r4;
            if (!(typeof r1 === "string")) { block = 60; continue; }
            r2 = r0.model;
          case 60:
            if (!r3) { block = 66; continue; }
            if (r2) { block = 77; continue; }
          case 66:
            r0 = r2;
            if (r0) { block = 75; continue; }
            r0 = r3;
          case 75:
            return r0;
          case 77:
            r0 = globalThis;
            r0 = H.globalValue("HermesInternal");
            r1 = r0.concat;
            r0 = " · ";
            r0 = Reflect.apply(r1, r4, [r3, r0, r2]);
            return r0;
          case 103:
            r0 = "";
            return r0;
        }
      }
    }, env);
  }

  // F18823 · findNamespace
  function make18823(env) {
    return H.capture(function findNamespace(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = H.scope(env);
            r2 = arg1;
            r3 = arg2;
            r1[0] = r3;
            if (!r2) { block = 43; continue; }
            r3 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r3 = r2.namespaces;
            r3 = Reflect.apply(r4, r5, [r3]);
            if (r3) { block = 47; continue; }
          case 43:
            r0 = void 0;
            return r0;
          case 47:
            r3 = r2.namespaces;
            r2 = r3.find;
            r1 = make29734(r1);
            r1 = Reflect.apply(r2, r3, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F18824 · hostSettingsSummary
  function make18824(env) {
    return H.capture(function hostSettingsSummary(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arguments[2];
            r1 = void 0;
            if (!(r4 === r1)) { block = 16; continue; }
            r4 = r3[2];
          case 16:
            r5 = arg1;
            if (!r5) { block = 37; continue; }
            r6 = r5.hasDocument;
            r2 = false;
            if (r6 === r2) { block = 304; continue; }
          case 37:
            r9 = arg2;
            r7 = globalThis;
            r8 = H.globalValue("Array");
            r6 = r8.isArray;
            r6 = Reflect.apply(r6, r8, [r9]);
            r12 = void 0;
            if (!r6) { block = 78; continue; }
            r8 = r9.find;
            r6 = make29733(r1);
            r12 = Reflect.apply(r8, r9, [r6]);
          case 78:
            r9 = [];
            if (!r12) { block = 164; continue; }
            r8 = r9.push;
            r11 = "";
            r6 = r11;
            if (!r12) { block = 159; continue; }
            r13 = r12.displayName;
            r10 = r11;
            if (!(typeof r13 === "string")) { block = 132; continue; }
            r14 = r12.displayName;
            r13 = r14.trim;
            r10 = Reflect.apply(r13, r14, []);
          case 132:
            if (r10) { block = 156; continue; }
            r13 = r12.provider;
            if (!(typeof r13 === "string")) { block = 153; continue; }
            r11 = r12.provider;
          case 153:
            r10 = r11;
          case 156:
            r6 = r10;
          case 159:
            r6 = Reflect.apply(r8, r9, [r6]);
          case 164:
            r6 = r9.length;
            r0 = 0;
            if (r6 === r0) { block = 191; continue; }
            r8 = r9.join;
            r6 = " · ";
            r6 = Reflect.apply(r8, r9, [r6]);
            return r6;
          case 191:
            r6 = 0;
            if (!r5) { block = 234; continue; }
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r7 = r5.namespaces;
            r7 = Reflect.apply(r8, r9, [r7]);
            r6 = 0;
            if (!r7) { block = 234; continue; }
            r5 = r5.namespaces;
            r6 = r5.length;
          case 234:
            if (r6 > r0) { block = 282; continue; }
            r5 = r3[4];
            if (typeof r5 === "function") { block = 260; continue; }
            r16 = "Trying to call a non-function";
            r5 = H.invalid(r16);
          case 260:
            r7 = r4;
            if (!(r4 === r1)) { block = 271; continue; }
            r7 = r3[2];
          case 271:
            r5 = "devices.host.unavailable";
            r5 = Reflect.apply(r7, r1, [r5]);
            block = 302; continue;
          case 282:
            r7 = {count: null};
            r7.count = r6;
            r6 = "devices.host.itemCount";
            r5 = Reflect.apply(r4, r1, [r6, r7]);
          case 302:
            return r5;
          case 304:
            r5 = r3[5];
            if (typeof r5 === "function") { block = 326; continue; }
            r16 = "Trying to call a non-function";
            r5 = H.invalid(r16);
          case 326:
            if (!(r4 === r1)) { block = 334; continue; }
            r4 = r3[2];
          case 334:
            r3 = "devices.host.noDocument";
            r3 = Reflect.apply(r4, r1, [r3]);
            return r3;
        }
      }
    }, env);
  }

  // F18825 · hostSettingsErrorText
  function make18825(env) {
    return H.capture(function hostSettingsErrorText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = r3[2];
      }
      r4 = arg1;
      r6 = "";
      r5 = r6;
      if (r4) {
        r1 = r4.code;
        r5 = r6;
        if (!(!(typeof r1 === "string"))) {
          r5 = r4.code;
        }
      }
      r1 = "bad-request";
      if (!(r5 === r1)) {
        r1 = "unauthorized";
        if (!(r5 === r1)) {
          r1 = r6;
          if (r4) {
            r5 = r4.message;
            r1 = r6;
            if (!(!(typeof r5 === "string"))) {
              r5 = r4.message;
              r4 = r5.trim;
              r1 = Reflect.apply(r4, r5, []);
            }
          }
          if (!(r1)) {
            r4 = r3[4];
            if (!(typeof r4 === "function")) {
              r7 = "Trying to call a non-function";
              r4 = H.invalid(r7);
            }
            r4 = r2;
            if (!(!(r4 === r0))) {
              r4 = r3[2];
            }
            r3 = "devices.host.unavailable";
            r1 = Reflect.apply(r4, r0, [r3]);
          }
          return r1;
        }
        r1 = "devices.host.error.unauthorized";
        r1 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      r1 = "devices.host.error.badRequest";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18826 · isPrimitiveSettingValue
  function make18826(env) {
    return H.capture(function isPrimitiveSettingValue(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = null;
      r0 = r2 === r0;
      if (!(r0)) {
        r0 = typeof r2 === "string";
      }
      if (!(r0)) {
        r0 = typeof r2 === "number";
      }
      if (!(r0)) {
        r0 = typeof r2 === "boolean";
      }
      return r0;
    }, env);
  }

  // F18827 · isEditableNamespace
  function make18827(env) {
    return H.capture(function isEditableNamespace(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      if (r5) {
        if (!(!(typeof r5 === "object"))) {
          r6 = r5.value;
          if (r6) {
            if (!(!(typeof r6 === "object"))) {
              r3 = globalThis;
              r4 = H.globalValue("Array");
              r2 = r4.isArray;
              r2 = Reflect.apply(r2, r4, [r6]);
              if (!(r2)) {
                r2 = H.scope(null);
                r2[0] = r6;
                r4 = H.globalValue("Object");
                r3 = r4.keys;
                r4 = Reflect.apply(r3, r4, [r6]);
                r3 = r4.length;
                r0 = 0;
                if (!(r3 === r0)) {
                  r3 = env;
                  r6 = r4.length;
                  r1 = r3[14];
                  if (!(r6 > r1)) {
                    r3 = r3[12];
                    r1 = void 0;
                    r3 = Reflect.apply(r3, r1, [r5]);
                    r2[1] = r3;
                    r3 = r4.every;
                    r2 = make29735(r2);
                    r2 = Reflect.apply(r3, r4, [r2]);
                    return r2;
                  }
                }
                r1 = false;
                return r1;
              }
            }
          }
          r1 = false;
          return r1;
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F18828 · settingFieldKeys
  function make18828(env) {
    return H.capture(function settingFieldKeys(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r4 = false;
      if (r3) {
        r4 = false;
        if (!(!(typeof r3 === "object"))) {
          r8 = r3.value;
          r4 = false;
          if (r8) {
            r4 = false;
            if (!(!(typeof r8 === "object"))) {
              r6 = globalThis;
              r7 = H.globalValue("Array");
              r5 = r7.isArray;
              r5 = Reflect.apply(r5, r7, [r8]);
              r4 = false;
              if (!(r5)) {
                r5 = H.scope(null);
                r5[0] = r8;
                r7 = H.globalValue("Object");
                r6 = r7.keys;
                r7 = Reflect.apply(r6, r7, [r8]);
                r6 = r7.length;
                r0 = 0;
                r4 = false;
                if (!(r6 === r0)) {
                  r6 = env;
                  r8 = r7.length;
                  r2 = r6[14];
                  r2 = r8 > r2;
                  r4 = false;
                  if (!(r2)) {
                    r6 = r6[12];
                    r2 = void 0;
                    r6 = Reflect.apply(r6, r2, [r3]);
                    r5[1] = r6;
                    r6 = r7.every;
                    r5 = make29735(r5);
                    r4 = Reflect.apply(r6, r7, [r5]);
                  }
                }
              }
            }
          }
        }
      }
      if (!(r4)) {
        r4 = [];
        return r4;
      }
      r4 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.keys;
      r3 = r3.value;
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F18829 · isAutoManagedField
  function make18829(env) {
    return H.capture(function isAutoManagedField(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r5 = "";
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r5 = Reflect.apply(r1, r2, []);
      }
      r1 = H.scope(null);
      r1[0] = r5;
      if (!(r5)) {
        r0 = false;
        return r0;
      }
      r2 = env;
      r4 = r2[17];
      r3 = r4.has;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(r3)) {
        r3 = r2[16];
        r2 = r3.some;
        r1 = make29736(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F18830 · visibleSettingFields
  function make18830(env) {
    return H.capture(function visibleSettingFields(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = arg1;
      r5 = false;
      if (r4) {
        r5 = false;
        if (!(!(typeof r4 === "object"))) {
          r9 = r4.value;
          r5 = false;
          if (r9) {
            r5 = false;
            if (!(!(typeof r9 === "object"))) {
              r7 = globalThis;
              r8 = H.globalValue("Array");
              r6 = r8.isArray;
              r6 = Reflect.apply(r6, r8, [r9]);
              r5 = false;
              if (!(r6)) {
                r6 = H.scope(null);
                r6[0] = r9;
                r8 = H.globalValue("Object");
                r7 = r8.keys;
                r8 = Reflect.apply(r7, r8, [r9]);
                r7 = r8.length;
                r0 = 0;
                r5 = false;
                if (!(r7 === r0)) {
                  r7 = r8.length;
                  r2 = r3[14];
                  r2 = r7 > r2;
                  r5 = false;
                  if (!(r2)) {
                    r7 = r3[12];
                    r2 = void 0;
                    r7 = Reflect.apply(r7, r2, [r4]);
                    r6[1] = r7;
                    r7 = r8.every;
                    r6 = make29735(r6);
                    r5 = Reflect.apply(r7, r8, [r6]);
                  }
                }
              }
            }
          }
        }
      }
      if (!(r5)) {
        r5 = [];
      } else {
        r6 = globalThis;
        r7 = H.globalValue("Object");
        r6 = r7.keys;
        r4 = r4.value;
        r5 = Reflect.apply(r6, r7, [r4]);
      }
      r4 = r5.filter;
      r3 = make29737(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F18831 · isLocaleField
  function make18831(env) {
    return H.capture(function isLocaleField(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r4 = r2[19];
      r3 = arg1;
      r0 = r3 === r4;
      if (r0) {
        r3 = arg2;
        r2 = r2[20];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F18832 · stepperRange
  function make18832(env) {
    return H.capture(function stepperRange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      if (r3) {
        r5 = r3.type;
        r4 = "number";
        if (!(!(r5 === r4))) {
          r7 = r3.min;
          r6 = r3.max;
          if (!(!(typeof r7 === "number"))) {
            if (!(!(typeof r6 === "number"))) {
              r4 = globalThis;
              r8 = H.globalValue("Number");
              r5 = r8.isFinite;
              r5 = Reflect.apply(r5, r8, [r7]);
              if (r5) {
                r8 = H.globalValue("Number");
                r5 = r8.isFinite;
                r5 = Reflect.apply(r5, r8, [r6]);
                if (r5) {
                  if (!(r6 <= r7)) {
                    r8 = r3.step;
                    r0 = 1;
                    r5 = r0;
                    if (!(!(typeof r8 === "number"))) {
                      r9 = H.globalValue("Number");
                      r8 = r9.isFinite;
                      r4 = r3.step;
                      r4 = Reflect.apply(r8, r9, [r4]);
                      r5 = r0;
                      if (r4) {
                        r4 = r3.step;
                        r1 = 0;
                        r2 = r4 > r1;
                        r5 = r0;
                        if (r2) {
                          r5 = r3.step;
                        }
                      }
                    }
                    r3 = env;
                    r4 = r6 - r7;
                    r2 = r3[15];
                    r3 = void 0;
                    if (!(!(r4 <= r2))) {
                      r4 = {min: null, max: null, step: null};
                      r4.min = r7;
                      r4.max = r6;
                      r4.step = r5;
                      r3 = r4;
                    }
                    return r3;
                  }
                }
              }
              r2 = void 0;
              return r2;
            }
          }
          r2 = void 0;
          return r2;
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F18833 · settingText
  function make18833(env) {
    return H.capture(function settingText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = "";
      r0 = null;
      r1 = r2;
      if (!(r3 === r0)) {
        r0 = void 0;
        r1 = r2;
        if (!(r3 === r0)) {
          r2 = globalThis;
          r2 = H.globalValue("String");
          r1 = Reflect.apply(r2, r0, [r3]);
        }
      }
      return r1;
    }, env);
  }

  // F18834 · mapEntryKey
  function make18834(env) {
    return H.capture(function mapEntryKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r5 = void 0;
              r1 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = null;
              r2 = r0 == r2;
              r8 = void 0;
              if (r2) { block = 27; continue; }
              r8 = r0.value;
            case 27:
              handler = -1;
              if (!r8) { block = 492; continue; }
              if (!(typeof r8 === "object")) { block = 492; continue; }
              r4 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r0 = Reflect.apply(r0, r2, [r8]);
              if (r0) { block = 492; continue; }
              r3 = arg2;
              r9 = r8[r3];
              if (!r9) { block = 486; continue; }
              if (!(typeof r9 === "object")) { block = 486; continue; }
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r0 = Reflect.apply(r0, r2, [r9]);
              if (r0) { block = 486; continue; }
              r2 = H.globalValue("Object");
              r0 = r2.keys;
              r0 = Reflect.apply(r0, r2, [r9]);
              r9 = r0.length;
              r2 = 0;
              if (r9 === r2) { block = 480; continue; }
              r2 = env;
              r10 = r2[22];
              r9 = r10;
              r2 = H.begin(r9);
            case 151:
              handler = -1;
              r10 = r9;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r11 = r2;
              if (r11 === r5) { block = 249; continue; }
              handler = 242;
              r10 = r8[r10];
              r1 = r10;
              if (!(typeof r10 === "string")) { block = 220; continue; }
              r11 = r1;
              r10 = r11.trim;
              r10 = Reflect.apply(r10, r11, []);
              if (!r10) { block = 220; continue; }
              r11 = r0.includes;
              r12 = r1;
              r10 = r12.trim;
              r10 = Reflect.apply(r10, r12, []);
              r10 = Reflect.apply(r11, r0, [r10]);
              if (r10) { block = 222; continue; }
            case 220:
              handler = 242;
              block = 151; continue;
            case 222:
              handler = 242;
              r9 = r1;
              r1 = r9.trim;
              r1 = Reflect.apply(r1, r9, []);
              handler = -1;
              r9 = r2;
              H.close(r9, false);
              return r1;
            case 242:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 249:
              handler = -1;
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r8 = Reflect.apply(r1, r2, [r8]);
              r1 = r8;
              r2 = H.begin(r1);
            case 271:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r5) { block = 474; continue; }
              handler = 467;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r5;
              r10 = void 0;
              if (r9) { block = 316; continue; }
              r10 = r12;
            case 316:
              handler = 467;
              r7 = r10;
              r10 = void 0;
              if (r9) { block = 349; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r5;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 349; continue; }
              r10 = r12;
              r9 = r11;
            case 349:
              handler = 467;
              r6 = r10;
              if (r9) { block = 358; continue; }
              H.close(r8, false);
            case 358:
              handler = 467;
              r8 = r7;
              if (r8 === r3) { block = 462; continue; }
              r8 = r6;
              if (!r8) { block = 462; continue; }
              r8 = r6;
              if (!(typeof r8 === "object")) { block = 462; continue; }
              r10 = H.globalValue("Array");
              r9 = r10.isArray;
              r8 = r6;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (r8) { block = 462; continue; }
              r8 = H.globalValue("Object");
              r8 = r8.prototype;
              r10 = r8.hasOwnProperty;
              r8 = r10.call;
              r9 = r6;
              if (r8 === Function.prototype.call) { block = 441; continue; }
              r8 = Reflect.apply(r8, r10, [r9, r3]);
              block = 446; continue;
            case 441:
              handler = 467;
              r8 = Reflect.apply(r10, r9, [r3]);
            case 446:
              handler = 467;
              if (r8) { block = 454; continue; }
              block = 271; continue;
            case 454:
              handler = -1;
              r8 = r2;
              H.close(r8, false);
              return r3;
            case 462:
              handler = 467;
              block = 271; continue;
            case 467:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 474:
              handler = -1;
              r0 = r0[0];
              return r0;
            case 480:
              handler = -1;
              r0 = "";
              return r0;
            case 486:
              handler = -1;
              r0 = "";
              return r0;
            case 492:
              handler = -1;
              r0 = "";
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F18835 · mapPointerChoices
  function make18835(env) {
    return H.capture(function mapPointerChoices(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = null;
      r2 = r3 == r1;
      r1 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r3.value;
      }
      if (r5) {
        if (!(!(typeof r5 === "object"))) {
          r3 = globalThis;
          r6 = H.globalValue("Array");
          r4 = r6.isArray;
          r4 = Reflect.apply(r4, r6, [r5]);
          if (!(r4)) {
            r4 = arg2;
            r5 = r5[r4];
            if (r5) {
              if (!(!(typeof r5 === "object"))) {
                r6 = H.globalValue("Array");
                r4 = r6.isArray;
                r4 = Reflect.apply(r4, r6, [r5]);
                if (!(r4)) {
                  r4 = H.globalValue("Object");
                  r3 = r4.keys;
                  r5 = Reflect.apply(r3, r4, [r5]);
                  r4 = r5.filter;
                  r3 = make29738(r1);
                  r4 = Reflect.apply(r4, r5, [r3]);
                  r3 = r4.length;
                  r0 = 0;
                  r2 = r3 > r0;
                  r3 = void 0;
                  if (r2) {
                    r3 = r4;
                  }
                  return r3;
                }
              }
            }
            return r1;
          }
        }
      }
      return r1;
    }, env);
  }

  // F18836 · mapPointerTarget
  function make18836(env) {
    return H.capture(function mapPointerTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg1;
              r5 = void 0;
              r6 = void 0;
              if (!r7) { block = 280; continue; }
              if (!(typeof r7 === "object")) { block = 280; continue; }
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r7]);
              if (r1) { block = 280; continue; }
              r1 = env;
              r4 = H.scope(null);
              r4[0] = r7;
              r3 = r1[22];
              r2 = r3.map;
              r1 = make29739(r4);
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.filter;
              r1 = make29740(r5);
              r1 = Reflect.apply(r2, r3, [r1]);
              r4[1] = r1;
              r1 = r1.length;
              r3 = 0;
              if (r1 === r3) { block = 274; continue; }
              r2 = make29741(r4);
              r1 = H.globalValue("Object");
              r0 = r1.entries;
              r7 = Reflect.apply(r0, r1, [r7]);
              r0 = r7;
              r1 = H.begin(r0);
            case 137:
              handler = -1;
              r7 = r0;
              step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
              r7 = r1;
              if (r7 === r5) { block = 268; continue; }
              handler = 261;
              r10 = r8;
              r7 = H.begin(r10);
              r8 = r10;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r8 = r7;
              r8 = r8 === r5;
              r9 = void 0;
              if (r8) { block = 179; continue; }
              r9 = r11;
            case 179:
              handler = 261;
              r4[2] = r9;
              r9 = void 0;
              if (r8) { block = 213; continue; }
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              r10 = r10 === r5;
              r9 = void 0;
              r8 = r10;
              if (r10) { block = 213; continue; }
              r9 = r11;
              r8 = r10;
            case 213:
              handler = 261;
              r4[3] = r9;
              if (r8) { block = 223; continue; }
              H.close(r7, false);
            case 223:
              handler = 261;
              r7 = Reflect.apply(r2, r5, []);
              r6 = r7;
              if (r7 === r3) { block = 259; continue; }
              r7 = r6;
              if (r7) { block = 242; continue; }
              block = 137; continue;
            case 242:
              handler = 261;
              r7 = r6;
              r7 = r7.v;
              handler = -1;
              r8 = r1;
              H.close(r8, false);
              return r7;
            case 259:
              handler = 261;
              block = 137; continue;
            case 261:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 268:
              handler = -1;
              r0 = "";
              return r0;
            case 274:
              handler = -1;
              r0 = "";
              return r0;
            case 280:
              handler = -1;
              r0 = "";
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F18837 · coerceSettingText
  function make18837(env) {
    return H.capture(function coerceSettingText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arguments[2];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = env;
        r3 = r1[2];
      }
      r2 = arg2;
      r1 = "";
      r4 = r1;
      if (!(!(typeof r2 === "string"))) {
        r4 = r2;
      }
      r2 = arg1;
      if (!(typeof r2 === "number")) {
        if (!(typeof r2 === "boolean")) {
          r5 = null;
          if (!(r2 === r5)) {
            if (!(r2 === r0)) {
              r2 = {ok: true, value: null};
              r2.value = r4;
              return r2;
            }
          }
          r5 = null;
          if (!(r4 === r1)) {
            r5 = r4;
          }
          r2 = {ok: true, value: null};
          r2.value = r5;
          return r2;
        }
        r2 = r4.trim;
        r5 = Reflect.apply(r2, r4, []);
        r2 = r5.toLowerCase;
        r5 = Reflect.apply(r2, r5, []);
        r2 = "true";
        if (!(r5 === r2)) {
          r2 = "false";
          if (!(r5 === r2)) {
            r2 = {ok: false, message: null};
            r5 = "devices.host.coerceBoolean";
            r5 = Reflect.apply(r3, r0, [r5]);
            r2.message = r5;
            return r2;
          }
          r2 = {ok: true, value: false};
          return r2;
        }
        r2 = {ok: true, value: true};
        return r2;
      }
      r2 = r4.trim;
      r4 = Reflect.apply(r2, r4, []);
      if (!(r4 === r1)) {
        r1 = globalThis;
        r2 = H.globalValue("Number");
        r2 = Reflect.apply(r2, r0, [r4]);
        r5 = H.globalValue("Number");
        r1 = r5.isFinite;
        r1 = Reflect.apply(r1, r5, [r2]);
        if (!(r1)) {
          r1 = {ok: false, message: null};
          r5 = {value: null};
          r5.value = r4;
          r4 = "devices.host.coerceNotNumber";
          r4 = Reflect.apply(r3, r0, [r4, r5]);
          r1.message = r4;
          return r1;
        }
        r1 = {ok: true, value: null};
        r1.value = r2;
        return r1;
      }
      r1 = {ok: false, message: null};
      r2 = "devices.host.coerceEmptyNumber";
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.message = r2;
      return r1;
    }, env);
  }

  // F18838 · buildSettingOps
  function make18838(env) {
    return H.capture(function buildSettingOps(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r13 = arg2;
              r0 = arguments[2];
              r12 = void 0;
              if (!(r0 === r12)) { block = 16; continue; }
              r0 = [];
            case 16:
              handler = -1;
              r11 = env;
              r10 = arguments[3];
              if (!(r10 === r12)) { block = 30; continue; }
              r10 = r11[2];
            case 30:
              handler = -1;
              r6 = arg1;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              if (!r6) { block = 50; continue; }
              if (typeof r6 === "object") { block = 52; continue; }
            case 50:
              handler = -1;
              r6 = {};
            case 52:
              handler = -1;
              r5 = globalThis;
              r2 = H.globalValue("Set");
              r3 = H.globalValue("Array");
              r1 = r3.isArray;
              r1 = Reflect.apply(r1, r3, [r0]);
              if (r1) { block = 83; continue; }
              r0 = [];
            case 83:
              handler = -1;
              r1 = void 0;
              r21 = r1;
              r20 = r0;
              r0 = Reflect.construct(r2, [r20]);
              r4 = H.isObject(r0) ? r0 : r1;
              r1 = [];
              r2 = H.globalValue("Object");
              r0 = r2.keys;
              r0 = Reflect.apply(r0, r2, [r6]);
              r3 = r0;
              r2 = H.begin(r3);
              r0 = null;
            case 129:
              handler = -1;
              r14 = r3;
              step = H.next(r2); if (step) { r15 = step.value; } else { r2 = r15 = void 0; };
              r14 = r2;
              if (r14 === r12) { block = 442; continue; }
              handler = 435;
              r9 = r15;
              r14 = r4.has;
              r14 = Reflect.apply(r14, r4, [r15]);
              if (r14) { block = 395; continue; }
              r14 = r9;
              r14 = r6[r14];
              r8 = r14;
              r14 = r14 !== r0;
              if (!r14) { block = 190; continue; }
              r15 = r8;
              r14 = typeof r15 === "object";
            case 190:
              handler = 435;
              if (r14) { block = 390; continue; }
              if (!r13) { block = 214; continue; }
              r14 = r9;
              r14 = r13[r14];
              if (typeof r14 === "string") { block = 228; continue; }
            case 214:
              handler = 435;
              r15 = r11[21];
              r14 = r8;
              r16 = Reflect.apply(r15, r12, [r14]);
              block = 235; continue;
            case 228:
              handler = 435;
              r14 = r9;
              r16 = r13[r14];
            case 235:
              handler = 435;
              r15 = r11[23];
              r14 = r8;
              r14 = Reflect.apply(r15, r12, [r14, r16, r10]);
              r7 = r14;
              r14 = r14.ok;
              if (r14) { block = 297; continue; }
              r14 = {ok: false, key: null, message: null};
              r15 = r9;
              r14.key = r15;
              r15 = r7;
              r15 = r15.message;
              r14.message = r15;
              handler = -1;
              r15 = r2;
              H.close(r15, false);
              return r14;
            case 297:
              handler = 435;
              r17 = H.globalValue("Object");
              r16 = r17.is;
              r14 = r7;
              r15 = r14.value;
              r14 = r9;
              r14 = r6[r14];
              r14 = Reflect.apply(r16, r17, [r15, r14]);
              if (r14) { block = 385; continue; }
              r15 = r1.push;
              r14 = {op: "set", path: null, value: null};
              r17 = r9;
              r16 = [];
              r16[0] = r17;
              r14.path = r16;
              r16 = r7;
              r16 = r16.value;
              r14.value = r16;
              r14 = Reflect.apply(r15, r1, [r14]);
              block = 129; continue;
            case 385:
              handler = 435;
              block = 129; continue;
            case 390:
              handler = 435;
              block = 129; continue;
            case 395:
              handler = 435;
              r15 = r1.push;
              r14 = {op: "unset", path: null};
              r17 = r9;
              r16 = [];
              r16[0] = r17;
              r14.path = r16;
              r14 = Reflect.apply(r15, r1, [r14]);
              block = 129; continue;
            case 435:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 442:
              handler = -1;
              r0 = {ok: true, ops: null};
              r0.ops = r1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F18839 · mapEntryOps
  function make18839(env) {
    return H.capture(function mapEntryOps(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = arg1;
              r8 = arg3;
              r0 = void 0;
              r10 = void 0;
              if (!r8) { block = 257; continue; }
              if (!(typeof r8 === "object")) { block = 257; continue; }
              r7 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r8]);
              if (r1) { block = 257; continue; }
              r6 = arg2;
              if (!r6) { block = 255; continue; }
              if (!(typeof r6 === "object")) { block = 255; continue; }
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r6]);
              if (r1) { block = 255; continue; }
              r1 = [];
              r3 = H.globalValue("Object");
              r2 = r3.keys;
              r2 = Reflect.apply(r2, r3, [r8]);
              r5 = r2;
              r3 = H.begin(r5);
              r4 = ".";
              r2 = 1;
            case 122:
              handler = -1;
              r11 = r5;
              step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
              r12 = r3;
              if (r12 === r0) { block = 253; continue; }
              handler = 246;
              r10 = r11;
              r14 = H.globalValue("Object");
              r13 = r14.is;
              r12 = r8[r11];
              r11 = r6[r11];
              r11 = Reflect.apply(r13, r14, [r12, r11]);
              if (r11) { block = 244; continue; }
              r12 = r1.push;
              r11 = {op: "set", path: null, value: null};
              r14 = [];
              r14[0] = r9;
              r15 = H.globalValue("String");
              r13 = r10;
              r16 = Reflect.apply(r15, r0, [r13]);
              r15 = r16.split;
              r18 = Reflect.apply(r15, r16, [r4]);
              r19 = r14;
              r17 = r2;
              r15 = H.append(r19, r18, r17);
              r11.path = r14;
              r13 = r8[r13];
              r11.value = r13;
              r11 = Reflect.apply(r12, r1, [r11]);
              block = 122; continue;
            case 244:
              handler = 246;
              block = 122; continue;
            case 246:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 253:
              handler = -1;
              return r1;
            case 255:
              handler = -1;
              return r0;
            case 257:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F18840 · userOverrideKeys
  function make18840(env) {
    return H.capture(function userOverrideKeys(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r0 = null;
      r0 = r1 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r1.user;
      }
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r1 = globalThis;
          r4 = H.globalValue("Array");
          r2 = r4.isArray;
          r2 = Reflect.apply(r2, r4, [r3]);
          if (!(r2)) {
            r2 = H.globalValue("Object");
            r1 = r2.keys;
            r1 = Reflect.apply(r1, r2, [r3]);
            return r1;
          }
        }
      }
      r1 = [];
      return r1;
    }, env);
  }

  // F18841 · hostSettingsWriteErrorText
  function make18841(env) {
    return H.capture(function hostSettingsWriteErrorText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = r1[2];
      }
      r3 = arg1;
      r6 = "";
      r5 = r6;
      if (r3) {
        r4 = r3.code;
        r5 = r6;
        if (!(!(typeof r4 === "string"))) {
          r5 = r3.code;
        }
      }
      r4 = "settings-conflict";
      if (!(r5 === r4)) {
        r4 = "settings-rejected";
        if (!(r5 === r4)) {
          r4 = "settings-absent";
          if (!(r5 === r4)) {
            r4 = "bad-request";
            if (!(r5 === r4)) {
              r4 = "unauthorized";
              if (!(r5 === r4)) {
                r4 = r6;
                if (r3) {
                  r5 = r3.message;
                  r4 = r6;
                  if (!(!(typeof r5 === "string"))) {
                    r5 = r3.message;
                    r3 = r5.trim;
                    r4 = Reflect.apply(r3, r5, []);
                  }
                }
                if (!(r4)) {
                  r3 = "devices.host.error.writeFailed";
                  r3 = Reflect.apply(r2, r0, [r3]);
                } else {
                  r5 = {message: null};
                  r5.message = r4;
                  r4 = "devices.host.error.writeFailedWith";
                  r3 = Reflect.apply(r2, r0, [r4, r5]);
                }
                return r3;
              }
              r3 = "devices.host.error.unauthorized";
              r3 = Reflect.apply(r2, r0, [r3]);
              return r3;
            }
            r3 = "devices.host.error.writeBadRequest";
            r3 = Reflect.apply(r2, r0, [r3]);
            return r3;
          }
          r3 = r1[4];
          if (!(typeof r3 === "function")) {
            r8 = "Trying to call a non-function";
            r3 = H.invalid(r8);
          }
          r3 = r2;
          if (!(!(r3 === r0))) {
            r3 = r1[2];
          }
          r1 = "devices.host.unavailable";
          r1 = Reflect.apply(r3, r0, [r1]);
          return r1;
        }
        r1 = "devices.host.error.rejected";
        r1 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      r1 = "devices.host.error.writeConflict";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18842 · namespaceCredentialRef
  function make18842(env) {
    return H.capture(function namespaceCredentialRef(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r0 = null;
      r0 = r1 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r1.credentialRef;
      }
      r1 = "";
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F18843 · namespaceSecretField
  function make18843(env) {
    return H.capture(function namespaceSecretField(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("Array");
      r4 = r5.isArray;
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r2.secrets;
      }
      r3 = Reflect.apply(r4, r5, [r3]);
      if (!(r3)) {
        r4 = [];
      } else {
        r4 = r2.secrets;
      }
      r3 = r4.find;
      r2 = make29742(r0);
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = "";
      if (r3) {
        r2 = r3.path;
      }
      return r2;
    }, env);
  }

  // F18844 · namespaceSecretSet
  function make18844(env) {
    return H.capture(function namespaceSecretSet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("Array");
      r4 = r5.isArray;
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r2.secrets;
      }
      r3 = Reflect.apply(r4, r5, [r3]);
      if (!(r3)) {
        r4 = [];
      } else {
        r4 = r2.secrets;
      }
      r3 = r4.some;
      r2 = make29743(r0);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F18845 · canEditNamespaceSecret
  function make18845(env) {
    return H.capture(function canEditNamespaceSecret(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r1 = null;
      r0 = r3 == r1;
      r2 = void 0;
      r7 = void 0;
      if (!(r0)) {
        r7 = r3.credentialRef;
      }
      r4 = "";
      r5 = r4;
      if (!(!(typeof r7 === "string"))) {
        r6 = r7.trim;
        r5 = Reflect.apply(r6, r7, []);
      }
      r0 = r5 !== r4;
      if (r0) {
        r5 = globalThis;
        r7 = H.globalValue("Array");
        r6 = r7.isArray;
        r1 = r3 == r1;
        r5 = void 0;
        if (!(r1)) {
          r5 = r3.secrets;
        }
        r5 = Reflect.apply(r6, r7, [r5]);
        if (!(r5)) {
          r6 = [];
        } else {
          r6 = r3.secrets;
        }
        r5 = r6.find;
        r3 = make29742(r2);
        r5 = Reflect.apply(r5, r6, [r3]);
        r3 = r4;
        if (r5) {
          r3 = r5.path;
        }
        r0 = r3 !== r4;
      }
      return r0;
    }, env);
  }

  // F18846 · credentialSourceLabel
  function make18846(env) {
    return H.capture(function credentialSourceLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r4 = arg1;
      r3 = "";
      r1 = r3;
      if (r4) {
        r5 = r4.source;
        r1 = r3;
        if (!(!(typeof r5 === "string"))) {
          r5 = r4.source;
          r4 = r5.trim;
          r1 = Reflect.apply(r4, r5, []);
        }
      }
      if (!(r1)) {
        return r3;
      }
      r3 = "env";
      if (!(r1 === r3)) {
        r3 = "file";
        if (!(r1 === r3)) {
          return r1;
        }
        r1 = "devices.host.credentialSourceFile";
        r1 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      r1 = "devices.host.credentialSourceEnv";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18847 · credentialErrorText
  function make18847(env) {
    return H.capture(function credentialErrorText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = env;
        r4 = r1[2];
      }
      r1 = arg1;
      r6 = "";
      r3 = r6;
      if (r1) {
        r2 = r1.code;
        r3 = r6;
        if (!(!(typeof r2 === "string"))) {
          r3 = r1.code;
        }
      }
      r2 = r6;
      if (r1) {
        r5 = r1.message;
        r2 = r6;
        if (!(!(typeof r5 === "string"))) {
          r5 = r1.message;
          r1 = r5.trim;
          r2 = Reflect.apply(r1, r5, []);
        }
      }
      r1 = "credential-rejected";
      if (!(r3 === r1)) {
        r1 = "credentials-absent";
        if (!(r3 === r1)) {
          r1 = "bad-request";
          if (!(r3 === r1)) {
            r1 = "unauthorized";
            if (!(r3 === r1)) {
              if (!(r2)) {
                r1 = "devices.host.credentialWriteFailed";
                r1 = Reflect.apply(r4, r0, [r1]);
              } else {
                r5 = {message: null};
                r5.message = r2;
                r3 = "devices.host.credentialWriteFailedWith";
                r1 = Reflect.apply(r4, r0, [r3, r5]);
              }
              return r1;
            }
            r1 = "devices.host.error.unauthorized";
            r1 = Reflect.apply(r4, r0, [r1]);
            return r1;
          }
          r1 = "devices.host.credentialBadRequest";
          r1 = Reflect.apply(r4, r0, [r1]);
          return r1;
        }
        r1 = "devices.host.credentialAbsent";
        r1 = Reflect.apply(r4, r0, [r1]);
        return r1;
      }
      if (!(r2)) {
        r1 = "devices.host.credentialRejected";
        r1 = Reflect.apply(r4, r0, [r1]);
      } else {
        r3 = {message: null};
        r3.message = r2;
        r2 = "devices.host.credentialRejectedWith";
        r1 = Reflect.apply(r4, r0, [r2, r3]);
      }
      return r1;
    }, env);
  }

  // F18848 · sourceHostSettingsText
  function make18848(env) {
    return H.capture(function sourceHostSettingsText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r5 = arg1;
      r6 = r1[0];
      r1 = r1[1];
      r2 = r1[0];
      r0 = void 0;
      r2 = Reflect.apply(r6, r0, [r2]);
      r4 = r2.translate;
      r3 = r5.startsWith;
      r2 = "modelSearch.";
      r2 = Reflect.apply(r3, r5, [r2]);
      if (!(r2)) {
        r2 = r1[2];
        r2 = Reflect.apply(r6, r0, [r2]);
        r3 = r2.MESSAGES;
      } else {
        r2 = r1[1];
        r2 = Reflect.apply(r6, r0, [r2]);
        r3 = r2.MESSAGES;
      }
      r7 = arg2;
      r1 = r1[3];
      r1 = Reflect.apply(r6, r0, [r1]);
      r9 = r1.SOURCE_LANGUAGE;
      r11 = void 0;
      r10 = r3;
      r8 = r5;
      r1 = Reflect.apply(r4, r11, [r10, r9, r8, r7]);
      return r1;
    }, env);
  }

  // F18849 · settingsUnavailableHint
  function make18849(env) {
    return H.capture(function settingsUnavailableHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "devices.host.unavailable";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18850 · settingsNoDocumentHint
  function make18850(env) {
    return H.capture(function settingsNoDocumentHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "devices.host.noDocument";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18851 · settingsReadOnlyHint
  function make18851(env) {
    return H.capture(function settingsReadOnlyHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "devices.host.readOnly";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18852 · settingsEditHint
  function make18852(env) {
    return H.capture(function settingsEditHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "devices.host.editHint";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18853 · settingsSecretHint
  function make18853(env) {
    return H.capture(function settingsSecretHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "devices.host.secretHint";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18854 · settingsSecretEnvHint
  function make18854(env) {
    return H.capture(function settingsSecretEnvHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "devices.host.secretEnvHint";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18855 · settingsSecretEmptyHint
  function make18855(env) {
    return H.capture(function settingsSecretEmptyHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "devices.host.secretUnset";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F29722
  function make29722(env) {
    return H.capture(function fn29722(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = env;
      r9 = arg1;
      r8 = globalThis;
      r4 = H.globalValue("Boolean");
      r3 = void 0;
      r4 = Reflect.apply(r4, r3, [r9]);
      if (r4) {
        r10 = r7[7];
        r6 = r10.has;
        r5 = r9.ns;
        r5 = Reflect.apply(r6, r10, [r5]);
        r4 = !r5;
      }
      if (r4) {
        r5 = false;
        if (r9) {
          r5 = false;
          if (!(!(typeof r9 === "object"))) {
            r11 = r9.value;
            r5 = false;
            if (r11) {
              r5 = false;
              if (!(!(typeof r11 === "object"))) {
                r10 = H.globalValue("Array");
                r6 = r10.isArray;
                r6 = Reflect.apply(r6, r10, [r11]);
                r5 = false;
                if (!(r6)) {
                  r6 = H.scope(null);
                  r6[0] = r11;
                  r10 = H.globalValue("Object");
                  r8 = r10.keys;
                  r8 = Reflect.apply(r8, r10, [r11]);
                  r10 = r8.length;
                  r0 = 0;
                  r5 = false;
                  if (!(r10 === r0)) {
                    r10 = r8.length;
                    r2 = r7[14];
                    r2 = r10 > r2;
                    r5 = false;
                    if (!(r2)) {
                      r7 = r7[12];
                      r7 = Reflect.apply(r7, r3, [r9]);
                      r6[1] = r7;
                      r7 = r8.every;
                      r6 = make29735(r6);
                      r5 = Reflect.apply(r7, r8, [r6]);
                    }
                  }
                }
              }
            }
          }
        }
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F29723
  function make29723(env) {
    return H.capture(function fn29723(arg1) {
      const value = env[18];
      const value2 = value(arg1);
      const get_length = value2.length;
      return get_length > 0;
    }, env);
  }

  // F29724
  function make29724(env) {
    return H.capture(function fn29724(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r3 = r2.path;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r3 = r2.path;
        r2 = "";
        r1 = r3 !== r2;
      }
      return r1;
    }, env);
  }

  // F29725
  function make29725(env) {
    return H.capture(function fn29725(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r5 = r1.path;
      r2 = env;
      r2 = r2[0];
      r3 = r1.set;
      r1 = "devices.host.secretUnset";
      r0 = true;
      if (!(!(r3 === r0))) {
        r1 = "devices.host.secretSet";
      }
      r0 = void 0;
      r4 = Reflect.apply(r2, r0, [r1]);
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = " ";
      r1 = "";
      r1 = Reflect.apply(r3, r1, [r5, r2, r4]);
      return r1;
    }, env);
  }

  // F29726
  function make29726(env) {
    return H.capture(function fn29726(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r2 = r2.set;
        r0 = true;
        r1 = r2 === r0;
      }
      return r1;
    }, env);
  }

  // F29727
  function make29727(env) {
    return H.capture(function fn29727(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = 0;
      r1 = arg2;
      if (!(r1 === r0)) {
        r1 = r4.toLowerCase;
        r1 = Reflect.apply(r1, r4, []);
      } else {
        r2 = r4.charAt;
        r3 = Reflect.apply(r2, r4, [r0]);
        r2 = r3.toUpperCase;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r4.slice;
        r0 = 1;
        r2 = Reflect.apply(r2, r4, [r0]);
        r1 = r3 + r2;
      }
      return r1;
    }, env);
  }

  // F29728
  function make29728(env) {
    return H.capture(function fn29728(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = {value: null, label: null};
      r2 = r3.id;
      r1.value = r2;
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[4];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r5 = r2.pickLocalizedText;
      r4 = r3.title;
      r2 = env;
      r2 = r2[0];
      r2 = Reflect.apply(r5, r0, [r4, r2]);
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r3.id;
      }
      r1.label = r2;
      return r1;
    }, env);
  }

  // F29729
  function make29729(env) {
    return H.capture(function fn29729(arg1) {
      const value = {value: null};
      value.value = arg1;
      return value;
    }, env);
  }

  // F29730
  function make29730(env) {
    return H.capture(function fn29730(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r3 = r1.value;
      r1 = "";
      r0 = null;
      r2 = r1;
      if (!(r3 === r0)) {
        r0 = void 0;
        r2 = r1;
        if (!(r3 === r0)) {
          r1 = globalThis;
          r1 = H.globalValue("String");
          r2 = Reflect.apply(r1, r0, [r3]);
        }
      }
      r1 = env;
      r1 = r1[0];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F29731
  function make29731(env) {
    return H.capture(function fn29731(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r3 = r2.provider;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r1 = r2.provider;
      }
      return r1;
    }, env);
  }

  // F29732
  function make29732(env) {
    return H.capture(function fn29732(arg1) {
      return arg1.provider;
    }, env);
  }

  // F29733
  function make29733(env) {
    return H.capture(function fn29733(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r2 = r2.active;
        r0 = true;
        r1 = r2 === r0;
      }
      return r1;
    }, env);
  }

  // F29734
  function make29734(env) {
    return H.capture(function fn29734(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = r3;
      if (r1) {
        r2 = env;
        r3 = r3.ns;
        r2 = r2[0];
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F29735
  function make29735(env) {
    return H.capture(function fn29735(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r6 = arg1;
      r5 = r4[0];
      r7 = r5[r6];
      r1 = null;
      r0 = r7 === r1;
      if (!(r0)) {
        r0 = typeof r7 === "string";
      }
      if (!(r0)) {
        r0 = typeof r7 === "number";
      }
      if (!(r0)) {
        r0 = typeof r7 === "boolean";
      }
      if (!(r0)) {
        r4 = r4[1];
        r4 = r4[r6];
        r6 = r5[r6];
        r2 = false;
        if (r4) {
          r5 = r4.type;
          r4 = "map";
          r2 = false;
          if (!(!(r5 === r4))) {
            r1 = r6 !== r1;
            if (r1) {
              r1 = typeof r6 === "object";
            }
            if (r1) {
              r4 = globalThis;
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r4 = Reflect.apply(r4, r5, [r6]);
              r1 = !r4;
            }
            r2 = r1;
          }
        }
        r0 = r2;
      }
      return r0;
    }, env);
  }

  // F29736
  function make29736(env) {
    return H.capture(function fn29736(arg1) {
      const get_test = arg1.test;
      const value = env[0];
      return Reflect.apply(get_test, arg1, [value]);
    }, env);
  }

  // F29737
  function make29737(env) {
    return H.capture(function fn29737(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r6 = "";
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r6 = Reflect.apply(r1, r2, []);
      }
      r2 = H.scope(null);
      r2[0] = r6;
      r1 = false;
      if (r6) {
        r3 = env;
        r5 = r3[17];
        r4 = r5.has;
        r4 = Reflect.apply(r4, r5, [r6]);
        r1 = true;
        if (!(r4)) {
          r4 = r3[16];
          r3 = r4.some;
          r2 = make29736(r2);
          r1 = Reflect.apply(r3, r4, [r2]);
        }
      }
      r0 = !r1;
      return r0;
    }, env);
  }

  // F29738
  function make29738(env) {
    return H.capture(function fn29738(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      return value !== "";
    }, env);
  }

  // F29739
  function make29739(env) {
    return H.capture(function fn29739(arg1) {
      const value = env[0];
      return value[arg1];
    }, env);
  }

  // F29740
  function make29740(env) {
    return H.capture(function fn29740(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r3 = Reflect.apply(r2, r3, []);
        r2 = "";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F29741 · _loop
  function make29741(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r6 = r3[3];
      if (r6) {
        if (!(!(typeof r6 === "object"))) {
          r4 = globalThis;
          r5 = H.globalValue("Array");
          r2 = r5.isArray;
          r2 = Reflect.apply(r2, r5, [r6]);
          if (!(r2)) {
            r2 = H.scope(null);
            r2[0] = r6;
            r5 = H.globalValue("Object");
            r4 = r5.keys;
            r5 = Reflect.apply(r4, r5, [r6]);
            r2[1] = r5;
            r4 = r5.length;
            r0 = 0;
            if (!(r4 === r0)) {
              r7 = r3[1];
              r6 = r7.some;
              r4 = make35494(r2);
              r4 = Reflect.apply(r6, r7, [r4]);
              if (!(r4)) {
                return r0;
              }
              r4 = r5.every;
              r2 = make35495(r2);
              r2 = Reflect.apply(r4, r5, [r2]);
              if (!(r2)) {
                r1 = void 0;
                return r1;
              }
              r2 = {v: null};
              r3 = r3[2];
              r2.v = r3;
              return r2;
            }
            return r0;
          }
        }
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F29742
  function make29742(env) {
    return H.capture(function fn29742(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r3 = r2.path;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r1 = r2.path;
      }
      return r1;
    }, env);
  }

  // F29743
  function make29743(env) {
    return H.capture(function fn29743(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r2 = r2.set;
        r0 = true;
        r1 = r2 === r0;
      }
      return r1;
    }, env);
  }

  // F35494
  function make35494(env) {
    return H.capture(function fn35494(arg1) {
      const value = env[1];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F35495
  function make35495(env) {
    return H.capture(function fn35495(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r2 = arg1;
      r4 = r3[r2];
      r0 = null;
      r0 = r4 !== r0;
      if (r0) {
        r0 = typeof r4 === "object";
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  return make2934(void 0);
};
