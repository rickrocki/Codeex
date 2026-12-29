// Metro 1465 · markSessionCachesActive
module.exports = function(H) {
  // F1466
  function make1466(env) {
    return H.capture(function module1465(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make10407(scope);
      scope[4] = make10409(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.markSessionCachesActive = make10405(scope);
      exports.purgeDeviceCaches = make10408(scope);
      exports.purgeSessionCaches = make10406(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F10405 · markSessionCachesActive
  function make10405(env) {
    return H.capture(function markSessionCachesActive(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_markConversationSessionActive = value4.markConversationSessionActive;
      get_markConversationSessionActive(arg1, arg2);
      const value5 = value2[3];
      const value6 = value(value5);
      const get_markModelSessionActive = value6.markModelSessionActive;
      get_markModelSessionActive(arg1, arg2);
      return void 0;
    }, env);
  }

  // F10406 · purgeSessionCaches
  function make10406(env) {
    return H.capture(function purgeSessionCaches(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[3];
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

  // F10407 · _purgeSessionCaches
  function make10407(env) {
    return H.capture(function _purgeSessionCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22614(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[3] = r2;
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

  // F10408 · purgeDeviceCaches
  function make10408(env) {
    return H.capture(function purgeDeviceCaches(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F10409 · _purgeDeviceCaches
  function make10409(env) {
    return H.capture(function _purgeDeviceCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22615(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F22614
  function make22614(env) {
    return H.capture(function fn22614(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31727(scope));
    }, env);
  }

  // F22615
  function make22615(env) {
    return H.capture(function fn22615(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make31728(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F31727 · ?anon_0_
  function make31727(env) {
    return H.capture(function fn31727(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 389; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 352; continue; }
              handler = 341;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 341;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 341;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 341;
              r5 = 1;
              if (r3 === r5) { block = 332; continue; }
              if (r3 === r4) { block = 313; continue; }
              r7 = env.p;
              r13 = r1[0];
              r12 = r1[1];
              r14 = r7[0];
              r11 = r7[1];
              r8 = r11[4];
              r7 = void 0;
              r8 = Reflect.apply(r14, r7, [r8]);
              r8 = r8.forgetSessionStats;
              r8 = Reflect.apply(r8, r7, [r13, r12]);
              r8 = globalThis;
              r10 = H.globalValue("Promise");
              r9 = r10.all;
              r8 = r11[2];
              r8 = Reflect.apply(r14, r7, [r8]);
              r8 = r8.markConversationSessionArchived;
              r15 = Reflect.apply(r8, r7, [r13, r12]);
              r8 = [];
              r8[0] = r15;
              r15 = r11[3];
              r15 = Reflect.apply(r14, r7, [r15]);
              r15 = r15.clearModelCacheForSession;
              r15 = Reflect.apply(r15, r7, [r13, r12]);
              r8[1] = r15;
              r11 = r11[5];
              r11 = Reflect.apply(r14, r7, [r11]);
              r11 = r11.clearSessionAttachments;
              r11 = Reflect.apply(r11, r7, [r13, r12]);
              r8[2] = r11;
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r9.catch;
              r7 = make36533(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 313:
              handler = 341;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 332:
              handler = 341;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 341:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 352:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 387; continue; }
              if (r3 === r4) { block = 375; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 375:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 387:
              handler = -1;
              throw r0;
            case 389:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F31728 · ?anon_0_
  function make31728(env) {
    return H.capture(function fn31728(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 1232; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1195; continue; }
              handler = 1184;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 1077; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 1184;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 1184;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 1184;
              if (r3 === r5) { block = 1068; continue; }
              if (r3 === r4) { block = 1049; continue; }
              r12 = r1[2];
              r13 = r1[3];
              r9 = r13[0];
              r7 = r13[1];
              r8 = r7[4];
              r7 = void 0;
              r8 = Reflect.apply(r9, r7, [r8]);
              r9 = r8.clearSessionStatsForDevice;
              r8 = r12[0];
              r8 = Reflect.apply(r9, r7, [r8]);
              r11 = globalThis;
              r10 = H.globalValue("Promise");
              r9 = r10.all;
              r14 = r13[0];
              r8 = r13[1];
              r8 = r8[6];
              r8 = Reflect.apply(r14, r7, [r8]);
              r14 = r8.clearSessionCache;
              r8 = r12[0];
              r14 = Reflect.apply(r14, r7, [r8]);
              r8 = [];
              r8[0] = r14;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[2];
              r14 = Reflect.apply(r15, r7, [r14]);
              r15 = r14.clearConversationCaches;
              r14 = r12[0];
              r14 = Reflect.apply(r15, r7, [r14]);
              r8[1] = r14;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r7, [r14]);
              r15 = r14.clearModelCaches;
              r14 = r12[0];
              r14 = Reflect.apply(r15, r7, [r14]);
              r8[2] = r14;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[7];
              r14 = Reflect.apply(r15, r7, [r14]);
              r15 = r14.clearAppModelDefault;
              r14 = r12[0];
              r14 = Reflect.apply(r15, r7, [r14]);
              r8[3] = r14;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[8];
              r14 = Reflect.apply(r15, r7, [r14]);
              r15 = r14.clearModelEffortPrefsForDevice;
              r14 = r12[0];
              r14 = Reflect.apply(r15, r7, [r14]);
              r8[4] = r14;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[9];
              r14 = Reflect.apply(r15, r7, [r14]);
              r15 = r14.clearModelVisibilityForDevice;
              r14 = r12[0];
              r14 = Reflect.apply(r15, r7, [r14]);
              r8[5] = r14;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[10];
              r14 = Reflect.apply(r15, r7, [r14]);
              r15 = r14.clearPermissionForDevice;
              r14 = r12[0];
              r14 = Reflect.apply(r15, r7, [r14]);
              r8[6] = r14;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[11];
              r14 = Reflect.apply(r15, r7, [r14]);
              r15 = r14.clearPendingTeamForDevice;
              r14 = r12[0];
              r14 = Reflect.apply(r15, r7, [r14]);
              r8[7] = r14;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[12];
              r14 = Reflect.apply(r15, r7, [r14]);
              r15 = r14.clearSessionReadStateForDevice;
              r14 = r12[0];
              r14 = Reflect.apply(r15, r7, [r14]);
              r8[8] = r14;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[13];
              r14 = Reflect.apply(r15, r7, [r14]);
              r15 = r14.clearCommandCatalogCaches;
              r14 = r12[0];
              r14 = Reflect.apply(r15, r7, [r14]);
              r8[9] = r14;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[14];
              r14 = Reflect.apply(r15, r7, [r14]);
              r15 = r14.clearCatalogs;
              r14 = r12[0];
              r14 = Reflect.apply(r15, r7, [r14]);
              r8[10] = r14;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[5];
              r14 = Reflect.apply(r15, r7, [r14]);
              r15 = r14.clearAttachmentCaches;
              r14 = r12[0];
              r14 = Reflect.apply(r15, r7, [r14]);
              r8[11] = r14;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[15];
              r14 = Reflect.apply(r15, r7, [r14]);
              r14 = r14.clearLocalImageCaches;
              r14 = Reflect.apply(r14, r7, []);
              r8[12] = r14;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[16];
              r13 = Reflect.apply(r14, r7, [r13]);
              r14 = r13.clearDraftsForDevice;
              r13 = r12[0];
              r13 = r13.instanceId;
              r13 = Reflect.apply(r14, r7, [r13]);
              r8[13] = r13;
              r12 = r12[1];
              r12 = r12.skipOutbox;
              if (r12) { block = 759; continue; }
              r12 = r1[2];
              r13 = r1[3];
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[17];
              r13 = Reflect.apply(r14, r7, [r13]);
              r13 = r13.forgetOutboxEntriesOfDevice;
              r12 = r12[0];
              r12 = r12.instanceId;
              r13 = Reflect.apply(r13, r7, [r12]);
              block = 777; continue;
            case 759:
              handler = 1184;
              r14 = H.globalValue("Promise");
              r12 = r14.resolve;
              r11 = false;
              r13 = Reflect.apply(r12, r14, [r11]);
            case 777:
              handler = 1184;
              r11 = r1[2];
              r12 = r1[3];
              r8[14] = r13;
              r14 = r12[0];
              r13 = r12[1];
              r13 = r13[18];
              r13 = Reflect.apply(r14, r7, [r13]);
              r14 = r13.clearReadingPositionsForDevice;
              r13 = r11[0];
              r13 = r13.instanceId;
              r13 = Reflect.apply(r14, r7, [r13]);
              r8[15] = r13;
              r14 = r12[0];
              r13 = r12[1];
              r13 = r13[19];
              r13 = Reflect.apply(r14, r7, [r13]);
              r14 = r13.removeDeviceIndex;
              r13 = r11[0];
              r15 = r13.instanceId;
              r13 = [];
              r13[0] = r15;
              r13 = Reflect.apply(r14, r7, [r13]);
              r8[16] = r13;
              r14 = r12[0];
              r13 = r12[1];
              r13 = r13[20];
              r13 = Reflect.apply(r14, r7, [r13]);
              r14 = r13.clearSessionTagsForDevice;
              r13 = r11[0];
              r13 = r13.instanceId;
              r13 = Reflect.apply(r14, r7, [r13]);
              r8[17] = r13;
              r14 = r12[0];
              r13 = r12[1];
              r13 = r13[21];
              r13 = Reflect.apply(r14, r7, [r13]);
              r14 = r13.clearWorkspacePinsForDevice;
              r13 = r11[0];
              r13 = r13.instanceId;
              r13 = Reflect.apply(r14, r7, [r13]);
              r8[18] = r13;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[22];
              r12 = Reflect.apply(r13, r7, [r12]);
              r12 = r12.clearAiCommitForDevice;
              r11 = r11[0];
              r11 = r11.instanceId;
              r11 = Reflect.apply(r12, r7, [r11]);
              r8[19] = r11;
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r9.catch;
              r7 = make36534(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1049:
              handler = 1184;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1068:
              handler = 1184;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 1077:
              handler = 1184;
              r5 = 1;
              if (r3 === r5) { block = 1175; continue; }
              if (r3 === r4) { block = 1156; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r9 = void 0;
              r8[1] = r9;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              if (!(r7 === r9)) { block = 1129; continue; }
              r7 = {};
            case 1129:
              handler = 1184;
              r8[1] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 1156:
              handler = 1184;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1175:
              handler = 1184;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 1184:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 1195:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1230; continue; }
              if (r3 === r4) { block = 1218; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1218:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1230:
              handler = -1;
              throw r0;
            case 1232:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F36533
  function make36533(env) {
    return H.capture(function fn36533() {
      return void 0;
    }, env);
  }

  // F36534
  function make36534(env) {
    return H.capture(function fn36534() {
      return void 0;
    }, env);
  }

  return make1466(void 0);
};
