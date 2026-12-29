// Metro 2153 · clearHistory
module.exports = function(H) {
  // F2154
  function make2154(env) {
    return H.capture(function module2153(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make15147(scope);
      scope[5] = make15149(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearHistory = make15148(scope);
      exports.getHistoryStorageUsage = make15146(scope);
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
      return void 0;
    }, env);
  }

  // F15146 · getHistoryStorageUsage
  function make15146(env) {
    return H.capture(function getHistoryStorageUsage(arg1, arg2) {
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

  // F15147 · _getHistoryStorageUsage
  function make15147(env) {
    return H.capture(function _getHistoryStorageUsage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25707(r4);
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

  // F15148 · clearHistory
  function make15148(env) {
    return H.capture(function clearHistory(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F15149 · _clearHistory
  function make15149(env) {
    return H.capture(function _clearHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25708(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F25707
  function make25707(env) {
    return H.capture(function fn25707(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[12] = 0;
      scope[13] = 0;
      scope[10] = 0;
      return H.generator(make33358(scope));
    }, env);
  }

  // F25708
  function make25708(env) {
    return H.capture(function fn25708(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make33359(scope));
    }, env);
  }

  // F33358 · ?anon_0_
  function make33358(env) {
    return H.capture(function fn33358(arg1, arg2) {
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
              if (r0 === r4) { block = 1429; continue; }
              r0 = arg2;
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r17 = 5;
              r16 = 6;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = globalThis;
              r11 = 4;
              r10 = "";
              r9 = 7;
              r8 = "/";
              if (r18 === r7) { block = 1395; continue; }
            case 71:
              handler = 1321;
              r2 = r4;
              r1[13] = r4;
              r18 = r1[12];
              if (r15 === r18) { block = 1157; continue; }
              if (r5 === r18) { block = 397; continue; }
              if (r4 === r18) { block = 377; continue; }
              if (r7 === r18) { block = 348; continue; }
              if (r11 === r18) { block = 246; continue; }
              if (r17 === r18) { block = 226; continue; }
              if (r16 === r18) { block = 213; continue; }
              if (r3 === r5) { block = 204; continue; }
              if (r3 === r4) { block = 174; continue; }
              r19 = r1[6];
              r18 = r0.size;
              r20 = Reflect.apply(r19, r13, [r18]);
              if (r20) { block = 152; continue; }
              r20 = 0;
            case 152:
              handler = 1321;
              r18 = r1[7];
              r19 = r1[8];
              r18 = r18 + r20;
              r19[8] = r18;
              r1[10] = r7;
              block = 217; continue;
            case 174:
              handler = 1321;
              r1[10] = r15;
              r18 = r1[4];
              H.close(r18, false);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 204:
              handler = 1321;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 213:
              handler = 1321;
              r1[10] = r7;
            case 217:
              handler = 1321;
              r1[10] = r15;
              block = 829; continue;
            case 226:
              handler = 1321;
              r18 = r1[11];
              r6 = r18;
              r1[10] = r15;
              r19 = r1[4];
              H.close(r19, true);
              throw r18;
            case 246:
              handler = 1321;
              if (r3 === r5) { block = 339; continue; }
              if (r3 === r4) { block = 309; continue; }
              r18 = r1[8];
              r18[7] = r0;
              r20 = r18[4];
              r19 = H.globalValue("Number");
              r18 = r18[7];
              r18 = r18.size;
              r18 = Reflect.apply(r19, r13, [r18]);
              if (r18) { block = 291; continue; }
              r18 = 0;
            case 291:
              handler = 1321;
              r19 = r1[8];
              r18 = r20 + r18;
              r19[4] = r18;
              r1[10] = r5;
              block = 368; continue;
            case 309:
              handler = 1321;
              r1[10] = r15;
              r18 = r1[2];
              H.close(r18, false);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 339:
              handler = 1321;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 348:
              handler = 1321;
              r19 = r1[8];
              r1[10] = r5;
              r18 = r19[5];
              r18 = r18 + r5;
              r19[5] = r18;
            case 368:
              handler = 1321;
              r1[10] = r15;
              block = 528; continue;
            case 377:
              handler = 1321;
              r18 = r1[11];
              r6 = r18;
              r1[10] = r15;
              r19 = r1[2];
              H.close(r19, true);
              throw r18;
            case 397:
              handler = 1321;
              if (r3 === r5) { block = 1148; continue; }
              if (r3 === r4) { block = 1129; continue; }
              r18 = r1[8];
              r18[0] = r0;
              r19 = r18[0];
              r21 = r19.identities;
              r20 = r21.flatMap;
              r19 = make37215(r13);
              r19 = Reflect.apply(r20, r21, [r19]);
              r18[1] = r19;
              r21 = r18[1];
              r20 = r21.flatMap;
              r19 = make37216(r13);
              r19 = Reflect.apply(r20, r21, [r19]);
              r18[2] = r19;
              r19 = H.globalValue("Set");
              r20 = void 0;
              r27 = r20;
              r19 = Reflect.construct(r19, []);
              r19 = H.isObject(r19) ? r19 : r20;
              r18[3] = r19;
              r18[4] = r15;
              r18[5] = r15;
              r18 = r18[2];
              r1[3] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[3] = r19;
              r1[2] = r18;
            case 528:
              handler = 1321;
              r19 = r1[3];
              r18 = r1[2];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[2] = r18;
              if (r18 === r13) { block = 717; continue; }
              r18 = r1[8];
              r1[10] = r5;
              r18[6] = r19;
              r18 = r18[6];
              r18 = r18.path;
              if (!r18) { block = 708; continue; }
              r18 = r1[8];
              r20 = r18[3];
              r19 = r20.has;
              r18 = r18[6];
              r18 = r18.path;
              r18 = Reflect.apply(r19, r20, [r18]);
              if (r18) { block = 708; continue; }
              r18 = r1[8];
              r20 = r18[3];
              r19 = r20.add;
              r18 = r18[6];
              r18 = r18.path;
              r18 = Reflect.apply(r19, r20, [r18]);
              r18 = r1[8];
              r19 = r1[9];
              r1[10] = r4;
              r19 = r19[3];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.stat;
              r18 = r18[6];
              r18 = r18.path;
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[12] = r11;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 708:
              handler = 1321;
              r1[10] = r15;
              block = 528; continue;
            case 717:
              handler = 1321;
              r19 = r1[8];
              r18 = r1[9];
              r19[8] = r15;
              r21 = r18[0];
              r20 = r18[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r13, [r20]);
              r20 = r20.localAgentDirectory;
              r21 = Reflect.apply(r20, r13, []);
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r20, r13, [r18]);
              r20 = r18.LOCAL_AGENT_DB_NAME;
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r10, [r21, r8, r20]);
              r19[9] = r18;
              r18 = ["", "-wal", "-shm"];
              r1[5] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[5] = r19;
              r1[4] = r18;
            case 829:
              handler = 1321;
              r19 = r1[5];
              r18 = r1[4];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[4] = r18;
              if (r18 === r13) { block = 960; continue; }
              r18 = r1[8];
              r18[10] = r19;
              r19 = r1[9];
              r1[10] = r11;
              r20 = r18[8];
              r1[7] = r20;
              r20 = H.globalValue("Number");
              r1[6] = r20;
              r19 = r19[3];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.stat;
              r22 = r18[9];
              r21 = r18[10];
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r10, [r22, r21]);
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[12] = r9;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 960:
              handler = 1321;
              r18 = r1[8];
              r20 = r1[9];
              r19 = {historyBytes: null, databaseBytes: null, attachmentBytes: null, chats: null, messages: null, attachments: null, missingFiles: null};
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[5];
              r20 = Reflect.apply(r21, r13, [r20]);
              r21 = r20.strToU8;
              r23 = H.globalValue("JSON");
              r22 = r23.stringify;
              r20 = r18[0];
              r20 = Reflect.apply(r22, r23, [r20]);
              r20 = Reflect.apply(r21, r13, [r20]);
              r20 = r20.length;
              r19.historyBytes = r20;
              r20 = r18[8];
              r19.databaseBytes = r20;
              r20 = r18[4];
              r19.attachmentBytes = r20;
              r20 = r18[1];
              r20 = r20.length;
              r19.chats = r20;
              r22 = r18[1];
              r21 = r22.reduce;
              r20 = make37217(r13);
              r20 = Reflect.apply(r21, r22, [r20, r15]);
              r19.messages = r20;
              r20 = r18[2];
              r20 = r20.length;
              r19.attachments = r20;
              r18 = r18[5];
              r19.missingFiles = r18;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 1129:
              handler = 1321;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1148:
              handler = 1321;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1157:
              handler = 1321;
              if (r3 === r5) { block = 1312; continue; }
              if (r3 === r4) { block = 1293; continue; }
              r1[9] = r14;
              r18 = H.scope(null);
              r1[8] = r18;
              r20 = r1[0];
              r19 = r1[1];
              r18[0] = r13;
              r18[1] = r13;
              r18[2] = r13;
              r18[3] = r13;
              r18[4] = r13;
              r18[5] = r13;
              r18[6] = r13;
              r18[7] = r13;
              r18[8] = r13;
              r18[9] = r13;
              r18[10] = r13;
              r21 = r14[0];
              r18 = r14[1];
              r18 = r18[3];
              r18 = Reflect.apply(r21, r13, [r18]);
              r18 = r18.buildHistoryBundle;
              r19 = Reflect.apply(r18, r13, [r20, r19]);
              r1[12] = r5;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1293:
              handler = 1321;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1312:
              handler = 1321;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1321:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[11] = r18;
              r18 = r1[10];
              if (r15 === r18) { block = 1386; continue; }
              if (r5 === r18) { block = 1377; continue; }
              if (r4 === r18) { block = 1368; continue; }
              if (r7 === r18) { block = 1359; continue; }
              r1[12] = r16;
              block = 71; continue;
            case 1359:
              handler = -1;
              r1[12] = r17;
              block = 71; continue;
            case 1368:
              handler = -1;
              r1[12] = r7;
              block = 71; continue;
            case 1377:
              handler = -1;
              r1[12] = r4;
              block = 71; continue;
            case 1386:
              handler = -1;
              r2 = r7;
              r1[13] = r7;
              throw r6;
            case 1395:
              handler = -1;
              if (r3 === r5) { block = 1427; continue; }
              if (r3 === r4) { block = 1415; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1415:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1427:
              handler = -1;
              throw r0;
            case 1429:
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

  // F33359 · ?anon_0_
  function make33359(env) {
    return H.capture(function fn33359(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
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
              if (r0 === r4) { block = 987; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = 4;
              if (r12 === r7) { block = 953; continue; }
            case 52:
              handler = 905;
              r2 = r4;
              r1[11] = r4;
              r12 = r1[10];
              if (r11 === r12) { block = 762; continue; }
              if (r5 === r12) { block = 268; continue; }
              if (r4 === r12) { block = 248; continue; }
              if (r7 === r12) { block = 228; continue; }
              if (r3 === r5) { block = 219; continue; }
              if (r3 === r4) { block = 178; continue; }
              r12 = r1[6];
              r13 = r1[7];
              r14 = r12[3];
              r14 = r14 + r5;
              r12[3] = r14;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[8];
              r13 = Reflect.apply(r14, r9, [r13]);
              r14 = r13.closeLocalAgentChat;
              r13 = r12[4];
              r13 = r13.id;
              r12 = r12[6];
              r12 = r12.id;
              r12 = Reflect.apply(r14, r9, [r13, r12]);
              r1[9] = r5;
              block = 454; continue;
            case 178:
              handler = 905;
              r1[9] = r5;
              r12 = r1[4];
              H.close(r12, false);
              r1[9] = r11;
              r12 = r1[2];
              H.close(r12, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 219:
              handler = 905;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 228:
              handler = 905;
              r12 = r1[8];
              r6 = r12;
              r1[9] = r5;
              r13 = r1[4];
              H.close(r13, true);
              throw r12;
            case 248:
              handler = 905;
              r12 = r1[8];
              r6 = r12;
              r1[9] = r11;
              r13 = r1[2];
              H.close(r13, true);
              throw r12;
            case 268:
              handler = 905;
              if (r3 === r5) { block = 753; continue; }
              if (r3 === r4) { block = 734; continue; }
              r12 = r1[6];
              r13 = r1[7];
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[6];
              r13 = Reflect.apply(r14, r9, [r13]);
              r13 = r13.localAgentConfig;
              r13 = Reflect.apply(r13, r9, []);
              r15 = r13.identities;
              r14 = r15.filter;
              r13 = make37218(r12);
              r13 = Reflect.apply(r14, r15, [r13]);
              r12[2] = r13;
              r12[3] = r11;
              r12 = r12[2];
              r1[3] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[3] = r13;
              r1[2] = r12;
            case 368:
              handler = 905;
              r13 = r1[3];
              r12 = r1[2];
              step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
              r1[2] = r12;
              if (r12 === r9) { block = 648; continue; }
              r12 = r1[6];
              r1[9] = r5;
              r12[4] = r13;
              r13 = r12[4];
              r15 = r13.chats;
              r14 = r15.filter;
              r13 = make37219(r12);
              r13 = Reflect.apply(r14, r15, [r13]);
              r12[5] = r13;
              r12 = r12[5];
              r1[5] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[5] = r13;
              r1[4] = r12;
            case 454:
              handler = 905;
              r13 = r1[5];
              r12 = r1[4];
              step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
              r1[4] = r12;
              if (r12 === r9) { block = 564; continue; }
              r12 = r1[6];
              r13 = r1[7];
              r1[9] = r4;
              r12[6] = r14;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[7];
              r13 = Reflect.apply(r14, r9, [r13]);
              r14 = r13.deleteLocalAgentChat;
              r13 = r12[4];
              r13 = r13.id;
              r12 = r12[6];
              r12 = r12.id;
              r13 = Reflect.apply(r14, r9, [r13, r12]);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 564:
              handler = 905;
              r12 = r1[6];
              r13 = r12[0];
              if (!r13) { block = 639; continue; }
              r13 = r12[1];
              if (r13) { block = 639; continue; }
              r12 = r12[5];
              r12 = r12.length;
              if (!r12) { block = 639; continue; }
              r12 = r1[6];
              r13 = r1[7];
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[8];
              r13 = Reflect.apply(r14, r9, [r13]);
              r13 = r13.closeLocalAgentIdentity;
              r12 = r12[4];
              r12 = r12.id;
              r12 = Reflect.apply(r13, r9, [r12]);
            case 639:
              handler = 905;
              r1[9] = r11;
              block = 368; continue;
            case 648:
              handler = 905;
              r12 = r1[6];
              r13 = r12[0];
              if (r13) { block = 697; continue; }
              r12 = r12[3];
              if (!r12) { block = 697; continue; }
              r12 = r1[7];
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[8];
              r12 = Reflect.apply(r13, r9, [r12]);
              r12 = r12.closeAllLocalAgentChats;
              r12 = Reflect.apply(r12, r9, []);
            case 697:
              handler = 905;
              r12 = r1[6];
              r13 = {chats: null};
              r12 = r12[3];
              r13.chats = r12;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 734:
              handler = 905;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 753:
              handler = 905;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 762:
              handler = 905;
              if (r3 === r5) { block = 896; continue; }
              if (r3 === r4) { block = 877; continue; }
              r1[7] = r10;
              r12 = H.scope(null);
              r1[6] = r12;
              r13 = r1[0];
              r12[0] = r13;
              r13 = r1[1];
              r12[1] = r13;
              r12[2] = r9;
              r12[3] = r9;
              r12[4] = r9;
              r12[5] = r9;
              r12[6] = r9;
              r13 = r10[0];
              r12 = r10[1];
              r12 = r12[6];
              r12 = Reflect.apply(r13, r9, [r12]);
              r12 = r12.ensureLocalAgentConfigLoaded;
              r13 = Reflect.apply(r12, r9, []);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 877:
              handler = 905;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 896:
              handler = 905;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 905:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[8] = r12;
              r12 = r1[9];
              if (r11 === r12) { block = 944; continue; }
              if (r5 === r12) { block = 935; continue; }
              r1[10] = r7;
              block = 52; continue;
            case 935:
              handler = -1;
              r1[10] = r4;
              block = 52; continue;
            case 944:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 953:
              handler = -1;
              if (r3 === r5) { block = 985; continue; }
              if (r3 === r4) { block = 973; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 973:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 985:
              handler = -1;
              throw r0;
            case 987:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F37215
  function make37215(env) {
    return H.capture(function fn37215(arg1) {
      return arg1.chats;
    }, env);
  }

  // F37216
  function make37216(env) {
    return H.capture(function fn37216(arg1) {
      return arg1.attachments;
    }, env);
  }

  // F37217
  function make37217(env) {
    return H.capture(function fn37217(arg1, arg2) {
      const get_messages = arg2.messages;
      const get_length = get_messages.length;
      return arg1 + get_length;
    }, env);
  }

  // F37218
  function make37218(env) {
    return H.capture(function fn37218(arg1) {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[0];
      r0 = !r3;
      if (r3) {
        r2 = arg1;
        r2 = r2.id;
        r0 = r2 === r3;
      }
      return r0;
    }, env);
  }

  // F37219
  function make37219(env) {
    return H.capture(function fn37219(arg1) {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[1];
      r0 = !r3;
      if (r3) {
        r2 = arg1;
        r2 = r2.id;
        r0 = r2 === r3;
      }
      return r0;
    }, env);
  }

  return make2154(void 0);
};
