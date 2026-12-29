// Metro 1480 · modelSessionMemoryKey
module.exports = function(H) {
  // F1481
  function make1481(env) {
    return H.capture(function module1480(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[21] = make10549(void 0);
      const fn_modelSessionMemoryKey = make10556(void 0);
      scope[23] = fn_modelSessionMemoryKey;
      const fn_modelCatalogMemoryKey = make10557(void 0);
      scope[24] = fn_modelCatalogMemoryKey;
      scope[25] = make10558(scope);
      const fn_modelSessionGeneration = make10559(scope);
      scope[26] = fn_modelSessionGeneration;
      const fn_modelCatalogGeneration = make10560(scope);
      scope[27] = fn_modelCatalogGeneration;
      const fn_isModelCatalogGenerationCurrent = make10561(scope);
      scope[28] = fn_isModelCatalogGenerationCurrent;
      const fn_beginModelRequest = make10562(scope);
      scope[29] = fn_beginModelRequest;
      const fn_isModelSessionGenerationCurrent = make10564(scope);
      scope[30] = fn_isModelSessionGenerationCurrent;
      const fn_isModelSessionArchived = make10565(scope);
      scope[31] = fn_isModelSessionArchived;
      const fn_getModelCatalogMemoryCache = make10569(scope);
      scope[32] = fn_getModelCatalogMemoryCache;
      const fn_setModelCatalogMemoryCache = make10570(scope);
      scope[33] = fn_setModelCatalogMemoryCache;
      const fn_modelCacheKey = make10571(scope);
      scope[34] = fn_modelCacheKey;
      const fn_modelCatalogCacheKey = make10572(scope);
      scope[35] = fn_modelCatalogCacheKey;
      scope[36] = make10577(scope);
      scope[37] = make10578(void 0);
      scope[38] = make10579(scope);
      scope[39] = make10580(scope);
      scope[40] = make10581(scope);
      scope[41] = make10582(void 0);
      scope[42] = make10583(void 0);
      scope[43] = make10584(scope);
      scope[44] = make10585(void 0);
      scope[45] = make10586(scope);
      scope[46] = make10588(scope);
      const fn_getModelCatalogCache = make10589(scope);
      scope[47] = fn_getModelCatalogCache;
      scope[48] = make10591(scope);
      const fn_saveModelCatalogCache = make10592(scope);
      scope[49] = fn_saveModelCatalogCache;
      const fn_pruneModelSessionCaches = make10593(scope);
      scope[50] = fn_pruneModelSessionCaches;
      scope[51] = make10594(scope);
      const fn_saveModelCache = make10595(scope);
      scope[52] = fn_saveModelCache;
      scope[53] = make10596(scope);
      scope[54] = make10598(scope);
      scope[55] = make10600(scope);
      scope[56] = make10602(scope);
      scope[58] = make10605(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_DEVICE_MODEL_SESSION_CACHES = void 0;
      exports.beginModelRequest = fn_beginModelRequest;
      exports.clearAllModelCaches = make10604(scope);
      exports.clearModelCacheForSession = make10574(scope);
      exports.clearModelCaches = make10601(scope);
      exports.deleteModelSelectionMemoryCache = make10568(scope);
      exports.dropModelCatalogCache = make10576(scope);
      exports.getModelCatalogCache = fn_getModelCatalogCache;
      exports.getModelCatalogMemoryCache = fn_getModelCatalogMemoryCache;
      exports.getModelSelectionMemoryCache = make10566(scope);
      exports.isCurrentModelRequest = make10563(scope);
      exports.isModelCatalogGenerationCurrent = fn_isModelCatalogGenerationCurrent;
      exports.isModelSessionArchived = fn_isModelSessionArchived;
      exports.isModelSessionGenerationCurrent = fn_isModelSessionGenerationCurrent;
      exports.loadModelCache = make10587(scope);
      exports.loadModelCatalogCache = make10590(scope);
      exports.markModelSessionActive = make10573(scope);
      exports.modelCacheBytes = make10603(scope);
      exports.modelCacheKey = fn_modelCacheKey;
      exports.modelCatalogCache = void 0;
      exports.modelCatalogCacheKey = fn_modelCatalogCacheKey;
      exports.modelCatalogGeneration = fn_modelCatalogGeneration;
      exports.modelCatalogMemoryKey = fn_modelCatalogMemoryKey;
      exports.modelFreshRefreshInFlight = void 0;
      exports.modelRefreshInFlight = void 0;
      exports.modelSelectionCache = void 0;
      exports.modelSelectionForSend = make10553(scope);
      exports.modelSessionGeneration = fn_modelSessionGeneration;
      exports.modelSessionMemoryKey = fn_modelSessionMemoryKey;
      exports.peekPendingNewSessionModel = make10551(scope);
      exports.prefetchDeviceModelCatalog = make10599(scope);
      exports.prefetchModelCatalog = make10597(scope);
      exports.pruneModelSessionCaches = fn_pruneModelSessionCaches;
      exports.removeModelSelectionCache = make10575(scope);
      exports.saveModelCache = fn_saveModelCache;
      exports.saveModelCatalogCache = fn_saveModelCatalogCache;
      exports.seedModelSelectionMemoryCache = make10555(scope);
      exports.seedPendingSendSelection = make10554(scope);
      exports.setModelCatalogMemoryCache = fn_setModelCatalogMemoryCache;
      exports.setModelSelectionMemoryCache = make10567(scope);
      exports.setPendingNewSessionModel = make10550(scope);
      exports.takePendingNewSessionModel = make10552(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      scope[4] = 524288;
      scope[5] = 128;
      scope[6] = 256;
      scope[7] = 64;
      exports.MAX_DEVICE_MODEL_SESSION_CACHES = 32;
      scope[8] = 32;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[9] = value9;
      const global_Map2 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      exports.modelSelectionCache = value11;
      scope[10] = value11;
      const global_Map3 = H.globalValue("Map");
      const value12 = Reflect.construct(global_Map3, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[11] = value13;
      const global_Map4 = H.globalValue("Map");
      const value14 = Reflect.construct(global_Map4, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      exports.modelCatalogCache = value15;
      scope[12] = value15;
      const global_Map5 = H.globalValue("Map");
      const value16 = Reflect.construct(global_Map5, []);
      const value17 = H.isObject(value16) ? value16 : void 0;
      exports.modelRefreshInFlight = value17;
      scope[13] = value17;
      const global_Map6 = H.globalValue("Map");
      const value18 = Reflect.construct(global_Map6, []);
      const value19 = H.isObject(value18) ? value18 : void 0;
      exports.modelFreshRefreshInFlight = value19;
      scope[14] = value19;
      const global_Map7 = H.globalValue("Map");
      const value20 = Reflect.construct(global_Map7, []);
      const value21 = H.isObject(value20) ? value20 : void 0;
      scope[15] = value21;
      const global_Set = H.globalValue("Set");
      const value22 = Reflect.construct(global_Set, []);
      const value23 = H.isObject(value22) ? value22 : void 0;
      scope[16] = value23;
      const global_Set2 = H.globalValue("Set");
      const value24 = Reflect.construct(global_Set2, []);
      const value25 = H.isObject(value24) ? value24 : void 0;
      scope[17] = value25;
      const global_Map8 = H.globalValue("Map");
      const value26 = Reflect.construct(global_Map8, []);
      const value27 = H.isObject(value26) ? value26 : void 0;
      scope[18] = value27;
      const global_Map9 = H.globalValue("Map");
      const value28 = Reflect.construct(global_Map9, []);
      const value29 = H.isObject(value28) ? value28 : void 0;
      scope[19] = value29;
      const global_Map10 = H.globalValue("Map");
      const value30 = Reflect.construct(global_Map10, []);
      const value31 = H.isObject(value30) ? value30 : void 0;
      scope[20] = value31;
      const global_Map11 = H.globalValue("Map");
      const value32 = Reflect.construct(global_Map11, []);
      const value33 = H.isObject(value32) ? value32 : void 0;
      scope[22] = value33;
      scope[57] = "@dsh/model-cache/v1/";
      return void 0;
    }, env);
  }

  // F10549 · deviceMemoryKey
  function make10549(env) {
    return H.capture(function deviceMemoryKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg1;
      r3 = globalThis;
      r6 = H.globalValue("encodeURIComponent");
      r8 = r4.deviceId;
      r1 = null;
      r2 = r8 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r7 = r8.trim;
        r5 = Reflect.apply(r7, r8, []);
      }
      if (!(r5)) {
        r5 = "legacy-device";
      }
      r7 = Reflect.apply(r6, r0, [r5]);
      r5 = H.globalValue("encodeURIComponent");
      r8 = r4.instanceId;
      r1 = r8 == r1;
      r4 = void 0;
      if (!(r1)) {
        r6 = r8.trim;
        r4 = Reflect.apply(r6, r8, []);
      }
      if (!(r4)) {
        r4 = "legacy-instance";
      }
      r6 = Reflect.apply(r5, r0, [r4]);
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = ":";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r7, r4, r6]);
      return r3;
    }, env);
  }

  // F10550 · setPendingNewSessionModel
  function make10550(env) {
    return H.capture(function setPendingNewSessionModel(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r11 = arg2;
      if (!(r11)) {
        r0 = void 0;
        return r0;
      }
      r3 = env;
      r4 = arg1;
      r6 = r3[22];
      r5 = r6.set;
      r3 = globalThis;
      r8 = H.globalValue("encodeURIComponent");
      r10 = r4.deviceId;
      r1 = null;
      r2 = r10 == r1;
      r0 = void 0;
      r7 = void 0;
      if (!(r2)) {
        r9 = r10.trim;
        r7 = Reflect.apply(r9, r10, []);
      }
      if (!(r7)) {
        r7 = "legacy-device";
      }
      r12 = Reflect.apply(r8, r0, [r7]);
      r7 = H.globalValue("encodeURIComponent");
      r9 = r4.instanceId;
      r1 = r9 == r1;
      r4 = void 0;
      if (!(r1)) {
        r8 = r9.trim;
        r4 = Reflect.apply(r8, r9, []);
      }
      if (!(r4)) {
        r4 = "legacy-instance";
      }
      r9 = arg3;
      r7 = Reflect.apply(r7, r0, [r4]);
      r4 = H.globalValue("HermesInternal");
      r4 = r4.concat;
      r10 = ":";
      r8 = "";
      r7 = Reflect.apply(r4, r8, [r12, r10, r7]);
      r4 = H.globalValue("encodeURIComponent");
      r4 = Reflect.apply(r4, r0, [r11]);
      r3 = H.globalValue("HermesInternal");
      r3 = r3.concat;
      r4 = Reflect.apply(r3, r8, [r7, r10, r4]);
      r3 = {provider: null, model: null};
      r7 = r9.provider;
      r3.provider = r7;
      r7 = r9.model;
      r3.model = r7;
      r7 = r9.reasoningEffort;
      if (!(!(r7 === r0))) {
        r7 = {};
      } else {
        r8 = {reasoningEffort: null};
        r9 = r9.reasoningEffort;
        r8.reasoningEffort = r9;
        r7 = r8;
      }
      r15 = r3;
      r14 = r7;
      r7 = H.spread(r15, r14);
      r3 = Reflect.apply(r5, r6, [r4, r3]);
      return r0;
    }, env);
  }

  // F10551 · peekPendingNewSessionModel
  function make10551(env) {
    return H.capture(function peekPendingNewSessionModel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r11 = arg2;
      r0 = void 0;
      r3 = void 0;
      if (r11) {
        r4 = env;
        r7 = arg1;
        r6 = r4[22];
        r5 = r6.get;
        r4 = globalThis;
        r9 = H.globalValue("encodeURIComponent");
        r12 = r7.deviceId;
        r1 = null;
        r2 = r12 == r1;
        r8 = void 0;
        if (!(r2)) {
          r10 = r12.trim;
          r8 = Reflect.apply(r10, r12, []);
        }
        if (!(r8)) {
          r8 = "legacy-device";
        }
        r12 = Reflect.apply(r9, r0, [r8]);
        r8 = H.globalValue("encodeURIComponent");
        r10 = r7.instanceId;
        r1 = r10 == r1;
        r7 = void 0;
        if (!(r1)) {
          r9 = r10.trim;
          r7 = Reflect.apply(r9, r10, []);
        }
        if (!(r7)) {
          r7 = "legacy-instance";
        }
        r8 = Reflect.apply(r8, r0, [r7]);
        r7 = H.globalValue("HermesInternal");
        r7 = r7.concat;
        r10 = ":";
        r9 = "";
        r8 = Reflect.apply(r7, r9, [r12, r10, r8]);
        r7 = H.globalValue("encodeURIComponent");
        r7 = Reflect.apply(r7, r0, [r11]);
        r4 = H.globalValue("HermesInternal");
        r4 = r4.concat;
        r4 = Reflect.apply(r4, r9, [r8, r10, r7]);
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      return r3;
    }, env);
  }

  // F10552 · takePendingNewSessionModel
  function make10552(env) {
    return H.capture(function takePendingNewSessionModel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = arg1;
      r4 = globalThis;
      r6 = H.globalValue("encodeURIComponent");
      r8 = r3.deviceId;
      r1 = null;
      r2 = r8 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r7 = r8.trim;
        r5 = Reflect.apply(r7, r8, []);
      }
      if (!(r5)) {
        r5 = "legacy-device";
      }
      r10 = Reflect.apply(r6, r0, [r5]);
      r6 = H.globalValue("encodeURIComponent");
      r7 = r3.instanceId;
      r1 = r7 == r1;
      r5 = void 0;
      if (!(r1)) {
        r3 = r7.trim;
        r5 = Reflect.apply(r3, r7, []);
      }
      if (!(r5)) {
        r5 = "legacy-instance";
      }
      r3 = env;
      r9 = arg2;
      r6 = Reflect.apply(r6, r0, [r5]);
      r5 = H.globalValue("HermesInternal");
      r5 = r5.concat;
      r8 = ":";
      r7 = "";
      r6 = Reflect.apply(r5, r7, [r10, r8, r6]);
      r5 = H.globalValue("encodeURIComponent");
      r5 = Reflect.apply(r5, r0, [r9]);
      r4 = H.globalValue("HermesInternal");
      r4 = r4.concat;
      r6 = Reflect.apply(r4, r7, [r6, r8, r5]);
      r5 = r3[22];
      r3 = r5.get;
      r3 = Reflect.apply(r3, r5, [r6]);
      if (r3) {
        r4 = r5.delete;
        r4 = Reflect.apply(r4, r5, [r6]);
      }
      return r3;
    }, env);
  }

  // F10553 · modelSelectionForSend
  function make10553(env) {
    return H.capture(function modelSelectionForSend(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r15 = arguments[2];
      r0 = void 0;
      if (!(!(r15 === r0))) {
        r15 = "";
      }
      r4 = env;
      r5 = arg1;
      r9 = arg2;
      if (!(r9)) {
        r3 = void 0;
        if (r15) {
          r6 = void 0;
          if (r15) {
            r10 = r4[22];
            r8 = r10.get;
            r7 = globalThis;
            r12 = H.globalValue("encodeURIComponent");
            r14 = r5.deviceId;
            r1 = null;
            r2 = r14 == r1;
            r11 = void 0;
            if (!(r2)) {
              r13 = r14.trim;
              r11 = Reflect.apply(r13, r14, []);
            }
            if (!(r11)) {
              r11 = "legacy-device";
            }
            r16 = Reflect.apply(r12, r0, [r11]);
            r12 = H.globalValue("encodeURIComponent");
            r14 = r5.instanceId;
            r1 = r14 == r1;
            r11 = void 0;
            if (!(r1)) {
              r13 = r14.trim;
              r11 = Reflect.apply(r13, r14, []);
            }
            if (!(r11)) {
              r11 = "legacy-instance";
            }
            r12 = Reflect.apply(r12, r0, [r11]);
            r11 = H.globalValue("HermesInternal");
            r11 = r11.concat;
            r14 = ":";
            r13 = "";
            r12 = Reflect.apply(r11, r13, [r16, r14, r12]);
            r11 = H.globalValue("encodeURIComponent");
            r11 = Reflect.apply(r11, r0, [r15]);
            r7 = H.globalValue("HermesInternal");
            r7 = r7.concat;
            r7 = Reflect.apply(r7, r13, [r12, r14, r11]);
            r6 = Reflect.apply(r8, r10, [r7]);
          }
          r3 = r6;
        }
        return r3;
      }
      r3 = globalThis;
      r7 = H.globalValue("encodeURIComponent");
      r10 = r5.deviceId;
      r1 = null;
      r2 = r10 == r1;
      r6 = void 0;
      if (!(r2)) {
        r8 = r10.trim;
        r6 = Reflect.apply(r8, r10, []);
      }
      if (!(r6)) {
        r6 = "legacy-device";
      }
      r10 = Reflect.apply(r7, r0, [r6]);
      r6 = H.globalValue("encodeURIComponent");
      r8 = r5.instanceId;
      r2 = r8 == r1;
      r5 = void 0;
      if (!(r2)) {
        r7 = r8.trim;
        r5 = Reflect.apply(r7, r8, []);
      }
      if (!(r5)) {
        r5 = "legacy-instance";
      }
      r6 = Reflect.apply(r6, r0, [r5]);
      r5 = H.globalValue("HermesInternal");
      r5 = r5.concat;
      r8 = ":";
      r7 = "";
      r6 = Reflect.apply(r5, r7, [r10, r8, r6]);
      r5 = H.globalValue("encodeURIComponent");
      r5 = Reflect.apply(r5, r0, [r9]);
      r3 = H.globalValue("HermesInternal");
      r3 = r3.concat;
      r6 = Reflect.apply(r3, r7, [r6, r8, r5]);
      r7 = r4[10];
      r3 = r7.get;
      r5 = Reflect.apply(r3, r7, [r6]);
      if (r5) {
        r3 = r7.delete;
        r3 = Reflect.apply(r3, r7, [r6]);
        r3 = r7.set;
        r3 = Reflect.apply(r3, r7, [r6, r5]);
      }
      r2 = r5 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r5.selection;
      }
      if (!(!(r3 == r1))) {
        r5 = r4[11];
        r4 = r5.get;
        r3 = Reflect.apply(r4, r5, [r6]);
      }
      return r3;
    }, env);
  }

  // F10554 · seedPendingSendSelection
  function make10554(env) {
    return H.capture(function seedPendingSendSelection(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r11 = arg2;
      if (!(r11)) {
        r0 = void 0;
        return r0;
      }
      r3 = env;
      r4 = arg1;
      r6 = r3[11];
      r5 = r6.set;
      r3 = globalThis;
      r8 = H.globalValue("encodeURIComponent");
      r10 = r4.deviceId;
      r1 = null;
      r2 = r10 == r1;
      r0 = void 0;
      r7 = void 0;
      if (!(r2)) {
        r9 = r10.trim;
        r7 = Reflect.apply(r9, r10, []);
      }
      if (!(r7)) {
        r7 = "legacy-device";
      }
      r12 = Reflect.apply(r8, r0, [r7]);
      r7 = H.globalValue("encodeURIComponent");
      r9 = r4.instanceId;
      r1 = r9 == r1;
      r4 = void 0;
      if (!(r1)) {
        r8 = r9.trim;
        r4 = Reflect.apply(r8, r9, []);
      }
      if (!(r4)) {
        r4 = "legacy-instance";
      }
      r9 = arg3;
      r7 = Reflect.apply(r7, r0, [r4]);
      r4 = H.globalValue("HermesInternal");
      r4 = r4.concat;
      r10 = ":";
      r8 = "";
      r7 = Reflect.apply(r4, r8, [r12, r10, r7]);
      r4 = H.globalValue("encodeURIComponent");
      r4 = Reflect.apply(r4, r0, [r11]);
      r3 = H.globalValue("HermesInternal");
      r3 = r3.concat;
      r4 = Reflect.apply(r3, r8, [r7, r10, r4]);
      r3 = {provider: null, model: null};
      r7 = r9.provider;
      r3.provider = r7;
      r7 = r9.model;
      r3.model = r7;
      r7 = r9.reasoningEffort;
      if (!(!(r7 === r0))) {
        r7 = {};
      } else {
        r8 = {reasoningEffort: null};
        r9 = r9.reasoningEffort;
        r8.reasoningEffort = r9;
        r7 = r8;
      }
      r15 = r3;
      r14 = r7;
      r7 = H.spread(r15, r14);
      r3 = Reflect.apply(r5, r6, [r4, r3]);
      return r0;
    }, env);
  }

  // F10555 · seedModelSelectionMemoryCache
  function make10555(env) {
    return H.capture(function seedModelSelectionMemoryCache(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arguments[4];
            r1 = void 0;
            if (!(r4 === r1)) { block = 26; continue; }
            r3 = globalThis;
            r5 = H.globalValue("Date");
            r3 = r5.now;
            r4 = Reflect.apply(r3, r5, []);
          case 26:
            r3 = arguments[5];
            if (!(r3 === r1)) { block = 35; continue; }
            r3 = false;
          case 35:
            r12 = arg2;
            if (!r12) { block = 47; continue; }
            r6 = arg4;
            if (r6) { block = 49; continue; }
          case 47:
            return r1;
          case 49:
            r7 = arg1;
            r5 = globalThis;
            r9 = H.globalValue("encodeURIComponent");
            r11 = r7.deviceId;
            r0 = null;
            r2 = r11 == r0;
            r8 = void 0;
            if (r2) { block = 85; continue; }
            r10 = r11.trim;
            r8 = Reflect.apply(r10, r11, []);
          case 85:
            if (r8) { block = 94; continue; }
            r8 = "legacy-device";
          case 94:
            r13 = Reflect.apply(r9, r1, [r8]);
            r8 = H.globalValue("encodeURIComponent");
            r10 = r7.instanceId;
            r0 = r10 == r0;
            r7 = void 0;
            if (r0) { block = 128; continue; }
            r9 = r10.trim;
            r7 = Reflect.apply(r9, r10, []);
          case 128:
            if (r7) { block = 137; continue; }
            r7 = "legacy-instance";
          case 137:
            r11 = arg3;
            r8 = Reflect.apply(r8, r1, [r7]);
            r7 = H.globalValue("HermesInternal");
            r7 = r7.concat;
            r10 = ":";
            r9 = "";
            r8 = Reflect.apply(r7, r9, [r13, r10, r8]);
            r7 = H.globalValue("encodeURIComponent");
            r7 = Reflect.apply(r7, r1, [r12]);
            r5 = H.globalValue("HermesInternal");
            r5 = r5.concat;
            r5 = Reflect.apply(r5, r9, [r8, r10, r7]);
            r7 = {groups: null, selection: null, routableProviders: null, vendors: null};
            r8 = r6.groups;
            r7.groups = r8;
            r8 = {provider: null, model: null};
            r9 = r11.provider;
            r8.provider = r9;
            r9 = r11.model;
            r8.model = r9;
            r9 = r11.reasoningEffort;
            if (!(r9 === r1)) { block = 258; continue; }
            r9 = {};
            block = 277; continue;
          case 258:
            r10 = {reasoningEffort: null};
            r11 = r11.reasoningEffort;
            r10.reasoningEffort = r11;
            r9 = r10;
          case 277:
            r16 = r8;
            r15 = r9;
            r9 = H.spread(r16, r15);
            r7.selection = r8;
            r8 = r6.routableProviders;
            r7.routableProviders = r8;
            r6 = r6.vendors;
            r7.vendors = r6;
            if (r3) { block = 318; continue; }
            r6 = {};
            block = 328; continue;
          case 318:
            r6 = {pending: true};
          case 328:
            r3 = env;
            r16 = r7;
            r15 = r6;
            r6 = H.spread(r16, r15);
            H.own(r7, "savedAt", r4);
            r6 = r3[11];
            r4 = r6.delete;
            r4 = Reflect.apply(r4, r6, [r5]);
            r4 = r3[10];
            r6 = r4.delete;
            r6 = Reflect.apply(r6, r4, [r5]);
            r6 = r4.set;
            r6 = Reflect.apply(r6, r4, [r5, r7]);
            r4 = r4.size;
            r0 = r3[8];
            if (!(r4 > r0)) { block = 453; continue; }
          case 399:
            r4 = r3[10];
            r6 = r4.keys;
            r7 = Reflect.apply(r6, r4, []);
            r6 = r7.next;
            r6 = Reflect.apply(r6, r7, []);
            r7 = r6.value;
            if (r7 === r1) { block = 453; continue; }
            r6 = r4.delete;
            r6 = Reflect.apply(r6, r4, [r7]);
            r4 = r4.size;
            r0 = r3[8];
            if (r4 > r0) { block = 399; continue; }
          case 453:
            r4 = r3[11];
            r3 = r4.delete;
            r3 = Reflect.apply(r3, r4, [r5]);
            return r1;
        }
      }
    }, env);
  }

  // F10556 · modelSessionMemoryKey
  function make10556(env) {
    return H.capture(function modelSessionMemoryKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = arg1;
      r3 = globalThis;
      r6 = H.globalValue("encodeURIComponent");
      r8 = r4.deviceId;
      r1 = null;
      r2 = r8 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r7 = r8.trim;
        r5 = Reflect.apply(r7, r8, []);
      }
      if (!(r5)) {
        r5 = "legacy-device";
      }
      r9 = Reflect.apply(r6, r0, [r5]);
      r5 = H.globalValue("encodeURIComponent");
      r7 = r4.instanceId;
      r1 = r7 == r1;
      r4 = void 0;
      if (!(r1)) {
        r6 = r7.trim;
        r4 = Reflect.apply(r6, r7, []);
      }
      if (!(r4)) {
        r4 = "legacy-instance";
      }
      r8 = arg2;
      r5 = Reflect.apply(r5, r0, [r4]);
      r4 = H.globalValue("HermesInternal");
      r4 = r4.concat;
      r7 = ":";
      r6 = "";
      r5 = Reflect.apply(r4, r6, [r9, r7, r5]);
      r4 = H.globalValue("encodeURIComponent");
      r4 = Reflect.apply(r4, r0, [r8]);
      r3 = H.globalValue("HermesInternal");
      r3 = r3.concat;
      r3 = Reflect.apply(r3, r6, [r5, r7, r4]);
      return r3;
    }, env);
  }

  // F10557 · modelCatalogMemoryKey
  function make10557(env) {
    return H.capture(function modelCatalogMemoryKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg1;
      r3 = globalThis;
      r6 = H.globalValue("encodeURIComponent");
      r8 = r4.deviceId;
      r1 = null;
      r2 = r8 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r7 = r8.trim;
        r5 = Reflect.apply(r7, r8, []);
      }
      if (!(r5)) {
        r5 = "legacy-device";
      }
      r7 = Reflect.apply(r6, r0, [r5]);
      r5 = H.globalValue("encodeURIComponent");
      r8 = r4.instanceId;
      r1 = r8 == r1;
      r4 = void 0;
      if (!(r1)) {
        r6 = r8.trim;
        r4 = Reflect.apply(r6, r8, []);
      }
      if (!(r4)) {
        r4 = "legacy-instance";
      }
      r6 = Reflect.apply(r5, r0, [r4]);
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = ":";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r7, r4, r6]);
      return r3;
    }, env);
  }

  // F10558 · generationOf
  function make10558(env) {
    return H.capture(function generationOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[18];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = 0;
      }
      return r1;
    }, env);
  }

  // F10559 · modelSessionGeneration
  function make10559(env) {
    return H.capture(function modelSessionGeneration(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = arg1;
      r5 = globalThis;
      r7 = H.globalValue("encodeURIComponent");
      r9 = r4.deviceId;
      r2 = null;
      r3 = r9 == r2;
      r1 = void 0;
      r6 = void 0;
      if (!(r3)) {
        r8 = r9.trim;
        r6 = Reflect.apply(r8, r9, []);
      }
      if (!(r6)) {
        r6 = "legacy-device";
      }
      r11 = Reflect.apply(r7, r1, [r6]);
      r7 = H.globalValue("encodeURIComponent");
      r8 = r4.instanceId;
      r2 = r8 == r2;
      r6 = void 0;
      if (!(r2)) {
        r4 = r8.trim;
        r6 = Reflect.apply(r4, r8, []);
      }
      if (!(r6)) {
        r6 = "legacy-instance";
      }
      r4 = env;
      r10 = arg2;
      r7 = Reflect.apply(r7, r1, [r6]);
      r6 = H.globalValue("HermesInternal");
      r6 = r6.concat;
      r9 = ":";
      r8 = "";
      r7 = Reflect.apply(r6, r8, [r11, r9, r7]);
      r6 = H.globalValue("encodeURIComponent");
      r6 = Reflect.apply(r6, r1, [r10]);
      r5 = H.globalValue("HermesInternal");
      r5 = r5.concat;
      r6 = Reflect.apply(r5, r8, [r7, r9, r6]);
      r5 = r4[18];
      r4 = r5.get;
      r4 = Reflect.apply(r4, r5, [r6]);
      if (!(r4)) {
        r4 = 0;
      }
      return r4;
    }, env);
  }

  // F10560 · modelCatalogGeneration
  function make10560(env) {
    return H.capture(function modelCatalogGeneration(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arg1;
      r4 = env;
      r6 = r4[19];
      r5 = r6.get;
      r4 = globalThis;
      r9 = H.globalValue("encodeURIComponent");
      r11 = r7.deviceId;
      r2 = null;
      r3 = r11 == r2;
      r1 = void 0;
      r8 = void 0;
      if (!(r3)) {
        r10 = r11.trim;
        r8 = Reflect.apply(r10, r11, []);
      }
      if (!(r8)) {
        r8 = "legacy-device";
      }
      r10 = Reflect.apply(r9, r1, [r8]);
      r8 = H.globalValue("encodeURIComponent");
      r11 = r7.instanceId;
      r2 = r11 == r2;
      r7 = void 0;
      if (!(r2)) {
        r9 = r11.trim;
        r7 = Reflect.apply(r9, r11, []);
      }
      if (!(r7)) {
        r7 = "legacy-instance";
      }
      r9 = Reflect.apply(r8, r1, [r7]);
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r7 = ":";
      r4 = "";
      r4 = Reflect.apply(r8, r4, [r10, r7, r9]);
      r4 = Reflect.apply(r5, r6, [r4]);
      if (!(r4)) {
        r4 = 0;
      }
      return r4;
    }, env);
  }

  // F10561 · isModelCatalogGenerationCurrent
  function make10561(env) {
    return H.capture(function isModelCatalogGenerationCurrent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arg1;
      r4 = env;
      r6 = r4[19];
      r5 = r6.get;
      r4 = globalThis;
      r9 = H.globalValue("encodeURIComponent");
      r11 = r7.deviceId;
      r2 = null;
      r3 = r11 == r2;
      r1 = void 0;
      r8 = void 0;
      if (!(r3)) {
        r10 = r11.trim;
        r8 = Reflect.apply(r10, r11, []);
      }
      if (!(r8)) {
        r8 = "legacy-device";
      }
      r10 = Reflect.apply(r9, r1, [r8]);
      r8 = H.globalValue("encodeURIComponent");
      r11 = r7.instanceId;
      r2 = r11 == r2;
      r7 = void 0;
      if (!(r2)) {
        r9 = r11.trim;
        r7 = Reflect.apply(r9, r11, []);
      }
      if (!(r7)) {
        r7 = "legacy-instance";
      }
      r9 = Reflect.apply(r8, r1, [r7]);
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r7 = ":";
      r4 = "";
      r4 = Reflect.apply(r8, r4, [r10, r7, r9]);
      r5 = Reflect.apply(r5, r6, [r4]);
      if (!(r5)) {
        r5 = 0;
      }
      r4 = arg2;
      r1 = r4 === r5;
      return r1;
    }, env);
  }

  // F10562 · beginModelRequest
  function make10562(env) {
    return H.capture(function beginModelRequest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env;
      r3 = r1[15];
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (!(r1)) {
        r1 = 0;
      }
      r0 = 1;
      r1 = r1 + r0;
      r2 = r3.set;
      r2 = Reflect.apply(r2, r3, [r4, r1]);
      return r1;
    }, env);
  }

  // F10563 · isCurrentModelRequest
  function make10563(env) {
    return H.capture(function isCurrentModelRequest(arg1, arg2) {
      const value = env[15];
      const get_get = value.get;
      const value2 = Reflect.apply(get_get, value, [arg1]);
      return value2 === arg2;
    }, env);
  }

  // F10564 · isModelSessionGenerationCurrent
  function make10564(env) {
    return H.capture(function isModelSessionGenerationCurrent(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r10 = arg1;
      r6 = globalThis;
      r7 = H.globalValue("encodeURIComponent");
      r9 = r10.deviceId;
      r3 = null;
      r1 = r9 == r3;
      r2 = void 0;
      r5 = void 0;
      if (!(r1)) {
        r8 = r9.trim;
        r5 = Reflect.apply(r8, r9, []);
      }
      if (!(r5)) {
        r5 = "legacy-device";
      }
      r11 = Reflect.apply(r7, r2, [r5]);
      r9 = H.globalValue("encodeURIComponent");
      r8 = r10.instanceId;
      r1 = r8 == r3;
      r7 = void 0;
      if (!(r1)) {
        r5 = r8.trim;
        r7 = Reflect.apply(r5, r8, []);
      }
      if (!(r7)) {
        r7 = "legacy-instance";
      }
      r5 = env;
      r8 = arg2;
      r9 = Reflect.apply(r9, r2, [r7]);
      r7 = H.globalValue("HermesInternal");
      r7 = r7.concat;
      r13 = ":";
      r12 = "";
      r9 = Reflect.apply(r7, r12, [r11, r13, r9]);
      r7 = H.globalValue("encodeURIComponent");
      r8 = Reflect.apply(r7, r2, [r8]);
      r7 = H.globalValue("HermesInternal");
      r7 = r7.concat;
      r7 = Reflect.apply(r7, r12, [r9, r13, r8]);
      r9 = r5[16];
      r8 = r9.has;
      r8 = Reflect.apply(r8, r9, [r7]);
      r1 = !r8;
      if (!(r8)) {
        r9 = r5[17];
        r8 = r9.has;
        r14 = H.globalValue("encodeURIComponent");
        r16 = r10.deviceId;
        r4 = r16 == r3;
        r11 = void 0;
        if (!(r4)) {
          r15 = r16.trim;
          r11 = Reflect.apply(r15, r16, []);
        }
        if (!(r11)) {
          r11 = "legacy-device";
        }
        r11 = Reflect.apply(r14, r2, [r11]);
        r14 = H.globalValue("encodeURIComponent");
        r16 = r10.instanceId;
        r3 = r16 == r3;
        r10 = void 0;
        if (!(r3)) {
          r15 = r16.trim;
          r10 = Reflect.apply(r15, r16, []);
        }
        if (!(r10)) {
          r10 = "legacy-instance";
        }
        r10 = Reflect.apply(r14, r2, [r10]);
        r6 = H.globalValue("HermesInternal");
        r6 = r6.concat;
        r6 = Reflect.apply(r6, r12, [r11, r13, r10]);
        r6 = Reflect.apply(r8, r9, [r6]);
        r1 = !r6;
      }
      if (r1) {
        r6 = r5[18];
        r5 = r6.get;
        r6 = Reflect.apply(r5, r6, [r7]);
        if (!(r6)) {
          r6 = 0;
        }
        r5 = arg3;
        r1 = r5 === r6;
      }
      return r1;
    }, env);
  }

  // F10565 · isModelSessionArchived
  function make10565(env) {
    return H.capture(function isModelSessionArchived(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r5 = env;
      r7 = arg1;
      r8 = r5[16];
      r6 = r8.has;
      r4 = globalThis;
      r9 = H.globalValue("encodeURIComponent");
      r11 = r7.deviceId;
      r1 = null;
      r2 = r11 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r10 = r11.trim;
        r3 = Reflect.apply(r10, r11, []);
      }
      if (!(r3)) {
        r3 = "legacy-device";
      }
      r13 = Reflect.apply(r9, r0, [r3]);
      r9 = H.globalValue("encodeURIComponent");
      r11 = r7.instanceId;
      r2 = r11 == r1;
      r3 = void 0;
      if (!(r2)) {
        r10 = r11.trim;
        r3 = Reflect.apply(r10, r11, []);
      }
      if (!(r3)) {
        r3 = "legacy-instance";
      }
      r11 = arg2;
      r12 = Reflect.apply(r9, r0, [r3]);
      r3 = H.globalValue("HermesInternal");
      r3 = r3.concat;
      r10 = ":";
      r9 = "";
      r12 = Reflect.apply(r3, r9, [r13, r10, r12]);
      r3 = H.globalValue("encodeURIComponent");
      r11 = Reflect.apply(r3, r0, [r11]);
      r3 = H.globalValue("HermesInternal");
      r3 = r3.concat;
      r3 = Reflect.apply(r3, r9, [r12, r10, r11]);
      r3 = Reflect.apply(r6, r8, [r3]);
      if (!(r3)) {
        r6 = r5[17];
        r5 = r6.has;
        r11 = H.globalValue("encodeURIComponent");
        r13 = r7.deviceId;
        r2 = r13 == r1;
        r8 = void 0;
        if (!(r2)) {
          r12 = r13.trim;
          r8 = Reflect.apply(r12, r13, []);
        }
        if (!(r8)) {
          r8 = "legacy-device";
        }
        r8 = Reflect.apply(r11, r0, [r8]);
        r11 = H.globalValue("encodeURIComponent");
        r13 = r7.instanceId;
        r1 = r13 == r1;
        r7 = void 0;
        if (!(r1)) {
          r12 = r13.trim;
          r7 = Reflect.apply(r12, r13, []);
        }
        if (!(r7)) {
          r7 = "legacy-instance";
        }
        r7 = Reflect.apply(r11, r0, [r7]);
        r4 = H.globalValue("HermesInternal");
        r4 = r4.concat;
        r4 = Reflect.apply(r4, r9, [r8, r10, r7]);
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      return r3;
    }, env);
  }

  // F10566 · getModelSelectionMemoryCache
  function make10566(env) {
    return H.capture(function getModelSelectionMemoryCache(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = env;
      r2 = r0[10];
      r0 = r2.get;
      r0 = Reflect.apply(r0, r2, [r3]);
      if (r0) {
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r3]);
        r1 = r2.set;
        r1 = Reflect.apply(r1, r2, [r3, r0]);
      }
      return r0;
    }, env);
  }

  // F10567 · setModelSelectionMemoryCache
  function make10567(env) {
    return H.capture(function setModelSelectionMemoryCache(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = arg1;
            r4 = r3[11];
            r2 = r4.delete;
            r2 = Reflect.apply(r2, r4, [r6]);
            r2 = r3[10];
            r4 = r2.delete;
            r4 = Reflect.apply(r4, r2, [r6]);
            r5 = r2.set;
            r4 = arg2;
            r4 = Reflect.apply(r5, r2, [r6, r4]);
            r2 = r2.size;
            r0 = r3[8];
            r1 = void 0;
            if (!(r2 > r0)) { block = 117; continue; }
          case 63:
            r2 = r3[10];
            r4 = r2.keys;
            r5 = Reflect.apply(r4, r2, []);
            r4 = r5.next;
            r4 = Reflect.apply(r4, r5, []);
            r5 = r4.value;
            if (r5 === r1) { block = 117; continue; }
            r4 = r2.delete;
            r4 = Reflect.apply(r4, r2, [r5]);
            r2 = r2.size;
            r0 = r3[8];
            if (r2 > r0) { block = 63; continue; }
          case 117:
            return r1;
        }
      }
    }, env);
  }

  // F10568 · deleteModelSelectionMemoryCache
  function make10568(env) {
    return H.capture(function deleteModelSelectionMemoryCache(arg1) {
      const value = env[11];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      const value2 = env[10];
      const get_delete2 = value2.delete;
      Reflect.apply(get_delete2, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F10569 · getModelCatalogMemoryCache
  function make10569(env) {
    return H.capture(function getModelCatalogMemoryCache(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = env;
      r2 = r0[12];
      r0 = r2.get;
      r0 = Reflect.apply(r0, r2, [r3]);
      if (r0) {
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r3]);
        r1 = r2.set;
        r1 = Reflect.apply(r1, r2, [r3, r0]);
      }
      return r0;
    }, env);
  }

  // F10570 · setModelCatalogMemoryCache
  function make10570(env) {
    return H.capture(function setModelCatalogMemoryCache(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = arg1;
            r2 = r3[12];
            r4 = r2.delete;
            r4 = Reflect.apply(r4, r2, [r6]);
            r5 = r2.set;
            r4 = arg2;
            r4 = Reflect.apply(r5, r2, [r6, r4]);
            r2 = r2.size;
            r0 = 32;
            r1 = void 0;
            if (!(r2 > r0)) { block = 98; continue; }
          case 48:
            r2 = r3[12];
            r4 = r2.keys;
            r5 = Reflect.apply(r4, r2, []);
            r4 = r5.next;
            r4 = Reflect.apply(r4, r5, []);
            r5 = r4.value;
            if (r5 === r1) { block = 98; continue; }
            r4 = r2.delete;
            r4 = Reflect.apply(r4, r2, [r5]);
            r2 = r2.size;
            if (r2 > r0) { block = 48; continue; }
          case 98:
            return r1;
        }
      }
    }, env);
  }

  // F10571 · modelCacheKey
  function make10571(env) {
    return H.capture(function modelCacheKey(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_identitySegment = value4.identitySegment;
      const value5 = get_identitySegment(arg1);
      const value6 = "@dsh/model-cache/v1/" + value5;
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value7 = global_encodeURIComponent(arg2);
      const value8 = value6 + "/";
      return value8 + value7;
    }, env);
  }

  // F10572 · modelCatalogCacheKey
  function make10572(env) {
    return H.capture(function modelCatalogCacheKey(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_identitySegment = value4.identitySegment;
      const value5 = get_identitySegment(arg1);
      const value6 = "@dsh/model-cache/v1/" + value5;
      return value6 + "/catalog";
    }, env);
  }

  // F10573 · markModelSessionActive
  function make10573(env) {
    return H.capture(function markModelSessionActive(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = arg1;
      r5 = globalThis;
      r7 = H.globalValue("encodeURIComponent");
      r9 = r4.deviceId;
      r2 = null;
      r3 = r9 == r2;
      r1 = void 0;
      r6 = void 0;
      if (!(r3)) {
        r8 = r9.trim;
        r6 = Reflect.apply(r8, r9, []);
      }
      if (!(r6)) {
        r6 = "legacy-device";
      }
      r11 = Reflect.apply(r7, r1, [r6]);
      r8 = H.globalValue("encodeURIComponent");
      r9 = r4.instanceId;
      r3 = r9 == r2;
      r6 = void 0;
      if (!(r3)) {
        r7 = r9.trim;
        r6 = Reflect.apply(r7, r9, []);
      }
      if (!(r6)) {
        r6 = "legacy-instance";
      }
      r7 = arg2;
      r8 = Reflect.apply(r8, r1, [r6]);
      r6 = H.globalValue("HermesInternal");
      r6 = r6.concat;
      r10 = ":";
      r9 = "";
      r8 = Reflect.apply(r6, r9, [r11, r10, r8]);
      r6 = H.globalValue("encodeURIComponent");
      r7 = Reflect.apply(r6, r1, [r7]);
      r6 = H.globalValue("HermesInternal");
      r6 = r6.concat;
      r7 = Reflect.apply(r6, r9, [r8, r10, r7]);
      r8 = H.globalValue("encodeURIComponent");
      r12 = r4.deviceId;
      r3 = r12 == r2;
      r6 = void 0;
      if (!(r3)) {
        r11 = r12.trim;
        r6 = Reflect.apply(r11, r12, []);
      }
      if (!(r6)) {
        r6 = "legacy-device";
      }
      r8 = Reflect.apply(r8, r1, [r6]);
      r11 = H.globalValue("encodeURIComponent");
      r12 = r4.instanceId;
      r2 = r12 == r2;
      r6 = void 0;
      if (!(r2)) {
        r4 = r12.trim;
        r6 = Reflect.apply(r4, r12, []);
      }
      if (!(r6)) {
        r6 = "legacy-instance";
      }
      r4 = env;
      r6 = Reflect.apply(r11, r1, [r6]);
      r5 = H.globalValue("HermesInternal");
      r5 = r5.concat;
      r8 = Reflect.apply(r5, r9, [r8, r10, r6]);
      r6 = r4[17];
      r5 = r6.delete;
      r5 = Reflect.apply(r5, r6, [r8]);
      r6 = r4[16];
      r5 = r6.delete;
      r5 = Reflect.apply(r5, r6, [r7]);
      if (r5) {
        r6 = r4[18];
        r5 = r6.set;
        r4 = r6.get;
        r4 = Reflect.apply(r4, r6, [r7]);
        if (!(r4)) {
          r4 = 0;
        }
        r0 = 1;
        r4 = r4 + r0;
        r4 = Reflect.apply(r5, r6, [r7, r4]);
      }
      return r1;
    }, env);
  }

  // F10574 · clearModelCacheForSession
  function make10574(env) {
    return H.capture(function clearModelCacheForSession(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r9 = arg1;
      r5 = globalThis;
      r7 = H.globalValue("encodeURIComponent");
      r10 = r9.deviceId;
      r3 = null;
      r4 = r10 == r3;
      r2 = void 0;
      r6 = void 0;
      if (!(r4)) {
        r8 = r10.trim;
        r6 = Reflect.apply(r8, r10, []);
      }
      if (!(r6)) {
        r6 = "legacy-device";
      }
      r11 = Reflect.apply(r7, r2, [r6]);
      r10 = H.globalValue("encodeURIComponent");
      r7 = r9.instanceId;
      r3 = r7 == r3;
      r8 = void 0;
      if (!(r3)) {
        r6 = r7.trim;
        r8 = Reflect.apply(r6, r7, []);
      }
      if (!(r8)) {
        r8 = "legacy-instance";
      }
      r6 = env;
      r7 = arg2;
      r10 = Reflect.apply(r10, r2, [r8]);
      r8 = H.globalValue("HermesInternal");
      r8 = r8.concat;
      r13 = ":";
      r12 = "";
      r11 = Reflect.apply(r8, r12, [r11, r13, r10]);
      r8 = H.globalValue("encodeURIComponent");
      r10 = Reflect.apply(r8, r2, [r7]);
      r8 = H.globalValue("HermesInternal");
      r8 = r8.concat;
      r11 = Reflect.apply(r8, r12, [r11, r13, r10]);
      r10 = r6[16];
      r8 = r10.add;
      r8 = Reflect.apply(r8, r10, [r11]);
      r12 = r6[18];
      r10 = r12.set;
      r8 = r12.get;
      r8 = Reflect.apply(r8, r12, [r11]);
      if (!(r8)) {
        r8 = 0;
      }
      r0 = 1;
      r8 = r8 + r0;
      r8 = Reflect.apply(r10, r12, [r11, r8]);
      r10 = r6[10];
      r8 = r10.delete;
      r8 = Reflect.apply(r8, r10, [r11]);
      r10 = r6[13];
      r8 = r10.delete;
      r8 = Reflect.apply(r8, r10, [r11]);
      r10 = r6[14];
      r8 = r10.delete;
      r8 = Reflect.apply(r8, r10, [r11]);
      r12 = r6[15];
      r8 = r12.get;
      r8 = Reflect.apply(r8, r12, [r11]);
      if (!(r8)) {
        r8 = 0;
      }
      r10 = r8 + r0;
      r8 = r12.set;
      r8 = Reflect.apply(r8, r12, [r11, r10]);
      r10 = r6[20];
      r8 = r10.delete;
      r8 = Reflect.apply(r8, r10, [r11]);
      r10 = r6[0];
      r8 = r6[1];
      r6 = r8[3];
      r6 = Reflect.apply(r10, r2, [r6]);
      r6 = r6.removeByKey;
      r8 = r8[3];
      r8 = Reflect.apply(r10, r2, [r8]);
      r8 = r8.identitySegment;
      r9 = Reflect.apply(r8, r2, [r9]);
      r8 = "@dsh/model-cache/v1/";
      r8 = r8 + r9;
      r5 = H.globalValue("encodeURIComponent");
      r7 = Reflect.apply(r5, r2, [r7]);
      r5 = "/";
      r5 = r8 + r5;
      r5 = r5 + r7;
      r5 = Reflect.apply(r6, r2, [r5]);
      return r5;
    }, env);
  }

  // F10575 · removeModelSelectionCache
  function make10575(env) {
    return H.capture(function removeModelSelectionCache(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("encodeURIComponent");
      r8 = r7.deviceId;
      r1 = null;
      r2 = r8 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r6 = r8.trim;
        r4 = Reflect.apply(r6, r8, []);
      }
      if (!(r4)) {
        r4 = "legacy-device";
      }
      r9 = Reflect.apply(r5, r0, [r4]);
      r8 = H.globalValue("encodeURIComponent");
      r5 = r7.instanceId;
      r1 = r5 == r1;
      r6 = void 0;
      if (!(r1)) {
        r4 = r5.trim;
        r6 = Reflect.apply(r4, r5, []);
      }
      if (!(r6)) {
        r6 = "legacy-instance";
      }
      r4 = env;
      r5 = arg2;
      r8 = Reflect.apply(r8, r0, [r6]);
      r6 = H.globalValue("HermesInternal");
      r6 = r6.concat;
      r11 = ":";
      r10 = "";
      r9 = Reflect.apply(r6, r10, [r9, r11, r8]);
      r6 = H.globalValue("encodeURIComponent");
      r8 = Reflect.apply(r6, r0, [r5]);
      r6 = H.globalValue("HermesInternal");
      r6 = r6.concat;
      r9 = Reflect.apply(r6, r10, [r9, r11, r8]);
      r8 = r4[10];
      r6 = r8.delete;
      r6 = Reflect.apply(r6, r8, [r9]);
      r8 = r4[20];
      r6 = r8.delete;
      r6 = Reflect.apply(r6, r8, [r9]);
      r8 = r4[0];
      r6 = r4[1];
      r4 = r6[3];
      r4 = Reflect.apply(r8, r0, [r4]);
      r4 = r4.removeByKey;
      r6 = r6[3];
      r6 = Reflect.apply(r8, r0, [r6]);
      r6 = r6.identitySegment;
      r7 = Reflect.apply(r6, r0, [r7]);
      r6 = "@dsh/model-cache/v1/";
      r6 = r6 + r7;
      r3 = H.globalValue("encodeURIComponent");
      r5 = Reflect.apply(r3, r0, [r5]);
      r3 = "/";
      r3 = r6 + r3;
      r3 = r3 + r5;
      r3 = Reflect.apply(r4, r0, [r3]);
      return r3;
    }, env);
  }

  // F10576 · dropModelCatalogCache
  function make10576(env) {
    return H.capture(function dropModelCatalogCache(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[36];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10577 · _dropModelCatalogCache
  function make10577(env) {
    return H.capture(function _dropModelCatalogCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22691(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[36] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F10578 · text
  function make10578(env) {
    return H.capture(function text(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = typeof r2 === "string";
      if (!(!(typeof r2 === "string"))) {
        r3 = arg2;
        r2 = r2.length;
        r0 = r2 <= r3;
      }
      return r0;
    }, env);
  }

  // F10579 · isSelection
  function make10579(env) {
    return H.capture(function isSelection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = env;
      r5 = arg1;
      r7 = r6[0];
      r6 = r6[1];
      r6 = r6[3];
      r3 = void 0;
      r6 = Reflect.apply(r7, r3, [r6]);
      r6 = r6.isRecord;
      r6 = Reflect.apply(r6, r3, [r5]);
      if (r6) {
        r6 = r5.provider;
        r2 = typeof r6 === "string";
        if (!(!(typeof r6 === "string"))) {
          r6 = r6.length;
          r0 = 256;
          r2 = r6 <= r0;
        }
        if (r2) {
          r6 = r5.provider;
          r6 = r6.length;
          r0 = 0;
          if (!(r6 === r0)) {
            r6 = r5.model;
            r2 = typeof r6 === "string";
            if (!(!(typeof r6 === "string"))) {
              r6 = r6.length;
              r1 = 512;
              r2 = r6 <= r1;
            }
            if (r2) {
              r6 = r5.model;
              r6 = r6.length;
              if (!(r6 === r0)) {
                r6 = r5.reasoningEffort;
                r3 = r6 === r3;
                if (!(r3)) {
                  r5 = r5.reasoningEffort;
                  r2 = typeof r5 === "string";
                  if (!(!(typeof r5 === "string"))) {
                    r5 = r5.length;
                    r0 = 256;
                    r2 = r5 <= r0;
                  }
                  r3 = r2;
                }
                return r3;
              }
            }
          }
        }
      }
      r3 = false;
      return r3;
    }, env);
  }

  // F10580 · isModelEntry
  function make10580(env) {
    return H.capture(function isModelEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r6 = arg1;
            r8 = r5[0];
            r7 = r5[1];
            r9 = r7[3];
            r3 = void 0;
            r9 = Reflect.apply(r8, r3, [r9]);
            r9 = r9.isRecord;
            r9 = Reflect.apply(r9, r3, [r6]);
            if (!r9) { block = 802; continue; }
            r9 = r6.id;
            r2 = typeof r9 === "string";
            if (!(typeof r9 === "string")) { block = 75; continue; }
            r9 = r9.length;
            r0 = 512;
            r2 = r9 <= r0;
          case 75:
            if (!r2) { block = 802; continue; }
            r9 = r6.name;
            r2 = typeof r9 === "string";
            if (!(typeof r9 === "string")) { block = 114; continue; }
            r9 = r9.length;
            r0 = 512;
            r2 = r9 <= r0;
          case 114:
            if (!r2) { block = 802; continue; }
            r9 = r6.id;
            r9 = r9.length;
            r0 = 0;
            if (r9 === r0) { block = 802; continue; }
            r9 = r6.description;
            if (r9 === r3) { block = 188; continue; }
            r9 = r6.description;
            r2 = typeof r9 === "string";
            if (!(typeof r9 === "string")) { block = 181; continue; }
            r9 = r9.length;
            r1 = 8192;
            r2 = r9 <= r1;
          case 181:
            if (r2) { block = 188; continue; }
            r2 = false;
            return r2;
          case 188:
            r9 = r6.vendor;
            if (r9 === r3) { block = 253; continue; }
            r9 = r6.vendor;
            r2 = typeof r9 === "string";
            if (!(typeof r9 === "string")) { block = 229; continue; }
            r9 = r9.length;
            r1 = 128;
            r2 = r9 <= r1;
          case 229:
            if (!r2) { block = 798; continue; }
            r9 = r6.vendor;
            r9 = r9.length;
            if (r9 === r0) { block = 798; continue; }
          case 253:
            r9 = r6.badge;
            if (r9 === r3) { block = 438; continue; }
            r9 = r7[3];
            r9 = Reflect.apply(r8, r3, [r9]);
            r10 = r9.isRecord;
            r9 = r6.badge;
            r9 = Reflect.apply(r10, r3, [r9]);
            if (!r9) { block = 337; continue; }
            r9 = r6.badge;
            r9 = r9.text;
            r2 = typeof r9 === "string";
            if (!(typeof r9 === "string")) { block = 334; continue; }
            r9 = r9.length;
            r0 = 512;
            r2 = r9 <= r0;
          case 334:
            if (r2) { block = 341; continue; }
          case 337:
            r2 = false;
            return r2;
          case 341:
            r9 = r6.badge;
            r9 = r9.tone;
            if (r9 === r3) { block = 438; continue; }
            r9 = r6.badge;
            r10 = r9.tone;
            r9 = "neutral";
            if (r10 === r9) { block = 438; continue; }
            r9 = r6.badge;
            r10 = r9.tone;
            r9 = "info";
            if (r10 === r9) { block = 438; continue; }
            r9 = r6.badge;
            r10 = r9.tone;
            r9 = "success";
            if (r10 === r9) { block = 438; continue; }
            r9 = r6.badge;
            r10 = r9.tone;
            r9 = "warning";
            if (r10 === r9) { block = 438; continue; }
            r2 = false;
            return r2;
          case 438:
            r9 = r6.vision;
            if (r9 === r3) { block = 462; continue; }
            r9 = r6.vision;
            if (!(typeof r9 === "boolean")) { block = 794; continue; }
          case 462:
            r9 = r6.tag;
            if (r9 === r3) { block = 511; continue; }
            r9 = r6.tag;
            r2 = typeof r9 === "string";
            if (!(typeof r9 === "string")) { block = 504; continue; }
            r9 = r9.length;
            r0 = 256;
            r2 = r9 <= r0;
          case 504:
            if (r2) { block = 511; continue; }
            r2 = false;
            return r2;
          case 511:
            r9 = r6.group;
            if (r9 === r3) { block = 562; continue; }
            r9 = r6.group;
            r2 = typeof r9 === "string";
            if (!(typeof r9 === "string")) { block = 555; continue; }
            r9 = r9.length;
            r0 = 256;
            r2 = r9 <= r0;
          case 555:
            if (r2) { block = 562; continue; }
            r2 = false;
            return r2;
          case 562:
            r9 = r6.hidden;
            if (r9 === r3) { block = 586; continue; }
            r9 = r6.hidden;
            if (!(typeof r9 === "boolean")) { block = 790; continue; }
          case 586:
            r9 = r6.reasoning;
            if (r9 === r3) { block = 786; continue; }
            r7 = r7[3];
            r7 = Reflect.apply(r8, r3, [r7]);
            r8 = r7.isRecord;
            r7 = r6.reasoning;
            r7 = Reflect.apply(r8, r3, [r7]);
            if (!r7) { block = 782; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r7 = r6.reasoning;
            r7 = r7.efforts;
            r7 = Reflect.apply(r8, r9, [r7]);
            if (!r7) { block = 782; continue; }
            r7 = r6.reasoning;
            r7 = r7.efforts;
            r7 = r7.length;
            r2 = r5[7];
            if (r7 > r2) { block = 782; continue; }
            r7 = r6.reasoning;
            r7 = r7.defaultEffort;
            if (r7 === r3) { block = 752; continue; }
            r7 = r6.reasoning;
            r7 = r7.defaultEffort;
            r3 = typeof r7 === "string";
            if (!(typeof r7 === "string")) { block = 745; continue; }
            r7 = r7.length;
            r0 = 256;
            r3 = r7 <= r0;
          case 745:
            if (r3) { block = 752; continue; }
            r3 = false;
            return r3;
          case 752:
            r6 = r6.reasoning;
            r7 = r6.efforts;
            r6 = r7.every;
            r5 = make22692(r5);
            r5 = Reflect.apply(r6, r7, [r5]);
            return r5;
          case 782:
            r3 = false;
            return r3;
          case 786:
            r3 = true;
            return r3;
          case 790:
            r3 = false;
            return r3;
          case 794:
            r3 = false;
            return r3;
          case 798:
            r3 = false;
            return r3;
          case 802:
            r3 = false;
            return r3;
        }
      }
    }, env);
  }

  // F10581 · isGroups
  function make10581(env) {
    return H.capture(function isGroups(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r1 = r3.isArray;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (r1) {
        r3 = r4.length;
        r0 = r2[5];
        r1 = r3 <= r0;
      }
      if (r1) {
        r3 = r4.every;
        r2 = make22693(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F10582 · sanitizeSelection
  function make10582(env) {
    return H.capture(function sanitizeSelection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = {provider: null, model: null};
      r2 = r4.provider;
      r1.provider = r2;
      r2 = r4.model;
      r1.model = r2;
      r2 = r4.reasoningEffort;
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = {};
      } else {
        r3 = {reasoningEffort: null};
        r4 = r4.reasoningEffort;
        r3.reasoningEffort = r4;
        r2 = r3;
      }
      r6 = r1;
      r5 = r2;
      r2 = H.spread(r6, r5);
      return r1;
    }, env);
  }

  // F10583 · sanitizeRoutableProviders
  function make10583(env) {
    return H.capture(function sanitizeRoutableProviders(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("Array");
      r4 = r5.isArray;
      r4 = Reflect.apply(r4, r5, [r6]);
      r2 = void 0;
      if (!(r4)) {
        return r2;
      }
      r4 = H.globalValue("Set");
      r5 = r6.filter;
      r3 = make22694(r2);
      r5 = Reflect.apply(r5, r6, [r3]);
      r3 = r5.slice;
      r1 = 128;
      r0 = 0;
      r6 = Reflect.apply(r3, r5, [r0, r1]);
      r5 = r6.map;
      r3 = make22695(r2);
      r9 = Reflect.apply(r5, r6, [r3]);
      r5 = void 0;
      r10 = r5;
      r4 = Reflect.construct(r4, [r9]);
      r3 = [];
      r8 = H.isObject(r4) ? r4 : r5;
      r9 = r3;
      r7 = 0;
      r0 = H.append(r9, r8, r7);
      return r3;
    }, env);
  }

  // F10584 · sanitizeVendors
  function make10584(env) {
    return H.capture(function sanitizeVendors(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r5 = arg1;
              r0 = void 0;
              r8 = void 0;
              r7 = void 0;
              r2 = r9[0];
              r1 = r9[1];
              r1 = r1[3];
              r1 = Reflect.apply(r2, r0, [r1]);
              r1 = r1.isRecord;
              r1 = Reflect.apply(r1, r0, [r5]);
              if (r1) { block = 45; continue; }
              return r0;
            case 45:
              handler = -1;
              r1 = {};
              r2 = globalThis;
              r4 = H.globalValue("Object");
              r3 = r4.entries;
              r3 = Reflect.apply(r3, r4, [r5]);
              r6 = r3;
              r4 = H.begin(r6);
              r5 = 8000;
              r3 = 128;
            case 80:
              handler = -1;
              r10 = r6;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r10 = r4;
              if (r10 === r0) { block = 307; continue; }
              handler = 300;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r0;
              r12 = void 0;
              if (r11) { block = 125; continue; }
              r12 = r14;
            case 125:
              handler = 300;
              r8 = r12;
              r12 = void 0;
              if (r11) { block = 158; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r0;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 158; continue; }
              r12 = r14;
              r11 = r13;
            case 158:
              handler = 300;
              r7 = r12;
              if (r11) { block = 167; continue; }
              H.close(r10, false);
            case 167:
              handler = 300;
              r10 = r8;
              if (!r10) { block = 256; continue; }
              r11 = r9[0];
              r10 = r9[1];
              r10 = r10[3];
              r10 = Reflect.apply(r11, r0, [r10]);
              r11 = r10.isRecord;
              r10 = r7;
              r10 = Reflect.apply(r11, r0, [r10]);
              if (!r10) { block = 256; continue; }
              r11 = r9[37];
              r10 = r7;
              r10 = r10.name;
              r10 = Reflect.apply(r11, r0, [r10, r3]);
              if (!r10) { block = 256; continue; }
              r10 = r7;
              r10 = r10.icon;
              r10 = Reflect.apply(r11, r0, [r10, r5]);
              if (!r10) { block = 256; continue; }
              r10 = r7;
              r10 = r10.icon;
              if (r10) { block = 261; continue; }
            case 256:
              handler = 300;
              block = 80; continue;
            case 261:
              handler = 300;
              r11 = r8;
              r10 = {name: null, icon: null};
              r12 = r7;
              r13 = r12.name;
              r10.name = r13;
              r12 = r12.icon;
              r10.icon = r12;
              r1[r11] = r10;
              block = 80; continue;
            case 300:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 307:
              handler = -1;
              r3 = H.globalValue("Object");
              r2 = r3.keys;
              r2 = Reflect.apply(r2, r3, [r1]);
              r3 = r2.length;
              r2 = 0;
              r2 = r3 > r2;
              r0 = void 0;
              if (!r2) { block = 342; continue; }
              r0 = r1;
            case 342:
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

  // F10585 · sanitizeGroups
  function make10585(env) {
    return H.capture(function sanitizeGroups(arg1) {
      const get_map = arg1.map;
      const value = make22696(void 0);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F10586 · parse
  function make10586(env) {
    return H.capture(function parse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = void 0;
              r3 = void 0;
              r2 = void 0;
              r6 = void 0;
              handler = 398;
              r5 = env;
              r8 = arg1;
              if (!r8) { block = 33; continue; }
              r1 = r8.length;
              r0 = r5[4];
              if (r1 > r0) { block = 394; continue; }
            case 33:
              handler = 398;
              r0 = null;
              r4 = null;
              if (!r8) { block = 58; continue; }
              r1 = globalThis;
              r7 = H.globalValue("JSON");
              r1 = r7.parse;
              r4 = Reflect.apply(r1, r7, [r8]);
            case 58:
              handler = 398;
              r3 = r4;
              r7 = r5[0];
              r1 = r5[1];
              r1 = r1[3];
              r1 = Reflect.apply(r7, r9, [r1]);
              r1 = r1.isRecord;
              r1 = Reflect.apply(r1, r9, [r4]);
              if (!r1) { block = 133; continue; }
              r4 = r5[40];
              r1 = r3;
              r1 = r1.groups;
              r1 = Reflect.apply(r4, r9, [r1]);
              if (!r1) { block = 133; continue; }
              r4 = r5[38];
              r1 = r3;
              r1 = r1.current;
              r1 = Reflect.apply(r4, r9, [r1]);
              if (r1) { block = 135; continue; }
            case 133:
              handler = -1;
              return r0;
            case 135:
              handler = 398;
              r1 = r3;
              r1 = r1.savedAt;
              r2 = r1;
              if (!(typeof r1 === "number")) { block = 392; continue; }
              r1 = globalThis;
              r7 = H.globalValue("Number");
              r4 = r7.isSafeInteger;
              r1 = r2;
              r1 = Reflect.apply(r4, r7, [r1]);
              if (!r1) { block = 392; continue; }
              r4 = r2;
              r1 = 0;
              if (r4 < r1) { block = 392; continue; }
              r7 = r5[43];
              r4 = r3;
              r1 = r4.vendors;
              r6 = Reflect.apply(r7, r9, [r1]);
              r1 = {groups: null, current: null};
              r8 = r5[44];
              r7 = r4.groups;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1.groups = r7;
              r8 = r5[41];
              r7 = r4.current;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1.current = r7;
              r8 = r5[42];
              r4 = r4.routableProviders;
              r4 = Reflect.apply(r8, r9, [r4]);
              if (!(r4 === r9)) { block = 279; continue; }
              r4 = {};
              block = 306; continue;
            case 279:
              handler = 398;
              r5 = {routableProviders: null};
              r7 = r3;
              r7 = r7.routableProviders;
              r7 = Reflect.apply(r8, r9, [r7]);
              r5.routableProviders = r7;
              r4 = r5;
            case 306:
              handler = 398;
              r11 = r1;
              r10 = r4;
              r4 = H.spread(r11, r10);
              r4 = r6;
              if (r4) { block = 326; continue; }
              r4 = {};
              block = 339; continue;
            case 326:
              handler = 398;
              r5 = {vendors: null};
              r5.vendors = r6;
              r4 = r5;
            case 339:
              handler = 398;
              r11 = r1;
              r10 = r4;
              r4 = H.spread(r11, r10);
              r4 = r3.pending;
              r3 = true;
              if (r4 === r3) { block = 364; continue; }
              r3 = {};
              block = 374; continue;
            case 364:
              handler = 398;
              r3 = {pending: true};
            case 374:
              handler = 398;
              r11 = r1;
              r10 = r3;
              r3 = H.spread(r11, r10);
              H.own(r1, "savedAt", r2);
              handler = -1;
              return r1;
            case 392:
              handler = -1;
              return r0;
            case 394:
              handler = -1;
              r0 = null;
              return r0;
            case 398:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F10587 · loadModelCache
  function make10587(env) {
    return H.capture(function loadModelCache(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[46];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10588 · _loadModelCache
  function make10588(env) {
    return H.capture(function _loadModelCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22697(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[46] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F10589 · getModelCatalogCache
  function make10589(env) {
    return H.capture(function getModelCatalogCache(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = arg1;
      r4 = globalThis;
      r5 = H.globalValue("encodeURIComponent");
      r8 = r7.deviceId;
      r1 = null;
      r2 = r8 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r6 = r8.trim;
        r3 = Reflect.apply(r6, r8, []);
      }
      if (!(r3)) {
        r3 = "legacy-device";
      }
      r9 = Reflect.apply(r5, r0, [r3]);
      r6 = H.globalValue("encodeURIComponent");
      r8 = r7.instanceId;
      r2 = r8 == r1;
      r5 = void 0;
      if (!(r2)) {
        r3 = r8.trim;
        r5 = Reflect.apply(r3, r8, []);
      }
      if (!(r5)) {
        r5 = "legacy-instance";
      }
      r3 = env;
      r8 = Reflect.apply(r6, r0, [r5]);
      r4 = H.globalValue("HermesInternal");
      r6 = r4.concat;
      r5 = ":";
      r4 = "";
      r8 = Reflect.apply(r6, r4, [r9, r5, r8]);
      r6 = r3[12];
      r4 = r6.get;
      r4 = Reflect.apply(r4, r6, [r8]);
      if (r4) {
        r5 = r6.delete;
        r5 = Reflect.apply(r5, r6, [r8]);
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r8, r4]);
      }
      if (!(r4)) {
        r6 = r3[9];
        r5 = r6.get;
        r8 = r3[0];
        r3 = r3[1];
        r3 = r3[3];
        r3 = Reflect.apply(r8, r0, [r3]);
        r3 = r3.identitySegment;
        r7 = Reflect.apply(r3, r0, [r7]);
        r3 = "@dsh/model-cache/v1/";
        r7 = r3 + r7;
        r3 = "/catalog";
        r3 = r7 + r3;
        r3 = Reflect.apply(r5, r6, [r3]);
        if (!(r3)) {
          r3 = null;
        }
        return r3;
      }
      r3 = {groups: null, current: null, routableProviders: null, vendors: null};
      r5 = r4.groups;
      r3.groups = r5;
      r5 = r4.selection;
      r3.current = r5;
      r5 = r4.routableProviders;
      r3.routableProviders = r5;
      r5 = r4.vendors;
      r3.vendors = r5;
      r5 = r4.pending;
      r1 = true;
      if (!(r5 === r1)) {
        r5 = {};
      } else {
        r5 = {pending: true};
      }
      r12 = r3;
      r11 = r5;
      r5 = H.spread(r12, r11);
      r4 = r4.savedAt;
      H.own(r3, "savedAt", r4);
      return r3;
    }, env);
  }

  // F10590 · loadModelCatalogCache
  function make10590(env) {
    return H.capture(function loadModelCatalogCache(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[48];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10591 · _loadModelCatalogCache
  function make10591(env) {
    return H.capture(function _loadModelCatalogCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22698(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[48] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F10592 · saveModelCatalogCache
  function make10592(env) {
    return H.capture(function saveModelCatalogCache(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r0 = arg2;
              r4 = void 0;
              r2 = void 0;
              r3 = r5[40];
              r1 = r0.groups;
              r1 = Reflect.apply(r3, r4, [r1]);
              if (!r1) { block = 612; continue; }
              r3 = r5[38];
              r1 = r0.current;
              r1 = Reflect.apply(r3, r4, [r1]);
              if (!r1) { block = 612; continue; }
              r6 = arg1;
              r7 = r5[17];
              r3 = r7.has;
              r1 = r5[21];
              r1 = Reflect.apply(r1, r4, [r6]);
              r1 = Reflect.apply(r3, r7, [r1]);
              if (r1) { block = 612; continue; }
              r3 = r5[42];
              r1 = r0.routableProviders;
              r9 = Reflect.apply(r3, r4, [r1]);
              r1 = r9 !== r4;
              if (!r1) { block = 147; continue; }
              r7 = r9.includes;
              r3 = r0.current;
              r3 = r3.provider;
              r3 = Reflect.apply(r7, r9, [r3]);
              if (r3) { block = 147; continue; }
              r3 = globalThis;
              r7 = H.globalValue("Promise");
              r3 = r7.resolve;
              r3 = Reflect.apply(r3, r7, []);
              return r3;
            case 147:
              handler = -1;
              r7 = r5[43];
              r3 = r0.vendors;
              r7 = Reflect.apply(r7, r4, [r3]);
              r8 = {groups: null, current: null};
              r10 = r5[44];
              r3 = r0.groups;
              r3 = Reflect.apply(r10, r4, [r3]);
              r8.groups = r3;
              r10 = r5[41];
              r3 = r0.current;
              r3 = Reflect.apply(r10, r4, [r3]);
              r8.current = r3;
              if (r1) { block = 212; continue; }
              r1 = {};
              block = 225; continue;
            case 212:
              handler = -1;
              r3 = {routableProviders: null};
              r3.routableProviders = r9;
              r1 = r3;
            case 225:
              handler = -1;
              r12 = r8;
              r11 = r1;
              r1 = H.spread(r12, r11);
              if (r7) { block = 242; continue; }
              r1 = {};
              block = 255; continue;
            case 242:
              handler = -1;
              r3 = {vendors: null};
              r3.vendors = r7;
              r1 = r3;
            case 255:
              handler = -1;
              r12 = r8;
              r11 = r1;
              r1 = H.spread(r12, r11);
              r1 = r0.pending;
              r10 = true;
              if (r1 === r10) { block = 280; continue; }
              r1 = {};
              block = 290; continue;
            case 280:
              handler = -1;
              r1 = {pending: true};
            case 290:
              handler = -1;
              r12 = r8;
              r11 = r1;
              r1 = H.spread(r12, r11);
              r0 = r0.savedAt;
              r1 = null;
              if (!(r0 == r1)) { block = 329; continue; }
              r1 = globalThis;
              r3 = H.globalValue("Date");
              r1 = r3.now;
              r0 = Reflect.apply(r1, r3, []);
            case 329:
              handler = -1;
              H.own(r8, "savedAt", r0);
              handler = 591;
              r1 = H.scope(env);
              r0 = globalThis;
              r7 = H.globalValue("JSON");
              r3 = r7.stringify;
              r3 = Reflect.apply(r3, r7, [r8]);
              r2 = r3;
              r1[0] = r3;
              handler = -1;
              r3 = r2.length;
              r2 = r5[4];
              if (r3 > r2) { block = 574; continue; }
              r2 = r5[35];
              r3 = Reflect.apply(r2, r4, [r6]);
              r1[1] = r3;
              r2 = r5[24];
              r7 = Reflect.apply(r2, r4, [r6]);
              r1[2] = r7;
              r6 = r5[9];
              r2 = r6.set;
              r2 = Reflect.apply(r2, r6, [r3, r8]);
              r6 = r5[33];
              r2 = {selection: null, groups: null, routableProviders: null, vendors: null};
              r9 = r8.current;
              r2.selection = r9;
              r9 = r8.groups;
              r2.groups = r9;
              r9 = r8.routableProviders;
              r2.routableProviders = r9;
              r9 = r8.vendors;
              r2.vendors = r9;
              r9 = r8.pending;
              if (r9 === r10) { block = 486; continue; }
              r9 = {};
              block = 496; continue;
            case 486:
              handler = -1;
              r9 = {pending: true};
            case 496:
              handler = -1;
              r12 = r2;
              r11 = r9;
              r9 = H.spread(r12, r11);
              r8 = r8.savedAt;
              H.own(r2, "savedAt", r8);
              r2 = Reflect.apply(r6, r4, [r7, r2]);
              r6 = r5[0];
              r2 = r5[1];
              r2 = r2[3];
              r2 = Reflect.apply(r6, r4, [r2]);
              r2 = r2.enqueueWrite;
              r5 = r5[2];
              r5 = r5.default;
              r1 = make22699(r1);
              r1 = Reflect.apply(r5, r4, [r1]);
              r1 = Reflect.apply(r2, r4, [r3, r1]);
              return r1;
            case 574:
              handler = -1;
              r1 = H.globalValue("Promise");
              r0 = r1.resolve;
              r0 = Reflect.apply(r0, r1, []);
              return r0;
            case 591:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r1 = H.globalValue("Promise");
              r0 = r1.resolve;
              r0 = Reflect.apply(r0, r1, []);
              return r0;
            case 612:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("Promise");
              r0 = r1.resolve;
              r0 = Reflect.apply(r0, r1, []);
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

  // F10593 · pruneModelSessionCaches
  function make10593(env) {
    return H.capture(function pruneModelSessionCaches(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[51];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10594 · _pruneModelSessionCaches
  function make10594(env) {
    return H.capture(function _pruneModelSessionCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22700(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[51] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F10595 · saveModelCache
  function make10595(env) {
    return H.capture(function saveModelCache(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[53];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10596 · _saveModelCache
  function make10596(env) {
    return H.capture(function _saveModelCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22701(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[53] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F10597 · prefetchModelCatalog
  function make10597(env) {
    return H.capture(function prefetchModelCatalog(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[54];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10598 · _prefetchModelCatalog
  function make10598(env) {
    return H.capture(function _prefetchModelCatalog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22702(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[54] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F10599 · prefetchDeviceModelCatalog
  function make10599(env) {
    return H.capture(function prefetchDeviceModelCatalog(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[55];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10600 · _prefetchDeviceModelCatalog
  function make10600(env) {
    return H.capture(function _prefetchDeviceModelCatalog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22703(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[55] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F10601 · clearModelCaches
  function make10601(env) {
    return H.capture(function clearModelCaches(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[56];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10602 · _clearModelCaches
  function make10602(env) {
    return H.capture(function _clearModelCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22704(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[56] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F10603 · modelCacheBytes
  function make10603(env) {
    return H.capture(function modelCacheBytes() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_bytesByPrefix = value4.bytesByPrefix;
      const value5 = env[57];
      return get_bytesByPrefix(value5);
    }, env);
  }

  // F10604 · clearAllModelCaches
  function make10604(env) {
    return H.capture(function clearAllModelCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[58];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10605 · _clearAllModelCaches
  function make10605(env) {
    return H.capture(function _clearAllModelCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22705(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[58] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F22691
  function make22691(env) {
    return H.capture(function fn22691(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[8] = 0;
      scope[7] = 0;
      scope[10] = 0;
      return H.generator(make31745(scope));
    }, env);
  }

  // F22692
  function make22692(env) {
    return H.capture(function fn22692(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r5 = arg1;
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[3];
      r2 = void 0;
      r4 = Reflect.apply(r6, r2, [r4]);
      r4 = r4.isRecord;
      r4 = Reflect.apply(r4, r2, [r5]);
      if (r4) {
        r6 = r5.id;
        r1 = typeof r6 === "string";
        if (!(!(typeof r6 === "string"))) {
          r6 = r6.length;
          r0 = 256;
          r1 = r6 <= r0;
        }
        r4 = r1;
      }
      if (r4) {
        r6 = r5.name;
        r1 = typeof r6 === "string";
        if (!(!(typeof r6 === "string"))) {
          r6 = r6.length;
          r0 = 512;
          r1 = r6 <= r0;
        }
        r4 = r1;
      }
      if (r4) {
        r6 = r5.description;
        r2 = r6 === r2;
        if (!(r2)) {
          r5 = r5.description;
          r1 = typeof r5 === "string";
          if (!(!(typeof r5 === "string"))) {
            r5 = r5.length;
            r0 = 4096;
            r1 = r5 <= r0;
          }
          r2 = r1;
        }
        r4 = r2;
      }
      return r4;
    }, env);
  }

  // F22693
  function make22693(env) {
    return H.capture(function fn22693(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r5 = arg1;
      r6 = r4[0];
      r3 = r4[1];
      r3 = r3[3];
      r1 = void 0;
      r3 = Reflect.apply(r6, r1, [r3]);
      r3 = r3.isRecord;
      r3 = Reflect.apply(r3, r1, [r5]);
      if (r3) {
        r6 = r5.id;
        r1 = typeof r6 === "string";
        if (!(!(typeof r6 === "string"))) {
          r6 = r6.length;
          r0 = 256;
          r1 = r6 <= r0;
        }
        r3 = r1;
      }
      if (r3) {
        r6 = r5.id;
        r6 = r6.length;
        r0 = 0;
        r3 = r6 > r0;
      }
      if (r3) {
        r6 = r5.name;
        r1 = typeof r6 === "string";
        if (!(!(typeof r6 === "string"))) {
          r6 = r6.length;
          r0 = 512;
          r1 = r6 <= r0;
        }
        r3 = r1;
      }
      if (r3) {
        r6 = globalThis;
        r8 = H.globalValue("Array");
        r7 = r8.isArray;
        r6 = r5.models;
        r3 = Reflect.apply(r7, r8, [r6]);
      }
      if (r3) {
        r6 = r5.models;
        r6 = r6.length;
        r1 = r4[6];
        r3 = r6 <= r1;
      }
      if (r3) {
        r6 = r5.models;
        r5 = r6.every;
        r4 = r4[39];
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      return r3;
    }, env);
  }

  // F22694
  function make22694(env) {
    return H.capture(function fn22694(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F22695
  function make22695(env) {
    return H.capture(function fn22695(arg1) {
      const get_slice = arg1.slice;
      return Reflect.apply(get_slice, arg1, [0, 256]);
    }, env);
  }

  // F22696
  function make22696(env) {
    return H.capture(function fn22696(arg1) {
      const value = {id: null, name: null, models: null};
      const get_id = arg1.id;
      value.id = get_id;
      const get_name = arg1.name;
      value.name = get_name;
      const get_models = arg1.models;
      const get_map = get_models.map;
      const value2 = make31746(void 0);
      const value3 = Reflect.apply(get_map, get_models, [value2]);
      value.models = value3;
      return value;
    }, env);
  }

  // F22697
  function make22697(env) {
    return H.capture(function fn22697(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31747(scope));
    }, env);
  }

  // F22698
  function make22698(env) {
    return H.capture(function fn22698(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make31748(scope));
    }, env);
  }

  // F22699
  function make22699(env) {
    return H.capture(function fn22699() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make31749(scope));
    }, env);
  }

  // F22700
  function make22700(env) {
    return H.capture(function fn22700(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make31750(scope));
    }, env);
  }

  // F22701
  function make22701(env) {
    return H.capture(function fn22701(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make31751(scope));
    }, env);
  }

  // F22702
  function make22702(env) {
    return H.capture(function fn22702(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make31752(scope));
    }, env);
  }

  // F22703
  function make22703(env) {
    return H.capture(function fn22703(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make31753(scope));
    }, env);
  }

  // F22704
  function make22704(env) {
    return H.capture(function fn22704(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[14] = 0;
      scope[13] = 0;
      scope[16] = 0;
      return H.generator(make31754(scope));
    }, env);
  }

  // F22705
  function make22705(env) {
    return H.capture(function fn22705() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[3] = 0;
      scope[6] = 0;
      return H.generator(make31755(scope));
    }, env);
  }

  // F31745 · ?anon_0_
  function make31745(env) {
    return H.capture(function fn31745(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 673; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = env.p;
              r10 = globalThis;
              r9 = ":";
              r8 = "";
              if (r14 === r7) { block = 639; continue; }
            case 59:
              handler = 591;
              r2 = r4;
              r1[7] = r4;
              r14 = r1[8];
              if (r13 === r14) { block = 177; continue; }
              if (r5 === r14) { block = 157; continue; }
              if (r4 === r14) { block = 137; continue; }
              if (r3 === r5) { block = 128; continue; }
              if (r3 === r4) { block = 109; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 109:
              handler = 591;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 128:
              handler = 591;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 137:
              handler = 591;
              r14 = r1[9];
              r6 = r14;
              r1[10] = r13;
              r15 = r1[5];
              H.close(r15, true);
              throw r14;
            case 157:
              handler = 591;
              r14 = r1[9];
              r6 = r14;
              r1[10] = r13;
              r15 = r1[2];
              H.close(r15, true);
              throw r14;
            case 177:
              handler = 591;
              if (r3 === r5) { block = 582; continue; }
              if (r3 === r4) { block = 563; continue; }
              r19 = r1[0];
              r14 = r11[35];
              r15 = Reflect.apply(r14, r12, [r19]);
              r14 = r11[24];
              r16 = Reflect.apply(r14, r12, [r19]);
              r18 = r11[19];
              r17 = r18.set;
              r14 = r11[27];
              r14 = Reflect.apply(r14, r12, [r19]);
              r14 = r14 + r5;
              r14 = Reflect.apply(r17, r18, [r16, r14]);
              r17 = r11[9];
              r14 = r17.delete;
              r14 = Reflect.apply(r14, r17, [r15]);
              r17 = r11[12];
              r14 = r17.delete;
              r14 = Reflect.apply(r14, r17, [r16]);
              r14 = H.globalValue("HermesInternal");
              r14 = r14.concat;
              r14 = Reflect.apply(r14, r8, [r16, r9]);
              r1[1] = r13;
              r17 = r11[13];
              r16 = r17.keys;
              r21 = Reflect.apply(r16, r17, []);
              r16 = [];
              r20 = r1[1];
              r22 = r16;
              r17 = H.append(r22, r21, r20);
              r1[1] = r17;
              r1[3] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[3] = r17;
              r1[2] = r16;
            case 340:
              handler = 591;
              r17 = r1[3];
              r16 = r1[2];
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r1[2] = r16;
              if (r16 === r12) { block = 397; continue; }
              r1[10] = r5;
              r16 = r18.startsWith;
              r16 = Reflect.apply(r16, r18, [r14]);
              if (!r16) { block = 391; continue; }
              r17 = r11[13];
              r16 = r17.delete;
              r16 = Reflect.apply(r16, r17, [r18]);
            case 391:
              handler = 591;
              r1[10] = r13;
              block = 340; continue;
            case 397:
              handler = 591;
              r1[4] = r13;
              r17 = r11[14];
              r16 = r17.keys;
              r21 = Reflect.apply(r16, r17, []);
              r16 = [];
              r20 = r1[4];
              r22 = r16;
              r17 = H.append(r22, r21, r20);
              r1[4] = r17;
              r1[6] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[6] = r17;
              r1[5] = r16;
            case 451:
              handler = 591;
              r17 = r1[6];
              r16 = r1[5];
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r1[5] = r16;
              if (r16 === r12) { block = 508; continue; }
              r1[10] = r4;
              r16 = r18.startsWith;
              r16 = Reflect.apply(r16, r18, [r14]);
              if (!r16) { block = 502; continue; }
              r17 = r11[14];
              r16 = r17.delete;
              r16 = Reflect.apply(r16, r17, [r18]);
            case 502:
              handler = 591;
              r1[10] = r13;
              block = 451; continue;
            case 508:
              handler = 591;
              r16 = r11[0];
              r14 = r11[1];
              r14 = r14[3];
              r14 = Reflect.apply(r16, r12, [r14]);
              r14 = r14.removeByKey;
              r15 = Reflect.apply(r14, r12, [r15]);
              r1[8] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 563:
              handler = 591;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 582:
              handler = 591;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 591:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[9] = r14;
              r14 = r1[10];
              if (r13 === r14) { block = 630; continue; }
              if (r5 === r14) { block = 621; continue; }
              r1[8] = r4;
              block = 59; continue;
            case 621:
              handler = -1;
              r1[8] = r5;
              block = 59; continue;
            case 630:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 639:
              handler = -1;
              if (r3 === r5) { block = 671; continue; }
              if (r3 === r4) { block = 659; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 659:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 671:
              handler = -1;
              throw r0;
            case 673:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31746
  function make31746(env) {
    return H.capture(function fn31746(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      r1 = {id: null, name: null};
      r2 = r6.id;
      r1.id = r2;
      r2 = r6.name;
      r1.name = r2;
      r2 = r6.description;
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = {};
      } else {
        r3 = {description: null};
        r4 = r6.description;
        r3.description = r4;
        r2 = r3;
      }
      r9 = r1;
      r8 = r2;
      r2 = H.spread(r9, r8);
      r2 = r6.vendor;
      if (!(!(r2 === r0))) {
        r2 = {};
      } else {
        r3 = {vendor: null};
        r4 = r6.vendor;
        r3.vendor = r4;
        r2 = r3;
      }
      r9 = r1;
      r8 = r2;
      r2 = H.spread(r9, r8);
      r2 = r6.badge;
      if (!(!(r2 === r0))) {
        r2 = {};
      } else {
        r4 = {text: null};
        r3 = r6.badge;
        r3 = r3.text;
        r4.text = r3;
        r3 = r6.badge;
        r3 = r3.tone;
        if (!(!(r3 === r0))) {
          r5 = {};
        } else {
          r3 = {tone: null};
          r7 = r6.badge;
          r7 = r7.tone;
          r3.tone = r7;
          r5 = r3;
        }
        r3 = {badge: null};
        r9 = r4;
        r8 = r5;
        r5 = H.spread(r9, r8);
        r3.badge = r4;
        r2 = r3;
      }
      r9 = r1;
      r8 = r2;
      r2 = H.spread(r9, r8);
      r2 = r6.vision;
      if (!(!(r2 === r0))) {
        r2 = {};
      } else {
        r3 = {vision: null};
        r4 = r6.vision;
        r3.vision = r4;
        r2 = r3;
      }
      r9 = r1;
      r8 = r2;
      r2 = H.spread(r9, r8);
      r2 = r6.tag;
      if (!(!(r2 === r0))) {
        r2 = {};
      } else {
        r3 = {tag: null};
        r4 = r6.tag;
        r3.tag = r4;
        r2 = r3;
      }
      r9 = r1;
      r8 = r2;
      r2 = H.spread(r9, r8);
      r2 = r6.group;
      if (!(!(r2 === r0))) {
        r2 = {};
      } else {
        r3 = {group: null};
        r4 = r6.group;
        r3.group = r4;
        r2 = r3;
      }
      r9 = r1;
      r8 = r2;
      r2 = H.spread(r9, r8);
      r2 = r6.hidden;
      if (!(!(r2 === r0))) {
        r2 = {};
      } else {
        r3 = {hidden: null};
        r4 = r6.hidden;
        r3.hidden = r4;
        r2 = r3;
      }
      r9 = r1;
      r8 = r2;
      r2 = H.spread(r9, r8);
      r2 = r6.reasoning;
      if (!(r2)) {
        r2 = {};
      } else {
        r4 = {efforts: null};
        r3 = r6.reasoning;
        r7 = r3.efforts;
        r5 = r7.map;
        r3 = make36543(r0);
        r3 = Reflect.apply(r5, r7, [r3]);
        r4.efforts = r3;
        r3 = r6.reasoning;
        r3 = r3.defaultEffort;
        if (!(!(r3 === r0))) {
          r5 = {};
        } else {
          r3 = {defaultEffort: null};
          r6 = r6.reasoning;
          r6 = r6.defaultEffort;
          r3.defaultEffort = r6;
          r5 = r3;
        }
        r3 = {reasoning: null};
        r9 = r4;
        r8 = r5;
        r5 = H.spread(r9, r8);
        r3.reasoning = r4;
        r2 = r3;
      }
      r9 = r1;
      r8 = r2;
      r2 = H.spread(r9, r8);
      return r1;
    }, env);
  }

  // F31747 · ?anon_0_
  function make31747(env) {
    return H.capture(function fn31747(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 531; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 497; continue; }
            case 51:
              handler = 469;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r11 === r6) { block = 296; continue; }
              if (r5 === r6) { block = 277; continue; }
              if (r3 === r5) { block = 268; continue; }
              if (r3 === r4) { block = 245; continue; }
              r13 = r1[2];
              r6 = r1[3];
              r12 = r1[4];
              r13 = Reflect.apply(r13, r10, [r0]);
              r6[2] = r13;
              r13 = r12[31];
              r12 = r6[0];
              r6 = r6[1];
              r6 = Reflect.apply(r13, r10, [r12, r6]);
              if (r6) { block = 226; continue; }
              r6 = r1[3];
              r12 = r6[2];
              if (!r12) { block = 195; continue; }
              r12 = r1[4];
              r14 = r12[20];
              r13 = r14.set;
              r15 = r12[23];
              r12 = r6[0];
              r6 = r6[1];
              r12 = Reflect.apply(r15, r10, [r12, r6]);
              r15 = H.globalValue("Date");
              r6 = r15.now;
              r6 = Reflect.apply(r6, r15, []);
              r6 = Reflect.apply(r13, r14, [r12, r6]);
            case 195:
              handler = 469;
              r6 = r1[3];
              r12 = r6[2];
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 226:
              handler = 469;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 245:
              handler = 469;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 268:
              handler = 469;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 277:
              handler = 469;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 296:
              handler = 469;
              if (r3 === r5) { block = 460; continue; }
              if (r3 === r4) { block = 441; continue; }
              r1[4] = r9;
              r6 = H.scope(null);
              r1[3] = r6;
              r15 = r1[0];
              r6[0] = r15;
              r14 = r1[1];
              r6[1] = r14;
              r6[2] = r10;
              r6 = r9[31];
              r6 = Reflect.apply(r6, r10, [r15, r14]);
              if (r6) { block = 426; continue; }
              r1[5] = r5;
              r6 = r9[45];
              r1[2] = r6;
              r6 = r9[3];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r9[34];
              r6 = Reflect.apply(r6, r10, [r15, r14]);
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 426:
              handler = 469;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 441:
              handler = 469;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 460:
              handler = 469;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 469:
              handler = -1;
              r6 = caught;
              r12 = r1[5];
              if (r11 === r12) { block = 488; continue; }
              r1[6] = r5;
              block = 51; continue;
            case 488:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 497:
              handler = -1;
              if (r3 === r5) { block = 529; continue; }
              if (r3 === r4) { block = 517; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 517:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 529:
              handler = -1;
              throw r0;
            case 531:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31748 · ?anon_0_
  function make31748(env) {
    return H.capture(function fn31748(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 964; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = true;
              r9 = void 0;
              r8 = env.p;
              if (r6 === r7) { block = 930; continue; }
            case 51:
              handler = 902;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r11 === r6) { block = 523; continue; }
              if (r5 === r6) { block = 504; continue; }
              if (r3 === r5) { block = 495; continue; }
              if (r3 === r4) { block = 472; continue; }
              r13 = r1[1];
              r6 = r1[2];
              r12 = r1[3];
              r13 = Reflect.apply(r13, r9, [r0]);
              r6[4] = r13;
              r13 = r12[17];
              r12 = r13.has;
              r6 = r6[2];
              r6 = Reflect.apply(r12, r13, [r6]);
              if (r6) { block = 453; continue; }
              r6 = r1[2];
              r12 = r1[3];
              r13 = r12[28];
              r12 = r6[0];
              r6 = r6[3];
              r6 = Reflect.apply(r13, r9, [r12, r6]);
              if (r6) { block = 183; continue; }
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 183:
              handler = 902;
              r6 = r1[2];
              r12 = r1[3];
              r13 = r12[47];
              r12 = r6[0];
              r12 = Reflect.apply(r13, r9, [r12]);
              r6[5] = r12;
              r12 = r6[5];
              r6 = r1[2];
              if (r12) { block = 426; continue; }
              r12 = r6[4];
              if (!r12) { block = 395; continue; }
              r12 = r1[3];
              r16 = r12[9];
              r15 = r16.set;
              r14 = r6[1];
              r13 = r6[4];
              r13 = Reflect.apply(r15, r16, [r14, r13]);
              r14 = r12[33];
              r13 = r6[2];
              r12 = {selection: null, groups: null, routableProviders: null, vendors: null};
              r15 = r6[4];
              r15 = r15.current;
              r12.selection = r15;
              r15 = r6[4];
              r15 = r15.groups;
              r12.groups = r15;
              r15 = r6[4];
              r15 = r15.routableProviders;
              r12.routableProviders = r15;
              r15 = r6[4];
              r15 = r15.vendors;
              r12.vendors = r15;
              r15 = r6[4];
              r15 = r15.pending;
              if (r15 === r10) { block = 349; continue; }
              r16 = {};
              block = 359; continue;
            case 349:
              handler = 902;
              r16 = {pending: true};
            case 359:
              handler = 902;
              r15 = r1[2];
              r18 = r12;
              r17 = r16;
              r16 = H.spread(r18, r17);
              r15 = r15[4];
              r15 = r15.savedAt;
              H.own(r12, "savedAt", r15);
              r12 = Reflect.apply(r14, r9, [r13, r12]);
            case 395:
              handler = 902;
              r12 = r1[2];
              r13 = r12[4];
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 426:
              handler = 902;
              r12 = r6[5];
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 453:
              handler = 902;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 472:
              handler = 902;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 495:
              handler = 902;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 504:
              handler = 902;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 523:
              handler = 902;
              if (r3 === r5) { block = 893; continue; }
              if (r3 === r4) { block = 874; continue; }
              r1[3] = r8;
              r14 = H.scope(null);
              r1[2] = r14;
              r16 = r1[0];
              r14[0] = r16;
              r14[1] = r9;
              r14[2] = r9;
              r14[3] = r9;
              r14[4] = r9;
              r14[5] = r9;
              r6 = r8[35];
              r15 = Reflect.apply(r6, r9, [r16]);
              r14[1] = r15;
              r6 = r8[24];
              r12 = Reflect.apply(r6, r9, [r16]);
              r14[2] = r12;
              r13 = r8[17];
              r6 = r13.has;
              r6 = Reflect.apply(r6, r13, [r12]);
              if (r6) { block = 859; continue; }
              r6 = r8[32];
              r6 = Reflect.apply(r6, r9, [r12]);
              if (r6) { block = 745; continue; }
              r13 = r8[9];
              r12 = r13.get;
              r13 = Reflect.apply(r12, r13, [r15]);
              if (r13) { block = 726; continue; }
              r12 = r8[27];
              r12 = Reflect.apply(r12, r9, [r16]);
              r14[3] = r12;
              r1[4] = r5;
              r12 = r8[45];
              r1[1] = r12;
              r12 = r8[3];
              r14 = r12.default;
              r12 = r14.getItem;
              r14 = Reflect.apply(r12, r14, [r15]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r14;
              return r12;
            case 726:
              handler = 902;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 745:
              handler = 902;
              r12 = {groups: null, current: null, routableProviders: null, vendors: null};
              r13 = r6.groups;
              r12.groups = r13;
              r13 = r6.selection;
              r12.current = r13;
              r13 = r6.routableProviders;
              r12.routableProviders = r13;
              r13 = r6.vendors;
              r12.vendors = r13;
              r13 = r6.pending;
              if (r13 === r10) { block = 808; continue; }
              r13 = {};
              block = 818; continue;
            case 808:
              handler = 902;
              r13 = {pending: true};
            case 818:
              handler = 902;
              r18 = r12;
              r17 = r13;
              r13 = H.spread(r18, r17);
              r6 = r6.savedAt;
              H.own(r12, "savedAt", r6);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 859:
              handler = 902;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 874:
              handler = 902;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 893:
              handler = 902;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 902:
              handler = -1;
              r6 = caught;
              r12 = r1[4];
              if (r11 === r12) { block = 921; continue; }
              r1[5] = r5;
              block = 51; continue;
            case 921:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 930:
              handler = -1;
              if (r3 === r5) { block = 962; continue; }
              if (r3 === r4) { block = 950; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 950:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 962:
              handler = -1;
              throw r0;
            case 964:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31749 · ?anon_0_
  function make31749(env) {
    return H.capture(function fn31749() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 307; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 270; continue; }
              handler = 259;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 259;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 259;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 259;
              r5 = 1;
              if (r3 === r5) { block = 250; continue; }
              if (r3 === r4) { block = 231; continue; }
              r7 = env.p;
              r8 = r7.p;
              r11 = r8[17];
              r10 = r11.has;
              r9 = r7[2];
              r9 = Reflect.apply(r10, r11, [r9]);
              if (r9) { block = 212; continue; }
              r8 = r8[3];
              r10 = r8.default;
              r9 = r10.setItem;
              r8 = r7[1];
              r7 = r7[0];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 212:
              handler = 259;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 231:
              handler = 259;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 250:
              handler = 259;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 259:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 270:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 305; continue; }
              if (r3 === r4) { block = 293; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 293:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 305:
              handler = -1;
              throw r0;
            case 307:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31750 · ?anon_0_
  function make31750(env) {
    return H.capture(function fn31750(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1122; continue; }
              r0 = arg2;
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 4;
              r16 = 6;
              r15 = 0;
              r14 = void 0;
              r13 = env.p;
              r12 = "@dsh/model-cache/v1/";
              r11 = "/";
              r10 = "";
              r9 = globalThis;
              r8 = 5;
              if (r18 === r7) { block = 1088; continue; }
            case 74:
              handler = 1027;
              r2 = r4;
              r1[9] = r4;
              r18 = r1[8];
              if (r15 === r18) { block = 807; continue; }
              if (r5 === r18) { block = 784; continue; }
              if (r4 === r18) { block = 600; continue; }
              if (r7 === r18) { block = 312; continue; }
              if (r17 === r18) { block = 292; continue; }
              if (r8 === r18) { block = 130; continue; }
              r1[7] = r4;
              block = 240; continue;
            case 130:
              handler = 1027;
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 249; continue; }
              r19 = r1[4];
              r18 = r19[6];
              r18 = r18 - r5;
              r19[6] = r18;
              r18 = r1[4];
              r21 = r1[5];
              r1[7] = r7;
              r20 = r21[20];
              r19 = r20.delete;
              r22 = r21[23];
              r21 = r18[0];
              r23 = H.globalValue("decodeURIComponent");
              r24 = r18[7];
              r25 = r24.key;
              r24 = r25.slice;
              r18 = r18[1];
              r18 = r18.length;
              r18 = Reflect.apply(r24, r25, [r18]);
              r18 = Reflect.apply(r23, r14, [r18]);
              r18 = Reflect.apply(r22, r14, [r21, r18]);
              r18 = Reflect.apply(r19, r20, [r18]);
              r1[7] = r4;
            case 240:
              handler = 1027;
              r1[7] = r5;
              block = 388; continue;
            case 249:
              handler = 1027;
              r1[7] = r5;
              r18 = r1[2];
              H.close(r18, false);
              r1[7] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 283:
              handler = 1027;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 292:
              handler = 1027;
              r18 = r1[6];
              r6 = r18;
              r1[7] = r5;
              r19 = r1[2];
              H.close(r19, true);
              throw r18;
            case 312:
              handler = 1027;
              if (r3 === r5) { block = 591; continue; }
              if (r3 === r4) { block = 568; continue; }
              r18 = r1[4];
              r18[5] = r0;
              r21 = r18[5];
              r20 = r21.sort;
              r19 = make36546(r14);
              r19 = Reflect.apply(r20, r21, [r19]);
              r19 = r18[4];
              r19 = r19.length;
              r18[6] = r19;
              r18 = r18[5];
              r1[3] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[3] = r19;
              r1[2] = r18;
            case 388:
              handler = 1027;
              r19 = r1[3];
              r18 = r1[2];
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r1[2] = r18;
              if (r18 === r14) { block = 559; continue; }
              r19 = r1[4];
              r18 = r1[5];
              r1[7] = r4;
              r19[7] = r20;
              r19 = r19[6];
              r18 = r18[8];
              if (r19 <= r18) { block = 548; continue; }
              r18 = r1[4];
              r19 = r18[2];
              if (!r19) { block = 467; continue; }
              r19 = r18[7];
              r19 = r19.key;
              r18 = r18[2];
              if (r19 === r18) { block = 539; continue; }
            case 467:
              handler = 1027;
              r18 = r1[4];
              r19 = r1[5];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r14, [r19]);
              r19 = r19.removeByKey;
              r18 = r18[7];
              r18 = r18.key;
              r19 = Reflect.apply(r19, r14, [r18]);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 539:
              handler = 1027;
              r1[7] = r5;
              block = 388; continue;
            case 548:
              handler = 1027;
              r1[7] = r5;
              r18 = r1[2];
              H.close(r18, false);
            case 559:
              handler = 1027;
              r1[7] = r15;
              block = 788; continue;
            case 568:
              handler = 1027;
              r1[7] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 591:
              handler = 1027;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 600:
              handler = 1027;
              if (r3 === r5) { block = 775; continue; }
              if (r3 === r4) { block = 752; continue; }
              r19 = r1[4];
              r18 = r1[5];
              r21 = r0.filter;
              r20 = make36544(r19);
              r20 = Reflect.apply(r21, r0, [r20]);
              r19[4] = r20;
              r19 = r19[4];
              r19 = r19.length;
              r18 = r18[8];
              if (r19 <= r18) { block = 729; continue; }
              r18 = r1[4];
              r20 = H.globalValue("Promise");
              r19 = r20.all;
              r22 = r18[4];
              r21 = r22.map;
              r18 = make36545(r18);
              r18 = Reflect.apply(r18, r14, []);
              r18 = Reflect.apply(r21, r22, [r18]);
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 729:
              handler = 1027;
              r1[7] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 752:
              handler = 1027;
              r1[7] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 775:
              handler = 1027;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 784:
              handler = 1027;
              r1[7] = r15;
            case 788:
              handler = 1027;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 807:
              handler = 1027;
              if (r3 === r5) { block = 1018; continue; }
              if (r3 === r4) { block = 999; continue; }
              r1[5] = r13;
              r19 = H.scope(r13);
              r1[4] = r19;
              r20 = r1[0];
              r19[0] = r20;
              r22 = r1[1];
              r19[1] = r14;
              r19[2] = r14;
              r19[3] = r14;
              r19[4] = r14;
              r19[5] = r14;
              r19[6] = r14;
              r19[7] = r14;
              r21 = r13[0];
              r18 = r13[1];
              r18 = r18[3];
              r18 = Reflect.apply(r21, r14, [r18]);
              r18 = r18.identitySegment;
              r18 = Reflect.apply(r18, r14, [r20]);
              r18 = r12 + r18;
              r18 = r18 + r11;
              r19[1] = r18;
              r18 = r10;
              if (!r22) { block = 932; continue; }
              r21 = r13[34];
              r18 = Reflect.apply(r21, r14, [r20, r22]);
            case 932:
              handler = 1027;
              r19[2] = r18;
              r18 = r13[35];
              r18 = Reflect.apply(r18, r14, [r20]);
              r19[3] = r18;
              r1[7] = r5;
              r18 = r13[3];
              r19 = r18.default;
              r18 = r19.getAllKeys;
              r19 = Reflect.apply(r18, r19, []);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 999:
              handler = 1027;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1018:
              handler = 1027;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1027:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[6] = r18;
              r18 = r1[7];
              if (r15 === r18) { block = 1079; continue; }
              if (r5 === r18) { block = 1070; continue; }
              if (r4 === r18) { block = 1061; continue; }
              r1[8] = r16;
              block = 74; continue;
            case 1061:
              handler = -1;
              r1[8] = r17;
              block = 74; continue;
            case 1070:
              handler = -1;
              r1[8] = r5;
              block = 74; continue;
            case 1079:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1088:
              handler = -1;
              if (r3 === r5) { block = 1120; continue; }
              if (r3 === r4) { block = 1108; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1108:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1120:
              handler = -1;
              throw r0;
            case 1122:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31751 · ?anon_0_
  function make31751(env) {
    return H.capture(function fn31751(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1086; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = globalThis;
              r10 = null;
              r9 = true;
              r8 = env.p;
              if (r6 === r7) { block = 1052; continue; }
            case 55:
              handler = 1024;
              r2 = r4;
              r1[10] = r4;
              r6 = r1[9];
              if (r13 === r6) { block = 344; continue; }
              if (r5 === r6) { block = 321; continue; }
              if (r4 === r6) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 111; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 111:
              handler = 1024;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 130:
              handler = 1024;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 139:
              handler = 1024;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 293; continue; }
              r6 = r1[6];
              r14 = r1[7];
              r16 = r14[30];
              r15 = r6[0];
              r14 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r16, r12, [r15, r14, r6]);
              if (r6) { block = 206; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 206:
              handler = 1024;
              r6 = r1[6];
              r14 = r1[7];
              r18 = r14[20];
              r17 = r18.set;
              r16 = r6[2];
              r19 = H.globalValue("Date");
              r15 = r19.now;
              r15 = Reflect.apply(r15, r19, []);
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r15 = r14[50];
              r14 = r6[0];
              r6 = r6[1];
              r14 = Reflect.apply(r15, r12, [r14, r6]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 293:
              handler = 1024;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 312:
              handler = 1024;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 321:
              handler = 1024;
              r1[8] = r13;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 344:
              handler = 1024;
              if (r3 === r5) { block = 1015; continue; }
              if (r3 === r4) { block = 996; continue; }
              r1[7] = r8;
              r6 = H.scope(r8);
              r1[6] = r6;
              r16 = r1[0];
              r6[0] = r16;
              r15 = r1[1];
              r6[1] = r15;
              r14 = r1[2];
              r17 = r1[3];
              r6[2] = r12;
              r6[3] = r12;
              r6[4] = r12;
              r6[5] = r12;
              r19 = r8[40];
              r18 = r14.groups;
              r18 = Reflect.apply(r19, r12, [r18]);
              if (!r18) { block = 977; continue; }
              r19 = r8[38];
              r18 = r14.current;
              r18 = Reflect.apply(r19, r12, [r18]);
              if (!r18) { block = 977; continue; }
              r18 = r8[31];
              r18 = Reflect.apply(r18, r12, [r16, r15]);
              if (r18) { block = 977; continue; }
              r18 = r8[23];
              r18 = Reflect.apply(r18, r12, [r16, r15]);
              r6[2] = r18;
              r1[4] = r17;
              if (!(r17 == r10)) { block = 505; continue; }
              r17 = r8[25];
              r17 = Reflect.apply(r17, r12, [r18]);
              r1[4] = r17;
            case 505:
              handler = 1024;
              r18 = r1[4];
              r6[3] = r18;
              r17 = r8[30];
              r17 = Reflect.apply(r17, r12, [r16, r15, r18]);
              if (r17) { block = 546; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 546:
              handler = 1024;
              r18 = r8[43];
              r17 = r14.vendors;
              r20 = Reflect.apply(r18, r12, [r17]);
              r18 = {groups: null, current: null};
              r19 = r8[44];
              r17 = r14.groups;
              r17 = Reflect.apply(r19, r12, [r17]);
              r18.groups = r17;
              r19 = r8[41];
              r17 = r14.current;
              r17 = Reflect.apply(r19, r12, [r17]);
              r18.current = r17;
              r22 = r8[42];
              r17 = r14.routableProviders;
              r17 = Reflect.apply(r22, r12, [r17]);
              if (!(r17 === r12)) { block = 627; continue; }
              r17 = {};
              block = 651; continue;
            case 627:
              handler = 1024;
              r19 = {routableProviders: null};
              r21 = r14.routableProviders;
              r21 = Reflect.apply(r22, r12, [r21]);
              r19.routableProviders = r21;
              r17 = r19;
            case 651:
              handler = 1024;
              r25 = r18;
              r24 = r17;
              r17 = H.spread(r25, r24);
              if (r20) { block = 668; continue; }
              r17 = {};
              block = 681; continue;
            case 668:
              handler = 1024;
              r19 = {vendors: null};
              r19.vendors = r20;
              r17 = r19;
            case 681:
              handler = 1024;
              r25 = r18;
              r24 = r17;
              r17 = H.spread(r25, r24);
              r17 = r14.pending;
              if (r17 === r9) { block = 704; continue; }
              r17 = {};
              block = 714; continue;
            case 704:
              handler = 1024;
              r17 = {pending: true};
            case 714:
              handler = 1024;
              r25 = r18;
              r24 = r17;
              r17 = H.spread(r25, r24);
              r14 = r14.savedAt;
              r1[5] = r14;
              if (!(r14 == r10)) { block = 757; continue; }
              r17 = H.globalValue("Date");
              r14 = r17.now;
              r14 = Reflect.apply(r14, r17, []);
              r1[5] = r14;
            case 757:
              handler = 1024;
              r14 = r1[5];
              H.own(r18, "savedAt", r14);
              r19 = H.globalValue("Number");
              r17 = r19.isSafeInteger;
              r14 = r18.savedAt;
              r14 = Reflect.apply(r17, r19, [r14]);
              if (!r14) { block = 958; continue; }
              r14 = r18.savedAt;
              if (r14 < r13) { block = 958; continue; }
              r1[8] = r5;
              r17 = H.globalValue("JSON");
              r14 = r17.stringify;
              r14 = Reflect.apply(r14, r17, [r18]);
              r6[4] = r14;
              r1[8] = r13;
              r17 = r14.length;
              r14 = r8[4];
              if (r17 > r14) { block = 939; continue; }
              r14 = r8[34];
              r15 = Reflect.apply(r14, r12, [r16, r15]);
              r6[5] = r15;
              r16 = r8[0];
              r14 = r8[1];
              r14 = r14[3];
              r14 = Reflect.apply(r16, r12, [r14]);
              r14 = r14.enqueueWrite;
              r16 = r8[2];
              r16 = r16.default;
              r6 = make36547(r6);
              r6 = Reflect.apply(r16, r12, [r6]);
              r14 = Reflect.apply(r14, r12, [r15, r6]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 939:
              handler = 1024;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 958:
              handler = 1024;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 977:
              handler = 1024;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 996:
              handler = 1024;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1015:
              handler = 1024;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1024:
              handler = -1;
              r6 = caught;
              r14 = r1[8];
              if (r13 === r14) { block = 1043; continue; }
              r1[9] = r5;
              block = 55; continue;
            case 1043:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1052:
              handler = -1;
              if (r3 === r5) { block = 1084; continue; }
              if (r3 === r4) { block = 1072; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1072:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1084:
              handler = -1;
              throw r0;
            case 1086:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31752 · ?anon_0_
  function make31752(env) {
    return H.capture(function fn31752(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1256; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = env.p;
              r13 = globalThis;
              r12 = 8;
              r11 = 4;
              r10 = 5;
              r9 = null;
              r8 = false;
              if (r17 === r7) { block = 1222; continue; }
            case 64:
              handler = 1174;
              r2 = r4;
              r1[11] = r4;
              r17 = r1[10];
              if (r16 === r17) { block = 818; continue; }
              if (r5 === r17) { block = 798; continue; }
              if (r4 === r17) { block = 789; continue; }
              if (r7 === r17) { block = 234; continue; }
              if (r11 === r17) { block = 184; continue; }
              if (r3 === r5) { block = 175; continue; }
              if (r3 === r4) { block = 145; continue; }
              r1[9] = r16;
              r17 = r1[4];
              H.close(r17, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 145:
              handler = 1174;
              r1[9] = r16;
              r17 = r1[4];
              H.close(r17, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 175:
              handler = 1174;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 184:
              handler = 1174;
              if (r3 === r5) { block = 225; continue; }
              if (!(r3 === r4)) { block = 511; continue; }
              r1[9] = r16;
              r17 = r1[4];
              H.close(r17, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 225:
              handler = 1174;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 234:
              handler = 1174;
              if (r3 === r5) { block = 780; continue; }
              if (r3 === r4) { block = 750; continue; }
              r17 = r1[6];
              r18 = r1[7];
              r17[5] = r0;
              r20 = r18[30];
              r19 = r17[0];
              r18 = r17[2];
              r17 = r17[3];
              r17 = Reflect.apply(r20, r15, [r19, r18, r17]);
              if (r17) { block = 295; continue; }
              r1[9] = r16;
              block = 975; continue;
            case 295:
              handler = 1174;
              r17 = r1[6];
              r18 = r1[7];
              r19 = r18[28];
              r18 = r17[0];
              r17 = r17[4];
              r17 = Reflect.apply(r19, r15, [r18, r17]);
              if (r17) { block = 333; continue; }
              r1[9] = r16;
              block = 975; continue;
            case 333:
              handler = 1174;
              r17 = r1[6];
              r18 = r17[5];
              r19 = r18 == r9;
              r17 = void 0;
              if (r19) { block = 356; continue; }
              r17 = r18.routable;
            case 356:
              handler = 1174;
              if (r17 === r8) { block = 741; continue; }
              r17 = r1[6];
              r18 = r1[7];
              r18 = r18[40];
              r17 = r17[5];
              r17 = r17.groups;
              r17 = Reflect.apply(r18, r15, [r17]);
              if (!r17) { block = 741; continue; }
              r17 = r1[6];
              r18 = r1[7];
              r18 = r18[38];
              r17 = r17[5];
              r17 = r17.current;
              r17 = Reflect.apply(r18, r15, [r17]);
              if (!r17) { block = 741; continue; }
              r17 = r1[6];
              r17 = r17[5];
              r18 = r17.defaultModel;
              r17 = null;
              if (!r18) { block = 493; continue; }
              r18 = r1[6];
              r19 = r1[7];
              r19 = r19[38];
              r18 = r18[5];
              r18 = r18.defaultModel;
              r18 = Reflect.apply(r19, r15, [r18]);
              r17 = null;
              if (!r18) { block = 493; continue; }
              r18 = r1[6];
              r18 = r18[5];
              r17 = r18.defaultModel;
            case 493:
              handler = 1174;
              r20 = r1[6];
              r20[6] = r17;
              r17 = r20[6];
              if (r17) { block = 636; continue; }
            case 511:
              handler = 1174;
              r17 = r1[6];
              r18 = r1[7];
              r22 = r18[52];
              r27 = r17[0];
              r26 = r17[2];
              r18 = {groups: null, current: null, routableProviders: null, vendors: null};
              r23 = r17[5];
              r23 = r23.groups;
              r18.groups = r23;
              r23 = r17[5];
              r23 = r23.current;
              r18.current = r23;
              r23 = r17[5];
              r23 = r23.routableProviders;
              r18.routableProviders = r23;
              r23 = r17[5];
              r23 = r23.vendors;
              r18.vendors = r23;
              r24 = r17[3];
              r28 = void 0;
              r25 = r18;
              r18 = Reflect.apply(r22, r28, [r27, r26, r25, r24]);
              r1[10] = r10;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 636:
              handler = 1174;
              r17 = r1[7];
              r19 = r17[49];
              r18 = r20[0];
              r17 = {groups: null, current: null, routableProviders: null, vendors: null};
              r21 = r20[5];
              r21 = r21.groups;
              r17.groups = r21;
              r21 = r20[6];
              r17.current = r21;
              r21 = r20[5];
              r21 = r21.routableProviders;
              r17.routableProviders = r21;
              r20 = r20[5];
              r20 = r20.vendors;
              r17.vendors = r20;
              r18 = Reflect.apply(r19, r15, [r18, r17]);
              r1[10] = r11;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 741:
              handler = 1174;
              r1[9] = r16;
              block = 975; continue;
            case 750:
              handler = 1174;
              r1[9] = r16;
              r17 = r1[4];
              H.close(r17, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 780:
              handler = 1174;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 789:
              handler = 1174;
              r1[9] = r16;
              block = 975; continue;
            case 798:
              handler = 1174;
              r17 = r1[8];
              r6 = r17;
              r1[9] = r16;
              r18 = r1[4];
              H.close(r18, true);
              throw r17;
            case 818:
              handler = 1174;
              if (r3 === r5) { block = 1165; continue; }
              if (r3 === r4) { block = 1146; continue; }
              r1[7] = r14;
              r17 = H.scope(null);
              r1[6] = r17;
              r18 = r1[0];
              r17[0] = r18;
              r20 = r1[1];
              r18 = r1[2];
              r17[1] = r18;
              r17[2] = r15;
              r17[3] = r15;
              r17[4] = r15;
              r17[5] = r15;
              r17[6] = r15;
              r1[3] = r16;
              r18 = H.globalValue("Set");
              r19 = r20.filter;
              r17 = H.globalValue("Boolean");
              r27 = Reflect.apply(r19, r20, [r17]);
              r20 = void 0;
              r28 = r20;
              r17 = Reflect.construct(r18, [r27]);
              r18 = [];
              r25 = r1[3];
              r26 = H.isObject(r17) ? r17 : r20;
              r27 = r18;
              r17 = H.append(r27, r26, r25);
              r1[3] = r17;
              r17 = r18.slice;
              r17 = Reflect.apply(r17, r18, [r16, r12]);
              r1[5] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[5] = r18;
              r1[4] = r17;
            case 975:
              handler = 1174;
              r18 = r1[5];
              r17 = r1[4];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[4] = r17;
              if (r17 === r15) { block = 1127; continue; }
              r17 = r1[6];
              r17[2] = r18;
              r18 = r1[7];
              r1[9] = r4;
              r21 = r18[26];
              r20 = r17[0];
              r19 = r17[2];
              r19 = Reflect.apply(r21, r15, [r20, r19]);
              r17[3] = r19;
              r20 = r18[27];
              r19 = r17[0];
              r19 = Reflect.apply(r20, r15, [r19]);
              r17[4] = r19;
              r19 = r18[31];
              r18 = r17[0];
              r17 = r17[2];
              r17 = Reflect.apply(r19, r15, [r18, r17]);
              if (r17) { block = 1118; continue; }
              r17 = r1[6];
              r18 = r17[1];
              r17 = r17[2];
              r18 = Reflect.apply(r18, r15, [r17]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1118:
              handler = 1174;
              r1[9] = r16;
              block = 975; continue;
            case 1127:
              handler = 1174;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1146:
              handler = 1174;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1165:
              handler = 1174;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1174:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[8] = r17;
              r17 = r1[9];
              if (r16 === r17) { block = 1213; continue; }
              if (r5 === r17) { block = 1204; continue; }
              r1[10] = r4;
              block = 64; continue;
            case 1204:
              handler = -1;
              r1[10] = r5;
              block = 64; continue;
            case 1213:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1222:
              handler = -1;
              if (r3 === r5) { block = 1254; continue; }
              if (r3 === r4) { block = 1242; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1242:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1254:
              handler = -1;
              throw r0;
            case 1256:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31753 · ?anon_0_
  function make31753(env) {
    return H.capture(function fn31753(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 746; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 709; continue; }
              handler = 698;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 572; continue; }
              r5 = 1;
              if (r5 === r7) { block = 105; continue; }
              if (r3 === r5) { block = 96; continue; }
              if (!(r3 === r4)) { block = 401; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 96:
              handler = 698;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 105:
              handler = 698;
              if (r3 === r5) { block = 563; continue; }
              if (r3 === r4) { block = 544; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r7[2] = r0;
              r9 = r8[28];
              r8 = r7[0];
              r7 = r7[1];
              r10 = void 0;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              if (r7) { block = 173; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 173:
              handler = 698;
              r7 = r1[2];
              r8 = r7[2];
              if (!r8) { block = 525; continue; }
              r7 = r7[2];
              r8 = r7.pending;
              r7 = true;
              if (r8 === r7) { block = 525; continue; }
              r7 = r1[2];
              r7 = r7[2];
              r8 = r7.routable;
              r7 = false;
              if (r8 === r7) { block = 525; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8[40];
              r7 = r7[2];
              r7 = r7.groups;
              r7 = Reflect.apply(r8, r10, [r7]);
              if (!r7) { block = 525; continue; }
              r7 = r1[2];
              r7 = r7[2];
              r7 = r7.defaultModel;
              if (!r7) { block = 308; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8[38];
              r7 = r7[2];
              r7 = r7.defaultModel;
              r7 = Reflect.apply(r8, r10, [r7]);
              if (r7) { block = 372; continue; }
            case 308:
              handler = 698;
              r7 = r1[2];
              r7 = r7[2];
              r8 = r7.current;
              r7 = null;
              if (!r8) { block = 370; continue; }
              r8 = r1[2];
              r11 = r1[3];
              r11 = r11[38];
              r8 = r8[2];
              r8 = r8.current;
              r8 = Reflect.apply(r11, r10, [r8]);
              r7 = null;
              if (!r8) { block = 370; continue; }
              r8 = r1[2];
              r8 = r8[2];
              r7 = r8.current;
            case 370:
              handler = 698;
              block = 386; continue;
            case 372:
              handler = 698;
              r8 = r1[2];
              r8 = r8[2];
              r7 = r8.defaultModel;
            case 386:
              handler = 698;
              r11 = r1[2];
              r11[3] = r7;
              r7 = r11[3];
              if (r7) { block = 420; continue; }
            case 401:
              handler = 698;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 420:
              handler = 698;
              r7 = r1[3];
              r9 = r7[49];
              r8 = r11[0];
              r7 = {groups: null, current: null, routableProviders: null, vendors: null};
              r12 = r11[2];
              r12 = r12.groups;
              r7.groups = r12;
              r12 = r11[3];
              r7.current = r12;
              r12 = r11[2];
              r12 = r12.routableProviders;
              r7.routableProviders = r12;
              r11 = r11[2];
              r11 = r11.vendors;
              r7.vendors = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 525:
              handler = 698;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 544:
              handler = 698;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 563:
              handler = 698;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 572:
              handler = 698;
              r5 = 1;
              if (r3 === r5) { block = 689; continue; }
              if (r3 === r4) { block = 670; continue; }
              r9 = env.p;
              r1[3] = r9;
              r10 = H.scope(null);
              r1[2] = r10;
              r11 = r1[0];
              r10[0] = r11;
              r8 = r1[1];
              r7 = void 0;
              r10[1] = r7;
              r10[2] = r7;
              r10[3] = r7;
              r9 = r9[27];
              r9 = Reflect.apply(r9, r7, [r11]);
              r10[1] = r9;
              r7 = Reflect.apply(r8, r7, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 670:
              handler = 698;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 689:
              handler = 698;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 698:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 709:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 744; continue; }
              if (r3 === r4) { block = 732; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 732:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 744:
              handler = -1;
              throw r0;
            case 746:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31754 · ?anon_0_
  function make31754(env) {
    return H.capture(function fn31754(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[13];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1208; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 4;
              r16 = 0;
              r15 = void 0;
              r14 = 5;
              r13 = globalThis;
              r12 = env.p;
              r11 = "@dsh/model-cache/v1/";
              r10 = "/";
              r9 = ":";
              r8 = "";
              if (r18 === r7) { block = 1174; continue; }
            case 75:
              handler = 1100;
              r2 = r4;
              r1[13] = r4;
              r18 = r1[14];
              if (r16 === r18) { block = 247; continue; }
              if (r5 === r18) { block = 227; continue; }
              if (r4 === r18) { block = 207; continue; }
              if (r7 === r18) { block = 187; continue; }
              if (r17 === r18) { block = 167; continue; }
              if (r3 === r5) { block = 158; continue; }
              if (r3 === r4) { block = 139; continue; }
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 139:
              handler = 1100;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 158:
              handler = 1100;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 167:
              handler = 1100;
              r18 = r1[15];
              r6 = r18;
              r1[16] = r16;
              r19 = r1[11];
              H.close(r19, true);
              throw r18;
            case 187:
              handler = 1100;
              r18 = r1[15];
              r6 = r18;
              r1[16] = r16;
              r19 = r1[8];
              H.close(r19, true);
              throw r18;
            case 207:
              handler = 1100;
              r18 = r1[15];
              r6 = r18;
              r1[16] = r16;
              r19 = r1[5];
              H.close(r19, true);
              throw r18;
            case 227:
              handler = 1100;
              r18 = r1[15];
              r6 = r18;
              r1[16] = r16;
              r19 = r1[2];
              H.close(r19, true);
              throw r18;
            case 247:
              handler = 1100;
              if (r3 === r5) { block = 1091; continue; }
              if (r3 === r4) { block = 1072; continue; }
              r20 = r1[0];
              r19 = r12[0];
              r18 = r12[1];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.identitySegment;
              r18 = Reflect.apply(r18, r15, [r20]);
              r18 = r11 + r18;
              r19 = r18 + r10;
              r21 = r12[21];
              r22 = Reflect.apply(r21, r15, [r20]);
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r8, [r22, r9]);
              r23 = r12[17];
              r22 = r23.add;
              r21 = Reflect.apply(r21, r15, [r20]);
              r21 = Reflect.apply(r22, r23, [r21]);
              r1[1] = r16;
              r22 = r12[22];
              r21 = r22.keys;
              r25 = Reflect.apply(r21, r22, []);
              r21 = [];
              r24 = r1[1];
              r26 = r21;
              r22 = H.append(r26, r25, r24);
              r1[1] = r22;
              r1[3] = r21;
              r22 = r21;
              r21 = H.begin(r22);
              r1[3] = r22;
              r1[2] = r21;
            case 400:
              handler = 1100;
              r22 = r1[3];
              r21 = r1[2];
              step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
              r1[2] = r21;
              if (r21 === r15) { block = 457; continue; }
              r1[16] = r5;
              r21 = r23.startsWith;
              r21 = Reflect.apply(r21, r23, [r18]);
              if (!r21) { block = 451; continue; }
              r22 = r12[22];
              r21 = r22.delete;
              r21 = Reflect.apply(r21, r22, [r23]);
            case 451:
              handler = 1100;
              r1[16] = r16;
              block = 400; continue;
            case 457:
              handler = 1100;
              r1[4] = r16;
              r22 = r12[9];
              r21 = r22.keys;
              r25 = Reflect.apply(r21, r22, []);
              r21 = [];
              r24 = r1[4];
              r26 = r21;
              r22 = H.append(r26, r25, r24);
              r1[4] = r22;
              r1[6] = r21;
              r22 = r21;
              r21 = H.begin(r22);
              r1[6] = r22;
              r1[5] = r21;
            case 511:
              handler = 1100;
              r22 = r1[6];
              r21 = r1[5];
              step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
              r1[5] = r21;
              if (r21 === r15) { block = 568; continue; }
              r1[16] = r4;
              r21 = r23.startsWith;
              r21 = Reflect.apply(r21, r23, [r19]);
              if (!r21) { block = 562; continue; }
              r22 = r12[9];
              r21 = r22.delete;
              r21 = Reflect.apply(r21, r22, [r23]);
            case 562:
              handler = 1100;
              r1[16] = r16;
              block = 511; continue;
            case 568:
              handler = 1100;
              r1[7] = r16;
              r22 = r12[12];
              r21 = r22.keys;
              r25 = Reflect.apply(r21, r22, []);
              r21 = [];
              r24 = r1[7];
              r26 = r21;
              r22 = H.append(r26, r25, r24);
              r1[7] = r22;
              r1[9] = r21;
              r22 = r21;
              r21 = H.begin(r22);
              r1[9] = r22;
              r1[8] = r21;
            case 622:
              handler = 1100;
              r22 = r1[9];
              r21 = r1[8];
              step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
              r1[8] = r21;
              if (r21 === r15) { block = 679; continue; }
              r1[16] = r7;
              r21 = r12[21];
              r21 = Reflect.apply(r21, r15, [r20]);
              if (!(r23 === r21)) { block = 673; continue; }
              r22 = r12[12];
              r21 = r22.delete;
              r21 = Reflect.apply(r21, r22, [r23]);
            case 673:
              handler = 1100;
              r1[16] = r16;
              block = 622; continue;
            case 679:
              handler = 1100;
              r22 = H.globalValue("Set");
              r1[10] = r16;
              r21 = r12[10];
              r20 = r21.keys;
              r25 = Reflect.apply(r20, r21, []);
              r20 = [];
              r24 = r1[10];
              r26 = r20;
              r21 = H.append(r26, r25, r24);
              r1[10] = r21;
              r23 = r12[13];
              r21 = r23.keys;
              r25 = Reflect.apply(r21, r23, []);
              r24 = r1[10];
              r26 = r20;
              r21 = H.append(r26, r25, r24);
              r1[10] = r21;
              r23 = r12[14];
              r21 = r23.keys;
              r25 = Reflect.apply(r21, r23, []);
              r24 = r1[10];
              r26 = r20;
              r21 = H.append(r26, r25, r24);
              r1[10] = r21;
              r23 = r12[18];
              r21 = r23.keys;
              r25 = Reflect.apply(r21, r23, []);
              r24 = r1[10];
              r26 = r20;
              r21 = H.append(r26, r25, r24);
              r1[10] = r21;
              r23 = r12[15];
              r21 = r23.keys;
              r25 = Reflect.apply(r21, r23, []);
              r24 = r1[10];
              r26 = r20;
              r21 = H.append(r26, r25, r24);
              r1[10] = r21;
              r21 = void 0;
              r27 = r21;
              r26 = r20;
              r20 = Reflect.construct(r22, [r26]);
              r20 = H.isObject(r20) ? r20 : r21;
              r1[12] = r20;
              r21 = r20;
              r20 = H.begin(r21);
              r1[12] = r21;
              r1[11] = r20;
            case 869:
              handler = 1100;
              r21 = r1[12];
              r20 = r1[11];
              step = H.next(r20); if (step) { r22 = step.value; } else { r20 = r22 = void 0; };
              r1[11] = r20;
              if (r20 === r15) { block = 1017; continue; }
              r1[16] = r17;
              r20 = r22.startsWith;
              r20 = Reflect.apply(r20, r22, [r18]);
              if (r20) { block = 915; continue; }
              r1[16] = r16;
              block = 869; continue;
            case 915:
              handler = 1100;
              r23 = r12[18];
              r21 = r23.set;
              r20 = r12[25];
              r20 = Reflect.apply(r20, r15, [r22]);
              r20 = r20 + r5;
              r20 = Reflect.apply(r21, r23, [r22, r20]);
              r21 = r12[10];
              r20 = r21.delete;
              r20 = Reflect.apply(r20, r21, [r22]);
              r21 = r12[13];
              r20 = r21.delete;
              r20 = Reflect.apply(r20, r21, [r22]);
              r21 = r12[14];
              r20 = r21.delete;
              r20 = Reflect.apply(r20, r21, [r22]);
              r20 = r12[29];
              r20 = Reflect.apply(r20, r15, [r22]);
              r21 = r12[20];
              r20 = r21.delete;
              r20 = Reflect.apply(r20, r21, [r22]);
              r1[16] = r16;
              block = 869; continue;
            case 1017:
              handler = 1100;
              r20 = r12[0];
              r18 = r12[1];
              r18 = r18[3];
              r18 = Reflect.apply(r20, r15, [r18]);
              r18 = r18.removeByPrefix;
              r19 = Reflect.apply(r18, r15, [r19]);
              r1[14] = r14;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1072:
              handler = 1100;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1091:
              handler = 1100;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1100:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[15] = r18;
              r18 = r1[16];
              if (r16 === r18) { block = 1165; continue; }
              if (r5 === r18) { block = 1156; continue; }
              if (r4 === r18) { block = 1147; continue; }
              if (r7 === r18) { block = 1138; continue; }
              r1[14] = r17;
              block = 75; continue;
            case 1138:
              handler = -1;
              r1[14] = r7;
              block = 75; continue;
            case 1147:
              handler = -1;
              r1[14] = r4;
              block = 75; continue;
            case 1156:
              handler = -1;
              r1[14] = r5;
              block = 75; continue;
            case 1165:
              handler = -1;
              r2 = r7;
              r1[13] = r7;
              throw r6;
            case 1174:
              handler = -1;
              if (r3 === r5) { block = 1206; continue; }
              if (r3 === r4) { block = 1194; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1194:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1206:
              handler = -1;
              throw r0;
            case 1208:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[13] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31755 · ?anon_0_
  function make31755(env) {
    return H.capture(function fn31755() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 670; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = globalThis;
              if (r12 === r7) { block = 636; continue; }
            case 51:
              handler = 601;
              r2 = r4;
              r1[3] = r4;
              r12 = r1[4];
              if (r11 === r12) { block = 145; continue; }
              if (r5 === r12) { block = 125; continue; }
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 97; continue; }
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 97:
              handler = 601;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 116:
              handler = 601;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 125:
              handler = 601;
              r12 = r1[5];
              r6 = r12;
              r1[6] = r11;
              r13 = r1[1];
              H.close(r13, true);
              throw r12;
            case 145:
              handler = 601;
              if (r3 === r5) { block = 592; continue; }
              if (r3 === r4) { block = 573; continue; }
              r14 = H.globalValue("Set");
              r1[0] = r11;
              r13 = r9[10];
              r12 = r13.keys;
              r17 = Reflect.apply(r12, r13, []);
              r12 = [];
              r16 = r1[0];
              r18 = r12;
              r13 = H.append(r18, r17, r16);
              r1[0] = r13;
              r15 = r9[13];
              r13 = r15.keys;
              r17 = Reflect.apply(r13, r15, []);
              r16 = r1[0];
              r18 = r12;
              r13 = H.append(r18, r17, r16);
              r1[0] = r13;
              r15 = r9[14];
              r13 = r15.keys;
              r17 = Reflect.apply(r13, r15, []);
              r16 = r1[0];
              r18 = r12;
              r13 = H.append(r18, r17, r16);
              r1[0] = r13;
              r15 = r9[18];
              r13 = r15.keys;
              r17 = Reflect.apply(r13, r15, []);
              r16 = r1[0];
              r18 = r12;
              r13 = H.append(r18, r17, r16);
              r1[0] = r13;
              r15 = r9[15];
              r13 = r15.keys;
              r17 = Reflect.apply(r13, r15, []);
              r16 = r1[0];
              r18 = r12;
              r13 = H.append(r18, r17, r16);
              r1[0] = r13;
              r15 = r9[20];
              r13 = r15.keys;
              r17 = Reflect.apply(r13, r15, []);
              r16 = r1[0];
              r18 = r12;
              r13 = H.append(r18, r17, r16);
              r1[0] = r13;
              r13 = void 0;
              r19 = r13;
              r18 = r12;
              r12 = Reflect.construct(r14, [r18]);
              r12 = H.isObject(r12) ? r12 : r13;
              r1[2] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[2] = r13;
              r1[1] = r12;
            case 377:
              handler = 601;
              r13 = r1[2];
              r12 = r1[1];
              step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
              r1[1] = r12;
              if (r12 === r10) { block = 416; continue; }
              r1[6] = r5;
              r12 = r9[29];
              r12 = Reflect.apply(r12, r10, [r13]);
              r1[6] = r11;
              block = 377; continue;
            case 416:
              handler = 601;
              r13 = r9[9];
              r12 = r13.clear;
              r12 = Reflect.apply(r12, r13, []);
              r13 = r9[12];
              r12 = r13.clear;
              r12 = Reflect.apply(r12, r13, []);
              r13 = r9[10];
              r12 = r13.clear;
              r12 = Reflect.apply(r12, r13, []);
              r13 = r9[22];
              r12 = r13.clear;
              r12 = Reflect.apply(r12, r13, []);
              r13 = r9[13];
              r12 = r13.clear;
              r12 = Reflect.apply(r12, r13, []);
              r13 = r9[14];
              r12 = r13.clear;
              r12 = Reflect.apply(r12, r13, []);
              r13 = r9[20];
              r12 = r13.clear;
              r12 = Reflect.apply(r12, r13, []);
              r13 = r9[0];
              r12 = r9[1];
              r12 = r12[3];
              r12 = Reflect.apply(r13, r10, [r12]);
              r13 = r12.removeByPrefix;
              r12 = r9[57];
              r13 = Reflect.apply(r13, r10, [r12]);
              r1[4] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 573:
              handler = 601;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 592:
              handler = 601;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 601:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[5] = r12;
              r12 = r1[6];
              if (r11 === r12) { block = 627; continue; }
              r1[4] = r5;
              block = 51; continue;
            case 627:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 636:
              handler = -1;
              if (r3 === r5) { block = 668; continue; }
              if (r3 === r4) { block = 656; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 656:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 668:
              handler = -1;
              throw r0;
            case 670:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36543
  function make36543(env) {
    return H.capture(function fn36543(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = {id: null, name: null};
      r2 = r4.id;
      r1.id = r2;
      r2 = r4.name;
      r1.name = r2;
      r2 = r4.description;
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = {};
      } else {
        r3 = {description: null};
        r4 = r4.description;
        r3.description = r4;
        r2 = r3;
      }
      r6 = r1;
      r5 = r2;
      r2 = H.spread(r6, r5);
      return r1;
    }, env);
  }

  // F36544
  function make36544(env) {
    return H.capture(function fn36544(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r3.startsWith;
      r1 = r2[1];
      r1 = Reflect.apply(r4, r3, [r1]);
      if (r1) {
        r2 = r2[3];
        r1 = r3 !== r2;
      }
      return r1;
    }, env);
  }

  // F36545
  function make36545(env) {
    return H.capture(function fn36545() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38268(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38269(scope);
    }, env);
  }

  // F36546
  function make36546(env) {
    return H.capture(function fn36546(arg1, arg2) {
      const get_savedAt = arg1.savedAt;
      const get_savedAt2 = arg2.savedAt;
      return get_savedAt - get_savedAt2;
    }, env);
  }

  // F36547
  function make36547(env) {
    return H.capture(function fn36547() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make38270(scope));
    }, env);
  }

  // F38268
  function make38268(env) {
    return H.capture(function fn38268(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make38902(scope));
    }, env);
  }

  // F38269
  function make38269(env) {
    return H.capture(function fn38269(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F38270 · ?anon_0_
  function make38270(env) {
    return H.capture(function fn38270() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 314; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 277; continue; }
              handler = 266;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 266;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 266;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 266;
              r5 = 1;
              if (r3 === r5) { block = 257; continue; }
              if (r3 === r4) { block = 238; continue; }
              r7 = env.p;
              r8 = r7.p;
              r13 = r8[30];
              r12 = r7[0];
              r11 = r7[1];
              r10 = r7[3];
              r9 = void 0;
              r9 = Reflect.apply(r13, r9, [r12, r11, r10]);
              if (r9) { block = 182; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 182:
              handler = 266;
              r8 = r8[3];
              r10 = r8.default;
              r9 = r10.setItem;
              r8 = r7[5];
              r7 = r7[4];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 238:
              handler = 266;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 257:
              handler = 266;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 266:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 277:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 300; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 300:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 312:
              handler = -1;
              throw r0;
            case 314:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38902 · ?anon_0_
  function make38902(env) {
    return H.capture(function fn38902(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 536; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = r12.p.p;
              r9 = null;
              r8 = globalThis;
              if (r6 === r7) { block = 502; continue; }
            case 57:
              handler = 474;
              r2 = r4;
              r1[8] = r4;
              r6 = r1[7];
              if (r13 === r6) { block = 345; continue; }
              if (r5 === r6) { block = 296; continue; }
              if (r3 === r5) { block = 287; continue; }
              if (r3 === r4) { block = 264; continue; }
              r15 = r1[3];
              r6 = r1[4];
              r14 = r1[5];
              r15 = Reflect.apply(r15, r11, [r0]);
              r6[2] = r15;
              r17 = H.globalValue("decodeURIComponent");
              r19 = r6[0];
              r18 = r19.slice;
              r16 = r14.p;
              r15 = r16[1];
              r15 = r15.length;
              r15 = Reflect.apply(r18, r19, [r15]);
              r15 = Reflect.apply(r17, r11, [r15]);
              r6[3] = r15;
              r17 = r14.p.p;
              r15 = r17[20];
              r14 = r15.get;
              r17 = r17[23];
              r16 = r16[0];
              r6 = r6[3];
              r6 = Reflect.apply(r17, r11, [r16, r6]);
              r6 = Reflect.apply(r14, r15, [r6]);
              r1[2] = r6;
              if (!(r6 == r9)) { block = 230; continue; }
              r6 = r1[4];
              r14 = r6[2];
              r15 = r14 == r9;
              r6 = void 0;
              if (r15) { block = 226; continue; }
              r6 = r14.savedAt;
            case 226:
              handler = 474;
              r1[2] = r6;
            case 230:
              handler = 474;
              r6 = r1[2];
              r1[1] = r6;
              if (!(r6 == r9)) { block = 246; continue; }
              r1[1] = r13;
            case 246:
              handler = 474;
              r14 = r1[4];
              r6 = r1[1];
              r14[1] = r6;
              r1[6] = r13;
              block = 300; continue;
            case 264:
              handler = 474;
              r1[6] = r13;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 287:
              handler = 474;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 296:
              handler = 474;
              r1[6] = r13;
            case 300:
              handler = 474;
              r6 = r1[4];
              r14 = {key: null, savedAt: null};
              r15 = r6[0];
              r14.key = r15;
              r6 = r6[1];
              r14.savedAt = r6;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 345:
              handler = 474;
              if (r3 === r5) { block = 465; continue; }
              if (r3 === r4) { block = 446; continue; }
              r1[5] = r12;
              r6 = H.scope(null);
              r1[4] = r6;
              r15 = r1[0];
              r6[0] = r15;
              r6[2] = r11;
              r6[3] = r11;
              r6[1] = r13;
              r1[6] = r5;
              r6 = r10[45];
              r1[3] = r6;
              r6 = r10[3];
              r14 = r6.default;
              r6 = r14.getItem;
              r14 = Reflect.apply(r6, r14, [r15]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 446:
              handler = 474;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 465:
              handler = 474;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 474:
              handler = -1;
              r6 = caught;
              r14 = r1[6];
              if (r13 === r14) { block = 493; continue; }
              r1[7] = r5;
              block = 57; continue;
            case 493:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 502:
              handler = -1;
              if (r3 === r5) { block = 534; continue; }
              if (r3 === r4) { block = 522; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 522:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 534:
              handler = -1;
              throw r0;
            case 536:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1481(void 0);
};
