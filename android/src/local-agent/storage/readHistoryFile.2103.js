// Metro 2103 · readHistoryFile
module.exports = function(H) {
  // F2104
  function make2104(env) {
    return H.capture(function module2103(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make14713(scope);
      scope[5] = make14714(scope);
      const fn_readHistoryFile = make14715(scope);
      scope[6] = fn_readHistoryFile;
      scope[7] = make14716(scope);
      scope[8] = make14717(scope);
      scope[9] = make14718(void 0);
      const fn_applyHistory = make14719(scope);
      scope[10] = fn_applyHistory;
      scope[11] = make14720(scope);
      scope[12] = make14722(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyHistory = fn_applyHistory;
      exports.importHistoryFromFile = make14721(scope);
      exports.readHistoryFile = fn_readHistoryFile;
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

  // F14713 · readLegacyFiles
  function make14713(env) {
    return H.capture(function readLegacyFiles(arg1, arg2) {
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

  // F14714 · _readLegacyFiles
  function make14714(env) {
    return H.capture(function _readLegacyFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25457(r4);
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

  // F14715 · readHistoryFile
  function make14715(env) {
    return H.capture(function readHistoryFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F14716 · _readHistoryFile
  function make14716(env) {
    return H.capture(function _readHistoryFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25458(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F14717 · restoredIdentity
  function make14717(env) {
    return H.capture(function restoredIdentity(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r3 = {id: null, chats: null, defaultModels: null};
      r5 = r4[0];
      r4 = r4[1];
      r6 = r4[7];
      r2 = void 0;
      r6 = Reflect.apply(r5, r2, [r6]);
      r6 = r6.newAgentIdentityId;
      r10 = Reflect.apply(r6, r2, []);
      r6 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.random;
      r8 = Reflect.apply(r7, r8, []);
      r7 = r8.toString;
      r0 = 36;
      r8 = Reflect.apply(r7, r8, [r0]);
      r7 = r8.slice;
      r1 = 8;
      r0 = 2;
      r9 = Reflect.apply(r7, r8, [r0, r1]);
      r6 = H.globalValue("HermesInternal");
      r8 = r6.concat;
      r7 = "-";
      r6 = "";
      r6 = Reflect.apply(r8, r6, [r10, r7, r9]);
      r3.id = r6;
      r6 = [];
      r3.chats = r6;
      r6 = arg1;
      r6 = r6.defaultModels;
      r4 = r4[7];
      r4 = Reflect.apply(r5, r2, [r4]);
      r4 = r4.localAgentConfig;
      r4 = Reflect.apply(r4, r2, []);
      r8 = r4.channels;
      r4 = H.scope(null);
      r4[0] = r2;
      r7 = r6.text;
      r4[0] = r7;
      r5 = r8.find;
      r4 = make33173(r4);
      r9 = Reflect.apply(r5, r8, [r4]);
      if (!(r9)) {
        r5 = {channelId: "", model: ""};
      } else {
        r4 = {channelId: null, model: null};
        r9 = r9.id;
        r4.channelId = r9;
        r7 = r7.model;
        r4.model = r7;
        r5 = r4;
      }
      r4 = {text: null, image: null, video: null};
      r4.text = r5;
      r5 = H.scope(null);
      r9 = r6.image;
      r5[0] = r9;
      r7 = r8.find;
      r5 = make33173(r5);
      r10 = Reflect.apply(r7, r8, [r5]);
      if (!(r10)) {
        r5 = {channelId: "", model: ""};
      } else {
        r7 = {channelId: null, model: null};
        r10 = r10.id;
        r7.channelId = r10;
        r9 = r9.model;
        r7.model = r9;
        r5 = r7;
      }
      r4.image = r5;
      r5 = H.scope(null);
      r7 = r6.video;
      r5[0] = r7;
      r6 = r8.find;
      r5 = make33173(r5);
      r8 = Reflect.apply(r6, r8, [r5]);
      if (!(r8)) {
        r5 = {channelId: "", model: ""};
      } else {
        r6 = {channelId: null, model: null};
        r8 = r8.id;
        r6.channelId = r8;
        r7 = r7.model;
        r6.model = r7;
        r5 = r6;
      }
      r4.video = r5;
      r3.defaultModels = r4;
      return r3;
    }, env);
  }

  // F14718 · extension
  function make14718(env) {
    return H.capture(function extension(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = new RegExp("\\.([a-z0-9]{1,12})$", "i");
      r3 = r4.exec;
      r2 = arg1;
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3[1];
      }
      if (!(!(r2 == r0))) {
        r2 = "bin";
      }
      return r2;
    }, env);
  }

  // F14719 · applyHistory
  function make14719(env) {
    return H.capture(function applyHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F14720 · _applyHistory
  function make14720(env) {
    return H.capture(function _applyHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25459(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F14721 · importHistoryFromFile
  function make14721(env) {
    return H.capture(function importHistoryFromFile(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F14722 · _importHistoryFromFile
  function make14722(env) {
    return H.capture(function _importHistoryFromFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25460(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F25457
  function make25457(env) {
    return H.capture(function fn25457(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make33171(scope));
    }, env);
  }

  // F25458
  function make25458(env) {
    return H.capture(function fn25458(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[13] = 0;
      scope[14] = 0;
      scope[11] = 0;
      return H.generator(make33172(scope));
    }, env);
  }

  // F25459
  function make25459(env) {
    return H.capture(function fn25459(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[30] = 0;
      scope[31] = 0;
      scope[28] = 0;
      const value2 = H.generator(make33174(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F25460
  function make25460(env) {
    return H.capture(function fn25460(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make33175(scope));
    }, env);
  }

  // F33171 · ?anon_0_
  function make33171(env) {
    return H.capture(function fn33171(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 991; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = "base64";
              r15 = globalThis;
              r14 = "/attachments/";
              r13 = "";
              r12 = env.p;
              r11 = true;
              r10 = "/";
              r9 = "attachments/";
              r8 = false;
              if (r6 === r7) { block = 957; continue; }
            case 79:
              handler = 929;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r18 === r6) { block = 296; continue; }
              if (r5 === r6) { block = 273; continue; }
              if (r3 === r5) { block = 264; continue; }
              if (r3 === r4) { block = 241; continue; }
              r19 = r1[2];
              r6 = r1[3];
              r19 = Reflect.apply(r19, r17, [r0]);
              r6[8] = r19;
              r20 = r6[6];
              r28 = r6[2];
              r26 = r6[3];
              r24 = r6[5];
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r29 = r9;
              r27 = r10;
              r25 = r10;
              r19 = Reflect.apply(r19, r29, [r28, r27, r26, r25, r24]);
              r20.archivePath = r19;
              r21 = r6[1];
              r19 = r6[6];
              r20 = r19.archivePath;
              r19 = r6[8];
              r21[r20] = r19;
              r20 = r6[6];
              r19 = r6[8];
              r19 = r19.length;
              r20.size = r19;
              r6 = r6[6];
              r6.missingFile = r8;
              r1[5] = r18;
              block = 650; continue;
            case 241:
              handler = 929;
              r1[5] = r18;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 264:
              handler = 929;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 273:
              handler = 929;
              r6 = r1[3];
              r1[5] = r18;
              r6 = r6[6];
              r6.missingFile = r11;
              block = 650; continue;
            case 296:
              handler = 929;
              if (r3 === r5) { block = 920; continue; }
              if (r3 === r4) { block = 901; continue; }
              r1[4] = r12;
              r19 = H.scope(null);
              r1[3] = r19;
              r6 = r1[0];
              r19[0] = r6;
              r20 = r1[1];
              r19[1] = r20;
              r19[3] = r17;
              r19[4] = r17;
              r19[5] = r17;
              r19[6] = r17;
              r19[7] = r17;
              r19[8] = r17;
              r19[2] = r18;
              r19 = r19[2];
              r6 = r6.identities;
              r6 = r6.length;
              if (!(r19 < r6)) { block = 790; continue; }
            case 390:
              handler = 929;
              r6 = r1[3];
              r6[3] = r18;
              r19 = r6[3];
              r20 = r6[0];
              r20 = r20.identities;
              r6 = r6[2];
              r6 = r20[r6];
              r6 = r6.chats;
              r6 = r6.length;
              if (!(r19 < r6)) { block = 748; continue; }
            case 438:
              handler = 929;
              r6 = r1[3];
              r19 = r6[0];
              r20 = r19.identities;
              r19 = r6[2];
              r19 = r20[r19];
              r20 = r19.chats;
              r19 = r6[3];
              r19 = r20[r19];
              r6[4] = r19;
              r6[5] = r18;
              r19 = r6[5];
              r6 = r6[4];
              r6 = r6.attachments;
              r6 = r6.length;
              if (!(r19 < r6)) { block = 692; continue; }
            case 508:
              handler = 929;
              r6 = r1[3];
              r19 = r6[4];
              r20 = r19.attachments;
              r19 = r6[5];
              r19 = r20[r19];
              r6[6] = r19;
              r19 = r6[6];
              r19 = r19.path;
              r6[7] = r19;
              r19 = r6[6];
              r19.path = r13;
              r6 = r6[7];
              if (!r6) { block = 650; continue; }
              r19 = r1[3];
              r6 = r1[4];
              r20 = r19[7];
              r19 = r20.startsWith;
              r21 = r6[0];
              r6 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r21, r17, [r6]);
              r6 = r6.localAgentDirectory;
              r21 = Reflect.apply(r6, r17, []);
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r13, [r21, r14]);
              r19 = Reflect.apply(r19, r20, [r6]);
              r6 = r1[3];
              if (r19) { block = 809; continue; }
              r19 = r6[6];
              r19.missingFile = r11;
            case 650:
              handler = 929;
              r19 = r1[3];
              r20 = r19[5];
              r20 = r20 + r5;
              r19[5] = r20;
              r20 = r19[5];
              r19 = r19[4];
              r19 = r19.attachments;
              r19 = r19.length;
              if (r20 < r19) { block = 508; continue; }
            case 692:
              handler = 929;
              r19 = r1[3];
              r20 = r19[3];
              r20 = r20 + r5;
              r19[3] = r20;
              r20 = r19[3];
              r21 = r19[0];
              r21 = r21.identities;
              r19 = r19[2];
              r19 = r21[r19];
              r19 = r19.chats;
              r19 = r19.length;
              if (r20 < r19) { block = 438; continue; }
            case 748:
              handler = 929;
              r19 = r1[3];
              r20 = r19[2];
              r20 = r20 + r5;
              r19[2] = r20;
              r20 = r19[2];
              r19 = r19[0];
              r19 = r19.identities;
              r19 = r19.length;
              if (r20 < r19) { block = 390; continue; }
            case 790:
              handler = 929;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 809:
              handler = 929;
              r19 = r1[4];
              r1[5] = r5;
              r21 = r19[0];
              r20 = r19[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.base64ToBytes;
              r1[2] = r20;
              r19 = r19[3];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.readFile;
              r6 = r6[7];
              r19 = Reflect.apply(r19, r20, [r6, r16]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 901:
              handler = 929;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 920:
              handler = 929;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 929:
              handler = -1;
              r6 = caught;
              r19 = r1[5];
              if (r18 === r19) { block = 948; continue; }
              r1[6] = r5;
              block = 79; continue;
            case 948:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 957:
              handler = -1;
              if (r3 === r5) { block = 989; continue; }
              if (r3 === r4) { block = 977; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 977:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 989:
              handler = -1;
              throw r0;
            case 991:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33172 · ?anon_0_
  function make33172(env) {
    return H.capture(function fn33172(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1376; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 4;
              r14 = 5;
              r13 = 6;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = "base64";
              r8 = false;
              if (r16 === r7) { block = 1342; continue; }
            case 64:
              handler = 1268;
              r2 = r4;
              r1[14] = r4;
              r16 = r1[13];
              if (r12 === r16) { block = 1073; continue; }
              if (r5 === r16) { block = 1040; continue; }
              if (r4 === r16) { block = 204; continue; }
              if (r7 === r16) { block = 165; continue; }
              if (r15 === r16) { block = 145; continue; }
              if (r14 === r16) { block = 125; continue; }
              r16 = r1[12];
              r6 = r16;
              r1[11] = r7;
              r17 = r1[5];
              H.close(r17, true);
              throw r16;
            case 125:
              handler = 1268;
              r16 = r1[12];
              r6 = r16;
              r1[11] = r4;
              r17 = r1[3];
              H.close(r17, true);
              throw r16;
            case 145:
              handler = 1268;
              r16 = r1[12];
              r6 = r16;
              r1[11] = r12;
              r17 = r1[1];
              H.close(r17, true);
              throw r16;
            case 165:
              handler = 1268;
              if (r3 === r5) { block = 195; continue; }
              if (!(r3 === r4)) { block = 475; continue; }
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 195:
              handler = 1268;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 204:
              handler = 1268;
              if (r3 === r5) { block = 1031; continue; }
              if (r3 === r4) { block = 1008; continue; }
              r16 = r1[7];
              r18 = r1[8];
              r17 = r1[9];
              r16 = Reflect.apply(r16, r10, [r0]);
              r16 = Reflect.apply(r18, r10, [r16]);
              r17[0] = r16;
              r1[11] = r12;
              r17 = r1[9];
              r16 = r1[10];
              r17 = r17[0];
              r18 = r16[0];
              r16 = r16[1];
              r16 = r16[6];
              r16 = Reflect.apply(r18, r10, [r16]);
              r16 = r16.HISTORY_ENTRY;
              r16 = r17[r16];
              if (r16) { block = 319; continue; }
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r17 = {ok: false, error: "entry-missing"};
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 319:
              handler = 1268;
              r16 = r1[9];
              r17 = r1[10];
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[6];
              r18 = Reflect.apply(r19, r10, [r18]);
              r18 = r18.parseHistoryJson;
              r20 = r17[0];
              r19 = r17[1];
              r19 = r19[5];
              r19 = Reflect.apply(r20, r10, [r19]);
              r19 = r19.strFromU8;
              r20 = r16[0];
              r21 = r17[0];
              r17 = r17[1];
              r17 = r17[6];
              r17 = Reflect.apply(r21, r10, [r17]);
              r17 = r17.HISTORY_ENTRY;
              r17 = r20[r17];
              r17 = Reflect.apply(r19, r10, [r17]);
              r17 = Reflect.apply(r18, r10, [r17]);
              r16[1] = r17;
              r16 = r16[1];
              r17 = r16.ok;
              r16 = r1[9];
              r16 = r16[1];
              if (r17) { block = 457; continue; }
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r16;
              return r17;
            case 457:
              handler = 1268;
              r16 = r16.bundle;
              r16 = r16.version;
              if (r16 === r5) { block = 949; continue; }
            case 475:
              handler = 1268;
              r16 = r1[9];
              r16 = r16[1];
              r16 = r16.bundle;
              r16 = r16.identities;
              r1[2] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[2] = r17;
              r1[1] = r16;
            case 513:
              handler = 1268;
              r17 = r1[2];
              r16 = r1[1];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[1] = r16;
              if (r16 === r10) { block = 848; continue; }
              r16 = r1[9];
              r1[11] = r4;
              r16[2] = r17;
              r16 = r16[2];
              r16 = r16.chats;
              r1[4] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[4] = r17;
              r1[3] = r16;
            case 576:
              handler = 1268;
              r17 = r1[4];
              r16 = r1[3];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[3] = r16;
              if (r16 === r10) { block = 839; continue; }
              r16 = r1[9];
              r1[11] = r7;
              r16[3] = r17;
              r16 = r16[3];
              r16 = r16.attachments;
              r1[6] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[6] = r17;
              r1[5] = r16;
            case 639:
              handler = 1268;
              r17 = r1[6];
              r16 = r1[5];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[5] = r16;
              if (r16 === r10) { block = 830; continue; }
              r16 = r1[9];
              r1[11] = r15;
              r16[4] = r17;
              r16 = r16[4];
              r16 = r16.archivePath;
              if (r16) { block = 693; continue; }
              r1[11] = r7;
              block = 639; continue;
            case 693:
              handler = 1268;
              r16 = r1[9];
              r18 = r16[0];
              r17 = r16[4];
              r17 = r17.archivePath;
              r17 = r18[r17];
              r16[5] = r17;
              r16 = r16[5];
              if (r16) { block = 788; continue; }
              r1[11] = r7;
              r16 = r1[5];
              H.close(r16, false);
              r1[11] = r4;
              r16 = r1[3];
              H.close(r16, false);
              r1[11] = r12;
              r16 = r1[1];
              H.close(r16, false);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r17 = {ok: false, error: "attachment-missing"};
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 788:
              handler = 1268;
              r16 = r1[9];
              r18 = r16[4];
              r17 = r16[5];
              r17 = r17.length;
              r18.size = r17;
              r16 = r16[4];
              r16.missingFile = r8;
              r1[11] = r7;
              block = 639; continue;
            case 830:
              handler = 1268;
              r1[11] = r4;
              block = 576; continue;
            case 839:
              handler = 1268;
              r1[11] = r12;
              block = 513; continue;
            case 848:
              handler = 1268;
              r16 = r1[9];
              r18 = r1[10];
              r17 = {ok: true, bundle: null, summary: null, entries: null};
              r19 = r16[1];
              r19 = r19.bundle;
              r17.bundle = r19;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[6];
              r18 = Reflect.apply(r19, r10, [r18]);
              r19 = r18.summarize;
              r18 = r16[1];
              r18 = r18.bundle;
              r18 = Reflect.apply(r19, r10, [r18]);
              r17.summary = r18;
              r16 = r16[0];
              r17.entries = r16;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 949:
              handler = 1268;
              r16 = r1[9];
              r17 = r1[10];
              r18 = r17[4];
              r17 = r16[1];
              r17 = r17.bundle;
              r16 = r16[0];
              r17 = Reflect.apply(r18, r10, [r17, r16]);
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1008:
              handler = 1268;
              r1[11] = r12;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1031:
              handler = 1268;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1040:
              handler = 1268;
              r1[11] = r12;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r17 = {ok: false, error: "file-unreadable"};
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 1073:
              handler = 1268;
              if (r3 === r5) { block = 1259; continue; }
              if (r3 === r4) { block = 1240; continue; }
              r1[10] = r11;
              r16 = H.scope(null);
              r1[9] = r16;
              r18 = r1[0];
              r16[0] = r10;
              r16[1] = r10;
              r16[2] = r10;
              r16[3] = r10;
              r16[4] = r10;
              r16[5] = r10;
              r1[11] = r5;
              r17 = r11[0];
              r16 = r11[1];
              r16 = r16[5];
              r16 = Reflect.apply(r17, r10, [r16]);
              r16 = r16.unzipSync;
              r1[8] = r16;
              r17 = r11[0];
              r16 = r11[1];
              r16 = r16[4];
              r16 = Reflect.apply(r17, r10, [r16]);
              r16 = r16.base64ToBytes;
              r1[7] = r16;
              r16 = r11[3];
              r16 = r16.default;
              r17 = r16.fs;
              r16 = r17.readFile;
              r17 = Reflect.apply(r16, r17, [r18, r9]);
              r1[13] = r4;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1240:
              handler = 1268;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1259:
              handler = 1268;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1268:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[12] = r16;
              r16 = r1[11];
              if (r12 === r16) { block = 1333; continue; }
              if (r5 === r16) { block = 1324; continue; }
              if (r4 === r16) { block = 1315; continue; }
              if (r7 === r16) { block = 1306; continue; }
              r1[13] = r13;
              block = 64; continue;
            case 1306:
              handler = -1;
              r1[13] = r14;
              block = 64; continue;
            case 1315:
              handler = -1;
              r1[13] = r15;
              block = 64; continue;
            case 1324:
              handler = -1;
              r1[13] = r5;
              block = 64; continue;
            case 1333:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 1342:
              handler = -1;
              if (r3 === r5) { block = 1374; continue; }
              if (r3 === r4) { block = 1362; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1362:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1374:
              handler = -1;
              throw r0;
            case 1376:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33173
  function make33173(env) {
    return H.capture(function fn33173(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.id;
      r0 = env;
      r1 = r0[0];
      r0 = r1.channelId;
      r0 = r3 === r0;
      if (r0) {
        r4 = r2.baseUrl;
        r3 = r4.trim;
        r0 = Reflect.apply(r3, r4, []);
      }
      if (r0) {
        r3 = r2.models;
        r2 = r3.includes;
        r1 = r1.model;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F33174 · ?anon_0_
  function make33174(env) {
    return H.capture(function fn33174(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[31];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2867; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r33 = r2;
              r31 = 3;
              r30 = 16;
              r29 = 4;
              r28 = 5;
              r27 = 6;
              r26 = 7;
              r25 = 9;
              r24 = 10;
              r23 = 12;
              r22 = 14;
              r21 = 15;
              r5 = 1;
              r20 = "iterator.next() did not return an object";
              r19 = void 0;
              r18 = 0;
              r17 = "iterator.throw() did not return an object";
              r16 = "throw";
              r15 = env.p;
              r14 = true;
              r13 = 13;
              r12 = 11;
              r11 = Symbol;
              r10 = "iterator is not an object";
              r9 = 8;
              r8 = globalThis;
              r7 = "iterator.return() did not return an object";
              r6 = "return";
              if (r33 === r31) { block = 2833; continue; }
            case 127:
              handler = 2700;
              r2 = r4;
              r1[31] = r4;
              r33 = r1[30];
              switch (r33) {
                case 0: block = 2266; break;
                case 1: block = 2172; break;
                case 2: block = 1136; break;
                case 3: block = 1116; break;
                case 4: block = 1061; break;
                case 5: block = 1041; break;
                case 6: block = 1021; break;
                case 7: block = 1001; break;
                case 8: block = 821; break;
                case 9: block = 706; break;
                case 10: block = 686; break;
                case 11: block = 506; break;
                case 12: block = 391; break;
                case 13: block = 348; break;
                case 14: block = 328; break;
                case 15: block = 156; break;
                default: block = 2425;
              }
              continue;
            case 156:
              handler = 2700;
              r1[28] = r24;
              if (r3 === r5) { block = 319; continue; }
              r1[18] = r0;
              if (r3 === r4) { block = 187; continue; }
              r1[28] = r25;
              r35 = r0;
              block = 2599; continue;
            case 187:
              handler = 2700;
              r1[18] = r0;
              r1[28] = r25;
              r40 = r1[21];
              r39 = r6;
              r36 = H.method(r40, r39);
              if (r36 === r19) { block = 289; continue; }
              r34 = r1[21];
              r33 = r1[18];
              r33 = Reflect.apply(r36, r34, [r33]);
              r40 = r33;
              r39 = r7;
              r34 = H.verify(r40, r39);
              r34 = r33.done;
              if (r34) { block = 254; continue; }
              r1[30] = r21;
              r2 = r5;
              r1[31] = r5;
              handler = -1;
              return r33;
            case 254:
              handler = 2700;
              r34 = r33.value;
              r1[28] = r18;
              r33 = r1[8];
              H.close(r33, false);
              r2 = r31;
              r1[31] = r31;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r34;
              return r33;
            case 289:
              handler = 2700;
              r1[28] = r18;
              r33 = r1[8];
              H.close(r33, false);
              r2 = r31;
              r1[31] = r31;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 319:
              handler = 2700;
              r2 = r31;
              r1[31] = r31;
              throw r0;
            case 328:
              handler = 2700;
              r33 = r1[29];
              r32 = r33;
              r1[28] = r18;
              r34 = r1[8];
              H.close(r34, true);
              throw r33;
            case 348:
              handler = 2700;
              if (r3 === r5) { block = 382; continue; }
              if (!(r3 === r4)) { block = 1996; continue; }
              r1[28] = r18;
              r2 = r31;
              r1[31] = r31;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 382:
              handler = 2700;
              r2 = r31;
              r1[31] = r31;
              throw r0;
            case 391:
              handler = 2700;
              r40 = r1[23];
              r36 = r1[29];
              r32 = r36;
              r1[28] = r26;
              r39 = r16;
              r34 = H.method(r40, r39);
              if (r34 === r19) { block = 466; continue; }
              r33 = r1[23];
              r33 = Reflect.apply(r34, r33, [r36]);
              r40 = r33;
              r39 = r17;
              r34 = H.verify(r40, r39);
              r34 = r33.done;
              if (r34) { block = 457; continue; }
              r1[30] = r12;
              r2 = r5;
              r1[31] = r5;
              handler = -1;
              return r33;
            case 457:
              handler = 2700;
              r1[17] = r33;
              block = 1962; continue;
            case 466:
              handler = 2700;
              r40 = r1[23];
              r39 = r6;
              r34 = H.method(r40, r39);
              if (r34 === r19) { block = 496; continue; }
              r33 = r1[23];
              r40 = Reflect.apply(r34, r33, []);
              r39 = r7;
              r33 = H.verify(r40, r39);
            case 496:
              handler = 2700;
              r40 = "yield* delegate must have a .throw() method";
              r33 = H.invalid(r40);
            case 506:
              handler = 2700;
              r1[28] = r9;
              if (r3 === r5) { block = 677; continue; }
              r1[16] = r0;
              if (r3 === r4) { block = 537; continue; }
              r1[28] = r26;
              r36 = r0;
              block = 1914; continue;
            case 537:
              handler = 2700;
              r1[16] = r0;
              r1[28] = r26;
              r40 = r1[23];
              r39 = r6;
              r37 = H.method(r40, r39);
              if (r37 === r19) { block = 643; continue; }
              r34 = r1[23];
              r33 = r1[16];
              r33 = Reflect.apply(r37, r34, [r33]);
              r40 = r33;
              r39 = r7;
              r34 = H.verify(r40, r39);
              r34 = r33.done;
              if (r34) { block = 604; continue; }
              r1[30] = r12;
              r2 = r5;
              r1[31] = r5;
              handler = -1;
              return r33;
            case 604:
              handler = 2700;
              r34 = r33.value;
              r1[28] = r4;
              r33 = r1[12];
              H.close(r33, false);
              r1[28] = r18;
              r2 = r31;
              r1[31] = r31;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r34;
              return r33;
            case 643:
              handler = 2700;
              r1[28] = r4;
              r33 = r1[12];
              H.close(r33, false);
              r1[28] = r18;
              r2 = r31;
              r1[31] = r31;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 677:
              handler = 2700;
              r2 = r31;
              r1[31] = r31;
              throw r0;
            case 686:
              handler = 2700;
              r33 = r1[29];
              r32 = r33;
              r1[28] = r4;
              r34 = r1[12];
              H.close(r34, true);
              throw r33;
            case 706:
              handler = 2700;
              r40 = r1[26];
              r37 = r1[29];
              r32 = r37;
              r1[28] = r28;
              r39 = r16;
              r34 = H.method(r40, r39);
              if (r34 === r19) { block = 781; continue; }
              r33 = r1[26];
              r33 = Reflect.apply(r34, r33, [r37]);
              r40 = r33;
              r39 = r17;
              r34 = H.verify(r40, r39);
              r34 = r33.done;
              if (r34) { block = 772; continue; }
              r1[30] = r9;
              r2 = r5;
              r1[31] = r5;
              handler = -1;
              return r33;
            case 772:
              handler = 2700;
              r1[15] = r33;
              block = 1707; continue;
            case 781:
              handler = 2700;
              r40 = r1[26];
              r39 = r6;
              r34 = H.method(r40, r39);
              if (r34 === r19) { block = 811; continue; }
              r33 = r1[26];
              r40 = Reflect.apply(r34, r33, []);
              r39 = r7;
              r33 = H.verify(r40, r39);
            case 811:
              handler = 2700;
              r40 = "yield* delegate must have a .throw() method";
              r33 = H.invalid(r40);
            case 821:
              handler = 2700;
              r1[28] = r27;
              if (r3 === r5) { block = 992; continue; }
              r1[14] = r0;
              if (r3 === r4) { block = 852; continue; }
              r1[28] = r28;
              r37 = r0;
              block = 1659; continue;
            case 852:
              handler = 2700;
              r1[14] = r0;
              r1[28] = r28;
              r40 = r1[26];
              r39 = r6;
              r38 = H.method(r40, r39);
              if (r38 === r19) { block = 958; continue; }
              r34 = r1[26];
              r33 = r1[14];
              r33 = Reflect.apply(r38, r34, [r33]);
              r40 = r33;
              r39 = r7;
              r34 = H.verify(r40, r39);
              r34 = r33.done;
              if (r34) { block = 919; continue; }
              r1[30] = r9;
              r2 = r5;
              r1[31] = r5;
              handler = -1;
              return r33;
            case 919:
              handler = 2700;
              r34 = r33.value;
              r1[28] = r4;
              r33 = r1[10];
              H.close(r33, false);
              r1[28] = r18;
              r2 = r31;
              r1[31] = r31;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r34;
              return r33;
            case 958:
              handler = 2700;
              r1[28] = r4;
              r33 = r1[10];
              H.close(r33, false);
              r1[28] = r18;
              r2 = r31;
              r1[31] = r31;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 992:
              handler = 2700;
              r2 = r31;
              r1[31] = r31;
              throw r0;
            case 1001:
              handler = 2700;
              r33 = r1[29];
              r32 = r33;
              r1[28] = r4;
              r34 = r1[10];
              H.close(r34, true);
              throw r33;
            case 1021:
              handler = 2700;
              r33 = r1[29];
              r32 = r33;
              r1[28] = r31;
              r34 = r1[6];
              H.close(r34, true);
              throw r33;
            case 1041:
              handler = 2700;
              r33 = r1[29];
              r32 = r33;
              r1[28] = r5;
              r34 = r1[4];
              H.close(r34, true);
              throw r33;
            case 1061:
              handler = 2700;
              r33 = r1[25];
              r34 = r1[29];
              r32 = r34;
              r1[28] = r18;
              r33[16] = r34;
              r34 = make37113(r33);
              r33[14] = r34;
              r33 = r33[5];
              r1[9] = r33;
              r34 = r33;
              r33 = H.begin(r34);
              r1[9] = r34;
              r1[8] = r33;
              block = 2511; continue;
            case 1116:
              handler = 2700;
              r33 = r1[29];
              r32 = r33;
              r1[28] = r18;
              r34 = r1[2];
              H.close(r34, true);
              throw r33;
            case 1136:
              handler = 2700;
              if (r3 === r5) { block = 2163; continue; }
              if (r3 === r4) { block = 2144; continue; }
              r33 = r1[25];
              r33 = r33[0];
              r33 = r33.identities;
              r1[3] = r33;
              r34 = r33;
              r33 = H.begin(r34);
              r1[3] = r34;
              r1[2] = r33;
            case 1182:
              handler = 2700;
              r34 = r1[3];
              r33 = r1[2];
              step = H.next(r33); if (step) { r34 = step.value; } else { r33 = r34 = void 0; };
              r1[2] = r33;
              if (r33 === r19) { block = 1470; continue; }
              r33 = r1[25];
              r1[28] = r5;
              r33[2] = r34;
              r33 = r33[2];
              r33 = r33.chats;
              r1[5] = r33;
              r34 = r33;
              r33 = H.begin(r34);
              r1[5] = r34;
              r1[4] = r33;
            case 1245:
              handler = 2700;
              r34 = r1[5];
              r33 = r1[4];
              step = H.next(r33); if (step) { r34 = step.value; } else { r33 = r34 = void 0; };
              r1[4] = r33;
              if (r33 === r19) { block = 1461; continue; }
              r33 = r1[25];
              r1[28] = r31;
              r33[3] = r34;
              r33 = r33[3];
              r33 = r33.attachments;
              r1[7] = r33;
              r34 = r33;
              r33 = H.begin(r34);
              r1[7] = r34;
              r1[6] = r33;
            case 1308:
              handler = 2700;
              r34 = r1[7];
              r33 = r1[6];
              step = H.next(r33); if (step) { r34 = step.value; } else { r33 = r34 = void 0; };
              r1[6] = r33;
              if (r33 === r19) { block = 1452; continue; }
              r33 = r1[25];
              r1[28] = r29;
              r33[4] = r34;
              r33 = r33[4];
              r33 = r33.archivePath;
              if (!r33) { block = 1443; continue; }
              r33 = r1[25];
              r34 = r33[1];
              r33 = r33[4];
              r33 = r33.archivePath;
              r33 = r34[r33];
              if (r33) { block = 1443; continue; }
              r1[28] = r31;
              r33 = r1[6];
              H.close(r33, false);
              r1[28] = r5;
              r33 = r1[4];
              H.close(r33, false);
              r1[28] = r18;
              r33 = r1[2];
              H.close(r33, false);
              r2 = r31;
              r1[31] = r31;
              handler = -1;
              r34 = {status: "invalid", error: "attachment-missing"};
              r33 = {value: null, done: true};
              r33.value = r34;
              return r33;
            case 1443:
              handler = 2700;
              r1[28] = r31;
              block = 1308; continue;
            case 1452:
              handler = 2700;
              r1[28] = r5;
              block = 1245; continue;
            case 1461:
              handler = 2700;
              r1[28] = r18;
              block = 1182; continue;
            case 1470:
              handler = 2700;
              r34 = r1[25];
              r33 = [];
              r34[5] = r33;
              r33 = [];
              r34[6] = r33;
              r33 = H.globalValue("Set");
              r38 = void 0;
              r41 = r38;
              r33 = Reflect.construct(r33, []);
              r33 = H.isObject(r33) ? r33 : r38;
              r34[7] = r33;
              r33 = [];
              r34[8] = r33;
              r33 = r1[25];
              r1[28] = r4;
              r34 = make37111(r33);
              r33[9] = r34;
              r33 = r33[0];
              r33 = r33.identities;
              r1[11] = r33;
              r34 = r33;
              r33 = H.begin(r34);
              r1[11] = r34;
              r1[10] = r33;
            case 1568:
              handler = 2700;
              r34 = r1[11];
              r33 = r1[10];
              step = H.next(r33); if (step) { r34 = step.value; } else { r33 = r34 = void 0; };
              r1[10] = r33;
              if (r33 === r19) { block = 1788; continue; }
              r33 = r1[25];
              r1[28] = r28;
              r33[11] = r34;
              r34 = r33[9];
              r33 = r33[11];
              r34 = Reflect.apply(r34, r19, [r33]);
              r33 = r11.iterator;
              r33 = r34[r33];
              r33 = Reflect.apply(r33, r34, []);
              r1[26] = r33;
              r40 = r33;
              r39 = r10;
              r34 = H.verify(r40, r39);
              r33 = r33.next;
              r1[27] = r33;
              r1[14] = r19;
              r37 = void 0;
            case 1659:
              handler = 2700;
              r34 = r1[27];
              r33 = r1[26];
              r33 = Reflect.apply(r34, r33, [r37]);
              r40 = r33;
              r39 = r20;
              r34 = H.verify(r40, r39);
              r1[15] = r33;
              r34 = r33.done;
              if (r34) { block = 1707; continue; }
              r1[30] = r9;
              r2 = r5;
              r1[31] = r5;
              handler = -1;
              return r33;
            case 1707:
              handler = 2700;
              r33 = r1[25];
              r34 = r1[15];
              r34 = r34.value;
              r33[10] = r34;
              r33 = r33[10];
              if (r33) { block = 1740; continue; }
              r1[28] = r4;
              block = 1568; continue;
            case 1740:
              handler = 2700;
              r33 = r1[25];
              r33 = r33[10];
              r34 = r33.v;
              r1[28] = r4;
              r33 = r1[10];
              H.close(r33, false);
              r1[28] = r18;
              r2 = r31;
              r1[31] = r31;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r34;
              return r33;
            case 1788:
              handler = 2700;
              r33 = r1[25];
              r34 = make37112(r33);
              r33[12] = r34;
              r33 = r33[5];
              r1[13] = r33;
              r34 = r33;
              r33 = H.begin(r34);
              r1[13] = r34;
              r1[12] = r33;
            case 1823:
              handler = 2700;
              r34 = r1[13];
              r33 = r1[12];
              step = H.next(r33); if (step) { r34 = step.value; } else { r33 = r34 = void 0; };
              r1[12] = r33;
              if (r33 === r19) { block = 1980; continue; }
              r33 = r1[25];
              r1[28] = r26;
              r33[13] = r34;
              r34 = r33[12];
              r33 = r33[13];
              r34 = Reflect.apply(r34, r19, [r33]);
              r33 = r11.iterator;
              r33 = r34[r33];
              r33 = Reflect.apply(r33, r34, []);
              r1[23] = r33;
              r40 = r33;
              r39 = r10;
              r34 = H.verify(r40, r39);
              r33 = r33.next;
              r1[22] = r33;
              r1[16] = r19;
              r36 = void 0;
            case 1914:
              handler = 2700;
              r34 = r1[22];
              r33 = r1[23];
              r33 = Reflect.apply(r34, r33, [r36]);
              r40 = r33;
              r39 = r20;
              r34 = H.verify(r40, r39);
              r1[17] = r33;
              r34 = r33.done;
              if (r34) { block = 1962; continue; }
              r1[30] = r12;
              r2 = r5;
              r1[31] = r5;
              handler = -1;
              return r33;
            case 1962:
              handler = 2700;
              r33 = r1[17];
              r33 = r33.value;
              r1[28] = r4;
              block = 1823; continue;
            case 1980:
              handler = 2700;
              r33 = r1[25];
              r33 = r33[8];
              r33 = r33.length;
              if (r33) { block = 2076; continue; }
            case 1996:
              handler = 2700;
              r33 = r1[25];
              r36 = r1[24];
              r34 = {status: "imported"};
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[6];
              r36 = Reflect.apply(r37, r19, [r36]);
              r36 = r36.summarize;
              r33 = r33[0];
              r39 = Reflect.apply(r36, r19, [r33]);
              r40 = r34;
              r33 = H.spread(r40, r39);
              r1[28] = r18;
              r2 = r31;
              r1[31] = r31;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r34;
              return r33;
            case 2076:
              handler = 2700;
              r33 = r1[25];
              r34 = r1[24];
              r36 = r34[0];
              r34 = r34[1];
              r34 = r34[12];
              r34 = Reflect.apply(r36, r19, [r34]);
              r34 = r34.setLibraryArchived;
              r33 = r33[8];
              r34 = Reflect.apply(r34, r19, [r33, r14]);
              r1[30] = r13;
              r2 = r5;
              r1[31] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 2144:
              handler = 2700;
              r2 = r31;
              r1[31] = r31;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 2163:
              handler = 2700;
              r2 = r31;
              r1[31] = r31;
              throw r0;
            case 2172:
              handler = 2700;
              if (r3 === r5) { block = 2257; continue; }
              if (r3 === r4) { block = 2238; continue; }
              r33 = r1[24];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[7];
              r33 = Reflect.apply(r34, r19, [r33]);
              r33 = r33.ensureLocalAgentConfigLoaded;
              r34 = Reflect.apply(r33, r19, []);
              r1[30] = r4;
              r2 = r5;
              r1[31] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 2238:
              handler = 2700;
              r2 = r31;
              r1[31] = r31;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 2257:
              handler = 2700;
              r2 = r31;
              r1[31] = r31;
              throw r0;
            case 2266:
              handler = 2700;
              if (r3 === r5) { block = 2416; continue; }
              if (r3 === r4) { block = 2397; continue; }
              r1[24] = r15;
              r33 = H.scope(r15);
              r1[25] = r33;
              r33[1] = r19;
              r34 = r1[0];
              r33[0] = r34;
              r34 = r1[1];
              if (!(r34 === r19)) { block = 2314; continue; }
              r34 = {};
            case 2314:
              handler = 2700;
              r33[1] = r34;
              r33[2] = r19;
              r33[3] = r19;
              r33[4] = r19;
              r33[5] = r19;
              r33[6] = r19;
              r33[7] = r19;
              r33[8] = r19;
              r33[9] = r19;
              r33[10] = r19;
              r33[11] = r19;
              r33[12] = r19;
              r33[13] = r19;
              r33[14] = r19;
              r33[15] = r19;
              r1[30] = r5;
              r2 = r5;
              r1[31] = r5;
              handler = -1;
              r33 = {value: void 0, done: false};
              return r33;
            case 2397:
              handler = 2700;
              r2 = r31;
              r1[31] = r31;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 2416:
              handler = 2700;
              r2 = r31;
              r1[31] = r31;
              throw r0;
            case 2425:
              handler = 2700;
              r40 = r1[21];
              r36 = r1[29];
              r32 = r36;
              r1[28] = r25;
              r39 = r16;
              r34 = H.method(r40, r39);
              if (r34 === r19) { block = 2660; continue; }
              r33 = r1[21];
              r33 = Reflect.apply(r34, r33, [r36]);
              r40 = r33;
              r39 = r17;
              r34 = H.verify(r40, r39);
              r34 = r33.done;
              if (r34) { block = 2494; continue; }
              r1[30] = r21;
              r2 = r5;
              r1[31] = r5;
              handler = -1;
              return r33;
            case 2494:
              handler = 2700;
              r1[19] = r33;
            case 2498:
              handler = 2700;
              r33 = r1[19];
              r33 = r33.value;
              r1[28] = r18;
            case 2511:
              handler = 2700;
              r34 = r1[9];
              r33 = r1[8];
              step = H.next(r33); if (step) { r34 = step.value; } else { r33 = r34 = void 0; };
              r1[8] = r33;
              if (r33 === r19) { block = 2650; continue; }
              r33 = r1[25];
              r1[28] = r25;
              r33[15] = r34;
              r34 = r33[14];
              r33 = r33[15];
              r34 = Reflect.apply(r34, r19, [r33]);
              r33 = r11.iterator;
              r33 = r34[r33];
              r33 = Reflect.apply(r33, r34, []);
              r1[21] = r33;
              r40 = r33;
              r39 = r10;
              r34 = H.verify(r40, r39);
              r33 = r33.next;
              r1[20] = r33;
              r1[18] = r19;
              r35 = void 0;
            case 2599:
              handler = 2700;
              r34 = r1[20];
              r33 = r1[21];
              r33 = Reflect.apply(r34, r33, [r35]);
              r40 = r33;
              r39 = r20;
              r34 = H.verify(r40, r39);
              r1[19] = r33;
              r34 = r33.done;
              if (r34) { block = 2498; continue; }
              r1[30] = r21;
              r2 = r5;
              r1[31] = r5;
              handler = -1;
              return r33;
            case 2650:
              handler = 2700;
              r33 = r1[25];
              r33 = r33[16];
              throw r33;
            case 2660:
              handler = 2700;
              r40 = r1[21];
              r39 = r6;
              r34 = H.method(r40, r39);
              if (r34 === r19) { block = 2690; continue; }
              r33 = r1[21];
              r40 = Reflect.apply(r34, r33, []);
              r39 = r7;
              r33 = H.verify(r40, r39);
            case 2690:
              handler = 2700;
              r40 = "yield* delegate must have a .throw() method";
              r33 = H.invalid(r40);
            case 2700:
              handler = -1;
              r33 = caught;
              r32 = r33;
              r1[29] = r33;
              r33 = r1[28];
              switch (r33) {
                case 0: block = 2812; break;
                case 1: block = 2803; break;
                case 2: block = 2794; break;
                case 3: block = 2785; break;
                case 4: block = 2776; break;
                case 5: block = 2767; break;
                case 6: block = 2758; break;
                case 7: block = 2749; break;
                case 8: block = 2740; break;
                case 9: block = 2731; break;
                default: block = 2824;
              }
              continue;
            case 2731:
              handler = -1;
              r1[30] = r22;
              block = 127; continue;
            case 2740:
              handler = -1;
              r1[30] = r23;
              block = 127; continue;
            case 2749:
              handler = -1;
              r1[30] = r24;
              block = 127; continue;
            case 2758:
              handler = -1;
              r1[30] = r25;
              block = 127; continue;
            case 2767:
              handler = -1;
              r1[30] = r26;
              block = 127; continue;
            case 2776:
              handler = -1;
              r1[30] = r27;
              block = 127; continue;
            case 2785:
              handler = -1;
              r1[30] = r28;
              block = 127; continue;
            case 2794:
              handler = -1;
              r1[30] = r29;
              block = 127; continue;
            case 2803:
              handler = -1;
              r1[30] = r31;
              block = 127; continue;
            case 2812:
              handler = -1;
              r2 = r31;
              r1[31] = r31;
              r33 = r32;
              throw r33;
            case 2824:
              handler = -1;
              r1[30] = r30;
              block = 127; continue;
            case 2833:
              handler = -1;
              if (r3 === r5) { block = 2865; continue; }
              if (r3 === r4) { block = 2853; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2853:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2865:
              handler = -1;
              throw r0;
            case 2867:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[31] = r0;
              r40 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r40);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33175 · ?anon_0_
  function make33175(env) {
    return H.capture(function fn33175(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 515; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 478; continue; }
              handler = 467;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 357; continue; }
              r5 = 1;
              if (r5 === r7) { block = 137; continue; }
              if (r3 === r5) { block = 128; continue; }
              if (r3 === r4) { block = 109; continue; }
              if (r0) { block = 224; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {status: "cancelled"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 109:
              handler = 467;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 128:
              handler = 467;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 137:
              handler = 467;
              if (r3 === r5) { block = 348; continue; }
              if (r3 === r4) { block = 329; continue; }
              r7 = r1[2];
              r7[1] = r0;
              r7 = r7[1];
              r8 = r7.ok;
              r7 = r1[2];
              if (r8) { block = 217; continue; }
              r9 = {status: "invalid", error: null};
              r8 = r7[1];
              r8 = r8.error;
              r9.error = r8;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 217:
              handler = 467;
              r8 = r7[0];
              if (r8) { block = 282; continue; }
            case 224:
              handler = 467;
              r8 = r1[2];
              r9 = r1[3];
              r11 = r9[10];
              r9 = r8[1];
              r10 = r9.bundle;
              r8 = r8[1];
              r9 = r8.entries;
              r8 = void 0;
              r9 = Reflect.apply(r11, r8, [r10, r9]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 282:
              handler = 467;
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7.summary;
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 329:
              handler = 467;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 348:
              handler = 467;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 357:
              handler = 467;
              r5 = 1;
              if (r3 === r5) { block = 458; continue; }
              if (r3 === r4) { block = 439; continue; }
              r7 = env.p;
              r1[3] = r7;
              r10 = H.scope(null);
              r1[2] = r10;
              r9 = r1[0];
              r8 = r1[1];
              r10[0] = r8;
              r8 = void 0;
              r10[1] = r8;
              r7 = r7[6];
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 439:
              handler = 467;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 458:
              handler = 467;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 467:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 478:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 513; continue; }
              if (r3 === r4) { block = 501; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 501:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 513:
              handler = -1;
              throw r0;
            case 515:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F37111 · _loop
  function make37111(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[15] = 0;
      scope[16] = 0;
      scope[14] = 0;
      return H.generator(make38468(scope));
    }, env);
  }

  // F37112 · _loop2
  function make37112(env) {
    return H.capture(function _loop2(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make38469(scope));
    }, env);
  }

  // F37113 · _loop3
  function make37113(env) {
    return H.capture(function _loop3(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make38470(scope));
    }, env);
  }

  // F38468 · _loop
  function make38468(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[16];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2356; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r26 = r2;
              r7 = 3;
              r5 = 1;
              r25 = 4;
              r24 = 0;
              r23 = void 0;
              r22 = 7;
              r21 = 5;
              r20 = 6;
              r19 = null;
              r18 = "";
              r17 = "interrupted";
              r16 = "streaming";
              r15 = "failed";
              r14 = globalThis;
              r13 = 36;
              r12 = 8;
              r11 = "-";
              r10 = "local-agent-chat-";
              r9 = env.p;
              r8 = r9.p;
              if (r26 === r7) { block = 2322; continue; }
            case 101:
              handler = 2261;
              r2 = r4;
              r1[16] = r4;
              r26 = r1[15];
              if (r24 === r26) { block = 466; continue; }
              if (r5 === r26) { block = 446; continue; }
              if (r4 === r26) { block = 426; continue; }
              if (r7 === r26) { block = 359; continue; }
              if (r25 === r26) { block = 339; continue; }
              if (r21 === r26) { block = 275; continue; }
              if (r20 === r26) { block = 208; continue; }
              if (r3 === r5) { block = 199; continue; }
              if (!(r3 === r4)) { block = 1971; continue; }
              r1[14] = r24;
              r26 = r1[3];
              H.close(r26, false);
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 199:
              handler = 2261;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 208:
              handler = 2261;
              if (r3 === r5) { block = 266; continue; }
              if (r3 === r4) { block = 225; continue; }
              r1[14] = r5;
              block = 1432; continue;
            case 225:
              handler = 2261;
              r1[14] = r5;
              r26 = r1[7];
              H.close(r26, false);
              r1[14] = r24;
              r26 = r1[3];
              H.close(r26, false);
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 266:
              handler = 2261;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 275:
              handler = 2261;
              if (r3 === r5) { block = 330; continue; }
              r27 = r0;
              if (!(r3 === r4)) { block = 1596; continue; }
              r1[14] = r5;
              r26 = r1[7];
              H.close(r26, false);
              r1[14] = r24;
              r26 = r1[3];
              H.close(r26, false);
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 330:
              handler = 2261;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 339:
              handler = 2261;
              r26 = r1[13];
              r6 = r26;
              r1[14] = r5;
              r28 = r1[7];
              H.close(r28, true);
              throw r26;
            case 359:
              handler = 2261;
              if (r3 === r5) { block = 417; continue; }
              if (r3 === r4) { block = 376; continue; }
              r1[14] = r5;
              block = 1048; continue;
            case 376:
              handler = 2261;
              r1[14] = r5;
              r26 = r1[5];
              H.close(r26, false);
              r1[14] = r24;
              r26 = r1[3];
              H.close(r26, false);
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 417:
              handler = 2261;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 426:
              handler = 2261;
              r26 = r1[13];
              r6 = r26;
              r1[14] = r5;
              r28 = r1[5];
              H.close(r28, true);
              throw r26;
            case 446:
              handler = 2261;
              r26 = r1[13];
              r6 = r26;
              r1[14] = r24;
              r28 = r1[3];
              H.close(r28, true);
              throw r26;
            case 466:
              handler = 2261;
              if (r3 === r5) { block = 2252; continue; }
              if (r3 === r4) { block = 2233; continue; }
              r1[12] = r9;
              r28 = H.scope(r8);
              r1[11] = r28;
              r26 = r1[0];
              r28[0] = r26;
              r28[1] = r23;
              r28[2] = r23;
              r28[3] = r23;
              r28[4] = r23;
              r28[5] = r23;
              r28[6] = r23;
              r28[7] = r23;
              r28[8] = r23;
              r28[9] = r23;
              r28[10] = r23;
              r28[11] = r23;
              r29 = r9[0];
              r30 = r29.version;
              r31 = null;
              if (!(r30 === r5)) { block = 663; continue; }
              r32 = r8[0];
              r30 = r8[1];
              r30 = r30[7];
              r30 = Reflect.apply(r32, r23, [r30]);
              r30 = r30.localAgentConfig;
              r30 = Reflect.apply(r30, r23, []);
              r33 = r30.identities;
              r32 = r33.find;
              r30 = make38984(r28);
              r30 = Reflect.apply(r32, r33, [r30]);
              r1[1] = r30;
              if (!(r30 == r19)) { block = 659; continue; }
              r32 = r8[0];
              r30 = r8[1];
              r30 = r30[7];
              r30 = Reflect.apply(r32, r23, [r30]);
              r30 = r30.localAgentConfig;
              r30 = Reflect.apply(r30, r23, []);
              r30 = r30.identities;
              r30 = r30[0];
              r1[1] = r30;
            case 659:
              handler = 2261;
              r31 = r1[1];
            case 663:
              handler = 2261;
              r29 = r29.version;
              if (!(r29 === r5)) { block = 714; continue; }
              if (r31) { block = 714; continue; }
              r30 = {v: null};
              r29 = {status: "invalid", error: "no-identity"};
              r30.v = r29;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r30;
              return r29;
            case 714:
              handler = 2261;
              r1[2] = r31;
              if (!(r31 == r19)) { block = 735; continue; }
              r29 = r8[8];
              r29 = Reflect.apply(r29, r23, [r26]);
              r1[2] = r29;
            case 735:
              handler = 2261;
              r33 = r1[2];
              r28[1] = r33;
              r32 = [];
              r28[2] = r32;
              r30 = r9[5];
              r29 = r30.push;
              r28 = {identity: null, chats: null, isNew: null};
              r28.identity = r33;
              r28.chats = r32;
              r31 = !r31;
              r28.isNew = r31;
              r28 = Reflect.apply(r29, r30, [r28]);
              r26 = r26.chats;
              r1[4] = r26;
              r28 = r26;
              r26 = H.begin(r28);
              r1[4] = r28;
              r1[3] = r26;
            case 814:
              handler = 2261;
              r28 = r1[4];
              r26 = r1[3];
              step = H.next(r26); if (step) { r29 = step.value; } else { r26 = r29 = void 0; };
              r1[3] = r26;
              if (r26 === r23) { block = 2214; continue; }
              r26 = r1[11];
              r28 = r1[12];
              r1[14] = r5;
              r26[3] = r29;
              r30 = H.globalValue("Date");
              r29 = r30.now;
              r31 = Reflect.apply(r29, r30, []);
              r30 = H.globalValue("Math");
              r29 = r30.random;
              r30 = Reflect.apply(r29, r30, []);
              r29 = r30.toString;
              r30 = Reflect.apply(r29, r30, [r13]);
              r29 = r30.slice;
              r30 = Reflect.apply(r29, r30, [r4, r12]);
              r29 = H.globalValue("HermesInternal");
              r29 = r29.concat;
              r29 = Reflect.apply(r29, r10, [r31, r11, r30]);
              r26[4] = r29;
              r30 = r28[6];
              r29 = r30.push;
              r28 = {identityId: null, chatId: null};
              r31 = r26[1];
              r31 = r31.id;
              r28.identityId = r31;
              r31 = r26[4];
              r28.chatId = r31;
              r28 = Reflect.apply(r29, r30, [r28]);
              r30 = H.globalValue("Map");
              r28 = r26[3];
              r31 = r28.messages;
              r29 = r31.map;
              r28 = r26.p;
              r28 = make38985(r28);
              r36 = Reflect.apply(r29, r31, [r28]);
              r29 = void 0;
              r37 = r29;
              r28 = Reflect.construct(r30, [r36]);
              r28 = H.isObject(r28) ? r28 : r29;
              r26[5] = r28;
              r26 = r26[3];
              r26 = r26.messages;
              r1[6] = r26;
              r28 = r26;
              r26 = H.begin(r28);
              r1[6] = r28;
              r1[5] = r26;
            case 1048:
              handler = 2261;
              r28 = r1[6];
              r26 = r1[5];
              step = H.next(r26); if (step) { r28 = step.value; } else { r26 = r28 = void 0; };
              r1[5] = r26;
              if (r26 === r23) { block = 1400; continue; }
              r29 = r1[11];
              r26 = r1[12];
              r1[14] = r4;
              r29[6] = r28;
              r26 = r26.p;
              r28 = r26[0];
              r26 = r26[1];
              r26 = r26[9];
              r26 = Reflect.apply(r28, r23, [r26]);
              r28 = r26.insertMessage;
              r26 = {};
              r35 = r29[6];
              r36 = r26;
              r30 = H.spread(r36, r35);
              r32 = r29[5];
              r31 = r32.get;
              r30 = r29[6];
              r30 = r30.id;
              r30 = Reflect.apply(r31, r32, [r30]);
              H.own(r26, "id", r30);
              r30 = r29[4];
              H.own(r26, "chatId", r30);
              r29 = r29[6];
              r29 = r29.parentId;
              r30 = null;
              if (!r29) { block = 1225; continue; }
              r29 = r1[11];
              r32 = r29[5];
              r31 = r32.get;
              r29 = r29[6];
              r29 = r29.parentId;
              r29 = Reflect.apply(r31, r32, [r29]);
              r1[9] = r29;
              if (!(r29 == r19)) { block = 1221; continue; }
              r1[9] = r19;
            case 1221:
              handler = 2261;
              r30 = r1[9];
            case 1225:
              handler = 2261;
              r29 = r1[11];
              H.own(r26, "parentId", r30);
              r29 = r29[6];
              r29 = r29.status;
              r30 = r15;
              if (r29 === r16) { block = 1264; continue; }
              r29 = r1[11];
              r29 = r29[6];
              r30 = r29.status;
            case 1264:
              handler = 2261;
              r29 = r1[11];
              H.own(r26, "status", r30);
              r29 = r29[6];
              r29 = r29.status;
              r30 = r17;
              if (r29 === r16) { block = 1304; continue; }
              r29 = r1[11];
              r29 = r29[6];
              r30 = r29.errorCode;
            case 1304:
              handler = 2261;
              r29 = r1[11];
              H.own(r26, "errorCode", r30);
              r29 = r29[6];
              r29 = r29.steps;
              if (r29) { block = 1331; continue; }
              r29 = {};
              block = 1358; continue;
            case 1331:
              handler = 2261;
              r31 = r1[11];
              r30 = {steps: null};
              r31 = r31[6];
              r31 = r31.steps;
              r30.steps = r31;
              r29 = r30;
            case 1358:
              handler = 2261;
              r36 = r26;
              r35 = r29;
              r29 = H.spread(r36, r35);
              r28 = Reflect.apply(r28, r23, [r26]);
              r1[15] = r7;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r28;
              return r26;
            case 1400:
              handler = 2261;
              r26 = r1[11];
              r26 = r26[3];
              r26 = r26.attachments;
              r1[8] = r26;
              r28 = r26;
              r26 = H.begin(r28);
              r1[8] = r28;
              r1[7] = r26;
            case 1432:
              handler = 2261;
              r28 = r1[8];
              r26 = r1[7];
              step = H.next(r26); if (step) { r29 = step.value; } else { r26 = r29 = void 0; };
              r1[7] = r26;
              if (r26 === r23) { block = 1951; continue; }
              r26 = r1[11];
              r28 = r1[12];
              r1[14] = r7;
              r26[7] = r29;
              r28 = r28.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[8];
              r28 = Reflect.apply(r29, r23, [r28]);
              r28 = r28.newLocalAgentAttachmentId;
              r28 = Reflect.apply(r28, r23, []);
              r26[8] = r28;
              r30 = r26[5];
              r29 = r30.get;
              r28 = r26[7];
              r28 = r28.messageId;
              r28 = Reflect.apply(r29, r30, [r28]);
              r26[9] = r28;
              r26 = r26[7];
              r28 = r26.archivePath;
              r26 = void 0;
              if (!r28) { block = 1575; continue; }
              r28 = r1[11];
              r29 = r1[12];
              r29 = r29[1];
              r28 = r28[7];
              r28 = r28.archivePath;
              r26 = r29[r28];
            case 1575:
              handler = 2261;
              r28 = r1[11];
              r28[10] = r26;
              r26 = r28[10];
              r27 = r18;
              if (r26) { block = 1796; continue; }
            case 1596:
              handler = 2261;
              r29 = r1[11];
              r26 = r1[12];
              r29[11] = r27;
              r26 = r26.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[10];
              r26 = Reflect.apply(r27, r23, [r26]);
              r27 = r26.insertAttachment;
              r26 = {id: null, messageId: null, kind: null, name: null, size: null, path: null, remoteUrl: null};
              r30 = r29[8];
              r26.id = r30;
              r30 = r29[9];
              r26.messageId = r30;
              r30 = r29[7];
              r30 = r30.kind;
              r26.kind = r30;
              r30 = r29[7];
              r30 = r30.name;
              r26.name = r30;
              r30 = r29[10];
              r31 = r30 == r19;
              r29 = void 0;
              if (r31) { block = 1705; continue; }
              r29 = r30.length;
            case 1705:
              handler = 2261;
              r1[10] = r29;
              if (!(r29 == r19)) { block = 1730; continue; }
              r29 = r1[11];
              r29 = r29[7];
              r29 = r29.size;
              r1[10] = r29;
            case 1730:
              handler = 2261;
              r29 = r1[11];
              r30 = r1[10];
              r26.size = r30;
              r30 = r29[11];
              r26.path = r30;
              r29 = r29[7];
              r29 = r29.remoteUrl;
              r26.remoteUrl = r29;
              r27 = Reflect.apply(r27, r23, [r26]);
              r1[15] = r20;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1796:
              handler = 2261;
              r26 = r1[12];
              r29 = r26.p;
              r27 = r29[0];
              r26 = r29[1];
              r26 = r26[10];
              r26 = Reflect.apply(r27, r23, [r26]);
              r27 = r26.saveAttachmentFile;
              r26 = {chatId: null, messageId: null, id: null, base64: null, extension: null};
              r30 = r28[4];
              r26.chatId = r30;
              r30 = r28[9];
              r26.messageId = r30;
              r30 = r28[8];
              r26.id = r30;
              r31 = r29[0];
              r30 = r29[1];
              r30 = r30[11];
              r30 = Reflect.apply(r31, r23, [r30]);
              r31 = r30.bytesToBase64;
              r30 = r28[10];
              r30 = Reflect.apply(r31, r23, [r30]);
              r26.base64 = r30;
              r29 = r29[9];
              r28 = r28[7];
              r28 = r28.name;
              r28 = Reflect.apply(r29, r23, [r28]);
              r26.extension = r28;
              r27 = Reflect.apply(r27, r23, [r26]);
              r1[15] = r21;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1951:
              handler = 2261;
              r26 = r1[11];
              r26 = r26[3];
              r26 = r26.activeLeafId;
              if (r26) { block = 2118; continue; }
            case 1971:
              handler = 2261;
              r26 = r1[11];
              r29 = r26[2];
              r28 = r29.push;
              r27 = {id: null, title: null, at: null, pinned: null};
              r30 = r26[4];
              r27.id = r30;
              r30 = r26[3];
              r30 = r30.title;
              r27.title = r30;
              r30 = r26[3];
              r30 = r30.at;
              r27.at = r30;
              r30 = r26[3];
              r30 = r30.pinned;
              r27.pinned = r30;
              r27 = Reflect.apply(r28, r29, [r27]);
              r26 = r26[3];
              r26 = r26.archived;
              if (!r26) { block = 2109; continue; }
              r29 = r1[11];
              r26 = r1[12];
              r28 = r26[8];
              r27 = r28.push;
              r26 = {identityId: null, chatId: null};
              r30 = r29[1];
              r30 = r30.id;
              r26.identityId = r30;
              r29 = r29[4];
              r26.chatId = r29;
              r26 = Reflect.apply(r27, r28, [r26]);
            case 2109:
              handler = 2261;
              r1[14] = r24;
              block = 814; continue;
            case 2118:
              handler = 2261;
              r26 = r1[11];
              r27 = r1[12];
              r27 = r27.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[9];
              r27 = Reflect.apply(r28, r23, [r27]);
              r28 = r27.setActiveLeaf;
              r27 = r26[4];
              r30 = r26[5];
              r29 = r30.get;
              r26 = r26[3];
              r26 = r26.activeLeafId;
              r26 = Reflect.apply(r29, r30, [r26]);
              r27 = Reflect.apply(r28, r23, [r27, r26]);
              r1[15] = r22;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 2214:
              handler = 2261;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 2233:
              handler = 2261;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 2252:
              handler = 2261;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 2261:
              handler = -1;
              r26 = caught;
              r6 = r26;
              r1[13] = r26;
              r26 = r1[14];
              if (r24 === r26) { block = 2313; continue; }
              if (r5 === r26) { block = 2304; continue; }
              if (r4 === r26) { block = 2295; continue; }
              r1[15] = r25;
              block = 101; continue;
            case 2295:
              handler = -1;
              r1[15] = r4;
              block = 101; continue;
            case 2304:
              handler = -1;
              r1[15] = r5;
              block = 101; continue;
            case 2313:
              handler = -1;
              r2 = r7;
              r1[16] = r7;
              throw r6;
            case 2322:
              handler = -1;
              if (r3 === r5) { block = 2354; continue; }
              if (r3 === r4) { block = 2342; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2342:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2354:
              handler = -1;
              throw r0;
            case 2356:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[16] = r0;
              r36 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r36);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38469 · _loop2
  function make38469(env) {
    return H.capture(function _loop2(arg1) {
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
              if (r0 === r4) { block = 488; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 451; continue; }
              handler = 440;
              r2 = r4;
              r1[7] = r4;
              r5 = r1[6];
              r11 = 0;
              if (r11 === r5) { block = 151; continue; }
              r5 = 1;
              if (r3 === r5) { block = 142; continue; }
              if (r3 === r4) { block = 123; continue; }
              r5 = r1[4];
              r7 = r1[5];
              r8 = r7[7];
              r7 = r8.add;
              r5 = r5[0];
              r5 = r5.identity;
              r5 = r5.id;
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 123:
              handler = 440;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 142:
              handler = 440;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 151:
              handler = 440;
              r5 = 1;
              if (r3 === r5) { block = 431; continue; }
              if (r3 === r4) { block = 412; continue; }
              r7 = env.p;
              r1[5] = r7;
              r12 = H.scope(null);
              r1[4] = r12;
              r10 = r1[0];
              r12[0] = r10;
              r7 = r7.p;
              r8 = r7[0];
              r7 = r7[1];
              r13 = r7[7];
              r9 = void 0;
              r13 = Reflect.apply(r8, r9, [r13]);
              r13 = r13.localAgentConfig;
              r13 = Reflect.apply(r13, r9, []);
              r14 = r13.identities;
              r13 = r14.find;
              r12 = make38986(r12);
              r13 = Reflect.apply(r13, r14, [r12]);
              r7 = r7[7];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.saveAgentIdentity;
              r1[1] = r13;
              r12 = null;
              if (!(r13 == r12)) { block = 282; continue; }
              r7 = r10.identity;
              r1[1] = r7;
            case 282:
              handler = 440;
              r7 = {};
              r16 = r1[1];
              r17 = r7;
              r14 = H.spread(r17, r16);
              r1[2] = r11;
              r16 = r10.chats;
              r10 = [];
              r15 = r1[2];
              r17 = r10;
              r11 = H.append(r17, r16, r15);
              r1[2] = r11;
              r14 = r13 == r12;
              r11 = void 0;
              if (r14) { block = 339; continue; }
              r11 = r13.chats;
            case 339:
              handler = 440;
              r1[3] = r11;
              if (!(r11 == r12)) { block = 355; continue; }
              r11 = [];
              r1[3] = r11;
            case 355:
              handler = 440;
              r16 = r1[3];
              r15 = r1[2];
              r17 = r10;
              r11 = H.append(r17, r16, r15);
              r1[2] = r11;
              H.own(r7, "chats", r10);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 412:
              handler = 440;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 431:
              handler = 440;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 440:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 451:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 486; continue; }
              if (r3 === r4) { block = 474; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 474:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 486:
              handler = -1;
              throw r0;
            case 488:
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

  // F38470 · _loop3
  function make38470(env) {
    return H.capture(function _loop3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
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
              if (r0 === r4) { block = 911; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r11 = void 0;
              r5 = 1;
              r10 = 4;
              r9 = env.p;
              r8 = 5;
              if (r13 === r7) { block = 877; continue; }
            case 55:
              handler = 842;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 387; continue; }
              if (r5 === r13) { block = 348; continue; }
              if (r4 === r13) { block = 328; continue; }
              if (r7 === r13) { block = 272; continue; }
              if (r10 === r13) { block = 148; continue; }
              if (r3 === r5) { block = 139; continue; }
              if (!(r3 === r4)) { block = 280; continue; }
              r1[6] = r12;
              r13 = r1[1];
              H.close(r13, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 139:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 148:
              handler = 842;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 233; continue; }
              r13 = r1[3];
              r14 = r1[4];
              r14 = r14.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[10];
              r14 = Reflect.apply(r15, r11, [r14]);
              r14 = r14.removeAttachmentDirectory;
              r13 = r13[1];
              r13 = r13.chatId;
              r14 = Reflect.apply(r14, r11, [r13]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 233:
              handler = 842;
              r1[6] = r12;
              r13 = r1[1];
              H.close(r13, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 263:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 272:
              handler = 842;
              if (r3 === r5) { block = 319; continue; }
              if (r3 === r4) { block = 289; continue; }
            case 280:
              handler = 842;
              r1[6] = r12;
              block = 504; continue;
            case 289:
              handler = 842;
              r1[6] = r12;
              r13 = r1[1];
              H.close(r13, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 319:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 328:
              handler = 842;
              r13 = r1[5];
              r6 = r13;
              r1[6] = r12;
              r14 = r1[1];
              H.close(r14, true);
              throw r13;
            case 348:
              handler = 842;
              if (r3 === r5) { block = 378; continue; }
              if (!(r3 === r4)) { block = 725; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 378:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 387:
              handler = 842;
              if (r3 === r5) { block = 833; continue; }
              if (r3 === r4) { block = 814; continue; }
              r1[4] = r9;
              r14 = H.scope(null);
              r1[3] = r14;
              r13 = r1[0];
              r14[0] = r13;
              r14[1] = r11;
              r15 = r13.isNew;
              if (!r15) { block = 467; continue; }
              r17 = r9[7];
              r16 = r17.has;
              r15 = r13.identity;
              r15 = r15.id;
              r15 = Reflect.apply(r16, r17, [r15]);
              if (r15) { block = 744; continue; }
            case 467:
              handler = 842;
              r16 = r9[6];
              r15 = r16.filter;
              r14 = make38987(r14);
              r14 = Reflect.apply(r15, r16, [r14]);
              r1[2] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[2] = r15;
              r1[1] = r14;
            case 504:
              handler = 842;
              r15 = r1[2];
              r14 = r1[1];
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r1[1] = r14;
              if (r14 === r11) { block = 725; continue; }
              r14 = r1[3];
              r15 = r1[4];
              r1[6] = r5;
              r14[1] = r16;
              r16 = r15[7];
              r15 = r16.has;
              r14 = r14[0];
              r14 = r14.identity;
              r14 = r14.id;
              r17 = Reflect.apply(r15, r16, [r14]);
              r14 = r1[3];
              r15 = r1[4];
              r15 = r15.p;
              r16 = r15[0];
              r15 = r15[1];
              if (r17) { block = 652; continue; }
              r17 = r15[9];
              r17 = Reflect.apply(r16, r11, [r17]);
              r18 = r17.deleteMessagesByChat;
              r17 = r14[1];
              r17 = r17.chatId;
              r18 = Reflect.apply(r18, r11, [r17]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 652:
              handler = 842;
              r15 = r15[13];
              r15 = Reflect.apply(r16, r11, [r15]);
              r16 = r15.deleteLocalAgentChat;
              r15 = r14[0];
              r15 = r15.identity;
              r15 = r15.id;
              r14 = r14[1];
              r14 = r14.chatId;
              r15 = Reflect.apply(r16, r11, [r15, r14]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 725:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 744:
              handler = 842;
              r14 = r9.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[13];
              r14 = Reflect.apply(r15, r11, [r14]);
              r14 = r14.deleteLocalAgentIdentity;
              r13 = r13.identity;
              r13 = r13.id;
              r14 = Reflect.apply(r14, r11, [r13]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 814:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 833:
              handler = 842;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 842:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 868; continue; }
              r1[7] = r4;
              block = 55; continue;
            case 868:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 877:
              handler = -1;
              if (r3 === r5) { block = 909; continue; }
              if (r3 === r4) { block = 897; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 897:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 909:
              handler = -1;
              throw r0;
            case 911:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38984
  function make38984(env) {
    return H.capture(function fn38984(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id === get_id2;
    }, env);
  }

  // F38985
  function make38985(env) {
    return H.capture(function fn38985(arg1) {
      const get_id = arg1.id;
      const value = [];
      value[0] = get_id;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[8];
      const value5 = value2(value4);
      const get_newLocalAgentMessageId = value5.newLocalAgentMessageId;
      const value6 = get_newLocalAgentMessageId();
      value[1] = value6;
      return value;
    }, env);
  }

  // F38986
  function make38986(env) {
    return H.capture(function fn38986(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_identity = value.identity;
      const get_id2 = get_identity.id;
      return get_id === get_id2;
    }, env);
  }

  // F38987
  function make38987(env) {
    return H.capture(function fn38987(arg1) {
      const get_identityId = arg1.identityId;
      const value = env[0];
      const get_identity = value.identity;
      const get_id = get_identity.id;
      return get_identityId === get_id;
    }, env);
  }

  return make2104(void 0);
};
