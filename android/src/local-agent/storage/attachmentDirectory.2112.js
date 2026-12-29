// Metro 2112 · attachmentDirectory
module.exports = function(H) {
  // F2113
  function make2113(env) {
    return H.capture(function module2112(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_attachmentDirectory = make14798(scope);
      scope[4] = fn_attachmentDirectory;
      scope[5] = make14801(scope);
      scope[6] = make14805(scope);
      scope[7] = make14807(scope);
      scope[8] = make14808(void 0);
      scope[9] = make14810(scope);
      scope[10] = make14812(scope);
      scope[11] = make14814(scope);
      scope[12] = make14816(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.attachmentDirectory = fn_attachmentDirectory;
      exports.base64ByteLength = make14802(void 0);
      exports.deleteAttachments = make14815(scope);
      exports.draftByteSize = make14803(void 0);
      exports.ensureAttachmentDirectory = make14800(scope);
      exports.generatedAttachmentDirectory = make14799(scope);
      exports.insertAttachment = make14813(scope);
      exports.listAttachments = make14811(scope);
      exports.readDraftBase64 = make14804(scope);
      exports.removeAttachmentDirectory = make14806(scope);
      exports.saveAttachmentFile = make14809(scope);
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

  // F14798 · attachmentDirectory
  function make14798(env) {
    return H.capture(function attachmentDirectory(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_localAgentDirectory = value4.localAgentDirectory;
      const value5 = get_localAgentDirectory();
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value5, "/attachments/", arg1, "/", arg2]);
    }, env);
  }

  // F14799 · generatedAttachmentDirectory
  function make14799(env) {
    return H.capture(function generatedAttachmentDirectory(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_localAgentDirectory = value4.localAgentDirectory;
      const value5 = get_localAgentDirectory();
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value5, "/attachments/", arg1, "/generated"]);
    }, env);
  }

  // F14800 · ensureAttachmentDirectory
  function make14800(env) {
    return H.capture(function ensureAttachmentDirectory(arg1) {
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

  // F14801 · _ensureAttachmentDirectory
  function make14801(env) {
    return H.capture(function _ensureAttachmentDirectory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25497(r4);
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

  // F14802 · base64ByteLength
  function make14802(env) {
    return H.capture(function base64ByteLength(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      if (!(r7)) {
        r1 = 0;
        return r1;
      }
      r4 = r7.endsWith;
      r3 = "==";
      r3 = Reflect.apply(r4, r7, [r3]);
      r1 = 2;
      if (!(r3)) {
        r4 = r7.endsWith;
        r3 = "=";
        r3 = Reflect.apply(r4, r7, [r3]);
        r0 = 0;
        if (r3) {
          r0 = 1;
        }
        r1 = r0;
      }
      r5 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.max;
      r6 = H.globalValue("Math");
      r5 = r6.floor;
      r7 = r7.length;
      r0 = 3;
      r2 = r7 * r0;
      r0 = 4;
      r0 = r2 / r0;
      r5 = Reflect.apply(r5, r6, [r0]);
      r0 = r5 - r1;
      r1 = 0;
      r3 = Reflect.apply(r3, r4, [r1, r0]);
      return r3;
    }, env);
  }

  // F14803 · draftByteSize
  function make14803(env) {
    return H.capture(function draftByteSize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = arg1;
      r7 = r6.kind;
      r5 = "image";
      if (!(r7 === r5)) {
        r7 = r6.kind;
        r5 = "video";
        if (!(r7 === r5)) {
          r5 = r6.size;
          return r5;
        }
      }
      r5 = r6.base64;
      r4 = void 0;
      if (!(!(r5 === r4))) {
        r5 = r6.size;
      } else {
        r11 = r6.base64;
        r2 = 0;
        r6 = 0;
        if (r11) {
          r8 = r11.endsWith;
          r7 = "==";
          r7 = Reflect.apply(r8, r11, [r7]);
          r1 = 2;
          if (!(r7)) {
            r8 = r11.endsWith;
            r7 = "=";
            r7 = Reflect.apply(r8, r11, [r7]);
            r0 = 0;
            if (r7) {
              r0 = 1;
            }
            r1 = r0;
          }
          r9 = globalThis;
          r8 = H.globalValue("Math");
          r7 = r8.max;
          r10 = H.globalValue("Math");
          r9 = r10.floor;
          r11 = r11.length;
          r0 = 3;
          r3 = r11 * r0;
          r0 = 4;
          r0 = r3 / r0;
          r9 = Reflect.apply(r9, r10, [r0]);
          r1 = r9 - r1;
          r6 = Reflect.apply(r7, r8, [r2, r1]);
        }
        r5 = r6;
      }
      return r5;
    }, env);
  }

  // F14804 · readDraftBase64
  function make14804(env) {
    return H.capture(function readDraftBase64(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F14805 · _readDraftBase
  function make14805(env) {
    return H.capture(function _readDraftBase() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25498(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F14806 · removeAttachmentDirectory
  function make14806(env) {
    return H.capture(function removeAttachmentDirectory(arg1, arg2) {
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

  // F14807 · _removeAttachmentDirectory
  function make14807(env) {
    return H.capture(function _removeAttachmentDirectory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25499(r4);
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

  // F14808 · readString
  function make14808(env) {
    return H.capture(function readString(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = "";
      if (!(!(typeof r1 === "string"))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F14809 · saveAttachmentFile
  function make14809(env) {
    return H.capture(function saveAttachmentFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F14810 · _saveAttachmentFile
  function make14810(env) {
    return H.capture(function _saveAttachmentFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25500(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F14811 · listAttachments
  function make14811(env) {
    return H.capture(function listAttachments(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F14812 · _listAttachments
  function make14812(env) {
    return H.capture(function _listAttachments() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25501(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F14813 · insertAttachment
  function make14813(env) {
    return H.capture(function insertAttachment(arg1) {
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

  // F14814 · _insertAttachment
  function make14814(env) {
    return H.capture(function _insertAttachment() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25502(r4);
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

  // F14815 · deleteAttachments
  function make14815(env) {
    return H.capture(function deleteAttachments(arg1) {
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

  // F14816 · _deleteAttachments
  function make14816(env) {
    return H.capture(function _deleteAttachments() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25503(r4);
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

  // F25497
  function make25497(env) {
    return H.capture(function fn25497(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make33218(scope));
    }, env);
  }

  // F25498
  function make25498(env) {
    return H.capture(function fn25498(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make33219(scope));
    }, env);
  }

  // F25499
  function make25499(env) {
    return H.capture(function fn25499(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make33220(scope));
    }, env);
  }

  // F25500
  function make25500(env) {
    return H.capture(function fn25500(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make33221(scope));
    }, env);
  }

  // F25501
  function make25501(env) {
    return H.capture(function fn25501(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make33222(scope));
    }, env);
  }

  // F25502
  function make25502(env) {
    return H.capture(function fn25502(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make33223(scope));
    }, env);
  }

  // F25503
  function make25503(env) {
    return H.capture(function fn25503(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33224(scope));
    }, env);
  }

  // F33218 · ?anon_0_
  function make33218(env) {
    return H.capture(function fn33218(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 265; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 228; continue; }
              handler = 217;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 217;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 217;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 217;
              r5 = 1;
              if (r3 === r5) { block = 208; continue; }
              if (r3 === r4) { block = 189; continue; }
              r7 = env.p;
              r9 = r1[0];
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r8 = void 0;
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = r7.ensureLocalAgentDirectory;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 189:
              handler = 217;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 208:
              handler = 217;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 217:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 228:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 251; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 251:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 263:
              handler = -1;
              throw r0;
            case 265:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33219 · ?anon_0_
  function make33219(env) {
    return H.capture(function fn33219(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 276; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 239; continue; }
              handler = 228;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 219; continue; }
              if (r3 === r4) { block = 200; continue; }
              r5 = r1[0];
              r8 = r5.base64;
              r7 = void 0;
              if (!(r8 === r7)) { block = 175; continue; }
              r7 = r5.path;
              if (r7) { block = 118; continue; }
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r8 = void 0;
              r12 = "attachment-read";
              r13 = r8;
              r7 = Reflect.construct(r9, [r12]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 118:
              handler = 228;
              r7 = env.p;
              r7 = r7[3];
              r7 = r7.default;
              r10 = r7.fs;
              r9 = r10.readFile;
              r8 = r5.path;
              r7 = "base64";
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 175:
              handler = 228;
              r7 = r5.base64;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 200:
              handler = 228;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 219:
              handler = 228;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 228:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 239:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 274; continue; }
              if (r3 === r4) { block = 262; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 262:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 274:
              handler = -1;
              throw r0;
            case 276:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33220 · ?anon_0_
  function make33220(env) {
    return H.capture(function fn33220(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 476; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 439; continue; }
              handler = 428;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 224; continue; }
              r5 = 1;
              if (r5 === r7) { block = 102; continue; }
              if (r3 === r5) { block = 93; continue; }
              if (!(r3 === r4)) { block = 113; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 428;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 102:
              handler = 428;
              if (r3 === r5) { block = 215; continue; }
              if (r3 === r4) { block = 196; continue; }
              if (r0) { block = 132; continue; }
            case 113:
              handler = 428;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 132:
              handler = 428;
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.unlink;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 196:
              handler = 428;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 215:
              handler = 428;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 224:
              handler = 428;
              r5 = 1;
              if (r3 === r5) { block = 419; continue; }
              if (r3 === r4) { block = 400; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r13 = r1[0];
              r12 = r1[1];
              r11 = void 0;
              r8[0] = r11;
              if (r12) { block = 334; continue; }
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[3];
              r9 = Reflect.apply(r10, r11, [r9]);
              r9 = r9.localAgentDirectory;
              r15 = Reflect.apply(r9, r11, []);
              r9 = globalThis;
              r9 = H.globalValue("HermesInternal");
              r14 = r9.concat;
              r10 = "/attachments/";
              r9 = "";
              r9 = Reflect.apply(r14, r9, [r15, r10, r13]);
              block = 344; continue;
            case 334:
              handler = 428;
              r10 = r7[4];
              r9 = Reflect.apply(r10, r11, [r13, r12]);
            case 344:
              handler = 428;
              r8[0] = r9;
              r7 = r7[3];
              r7 = r7.default;
              r8 = r7.fs;
              r7 = r8.exists;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 400:
              handler = 428;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 419:
              handler = 428;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 428:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 439:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 474; continue; }
              if (r3 === r4) { block = 462; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 462:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 474:
              handler = -1;
              throw r0;
            case 476:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33221 · ?anon_0_
  function make33221(env) {
    return H.capture(function fn33221(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 590; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 553; continue; }
              handler = 542;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 380; continue; }
              r5 = 1;
              if (r5 === r7) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 101; continue; }
              r7 = r1[2];
              r8 = r7[3];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 101:
              handler = 542;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 120:
              handler = 542;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 129:
              handler = 542;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 352; continue; }
              r7 = r1[2];
              r7 = r7[0];
              r8 = r7.extension;
              r1[1] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 175; continue; }
              r7 = "";
              r1[1] = r7;
            case 175:
              handler = 542;
              r9 = r1[1];
              r8 = r9.replace;
              r15 = "";
              r7 = new RegExp("^\\.", "");
              r9 = Reflect.apply(r8, r9, [r7, r15]);
              if (r9) { block = 217; continue; }
              r9 = "bin";
            case 217:
              handler = 542;
              r7 = r1[2];
              r8 = r1[3];
              r7[2] = r9;
              r20 = r7[1];
              r9 = r7[0];
              r18 = r9.id;
              r16 = r7[2];
              r9 = globalThis;
              r9 = H.globalValue("HermesInternal");
              r11 = r9.concat;
              r17 = ".";
              r19 = "/";
              r21 = r15;
              r9 = Reflect.apply(r11, r21, [r20, r19, r18, r17, r16]);
              r7[3] = r9;
              r8 = r8[3];
              r8 = r8.default;
              r11 = r8.fs;
              r10 = r11.writeFile;
              r9 = r7[3];
              r7 = r7[0];
              r8 = r7.base64;
              r7 = "base64";
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 352:
              handler = 542;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 371:
              handler = 542;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 380:
              handler = 542;
              r5 = 1;
              if (r3 === r5) { block = 533; continue; }
              if (r3 === r4) { block = 514; continue; }
              r7 = env.p;
              r1[3] = r7;
              r10 = H.scope(null);
              r1[2] = r10;
              r8 = r1[0];
              r10[0] = r8;
              r9 = void 0;
              r10[1] = r9;
              r10[2] = r9;
              r10[3] = r9;
              r12 = r7[4];
              r11 = r8.chatId;
              r8 = r8.messageId;
              r8 = Reflect.apply(r12, r9, [r11, r8]);
              r10[1] = r8;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = r7.ensureLocalAgentDirectory;
              r7 = Reflect.apply(r7, r9, [r8]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 514:
              handler = 542;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 533:
              handler = 542;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 542:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 553:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 588; continue; }
              if (r3 === r4) { block = 576; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 576:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 588:
              handler = -1;
              throw r0;
            case 590:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33222 · ?anon_0_
  function make33222(env) {
    return H.capture(function fn33222(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 434; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 397; continue; }
              handler = 386;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 262; continue; }
              r5 = 1;
              if (r5 === r7) { block = 157; continue; }
              if (r3 === r5) { block = 148; continue; }
              if (r3 === r4) { block = 129; continue; }
              r7 = r1[1];
              r7[2] = r0;
              r7 = r7[2];
              r9 = r7.rows;
              r8 = r9.flatMap;
              r7 = void 0;
              r7 = make37129(r7);
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 129:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 148:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 157:
              handler = 386;
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 234; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r10 = r7[1];
              r9 = r10.execute;
              r7 = r7[0];
              r8 = [];
              r8[0] = r7;
              r7 = "SELECT * FROM attachments WHERE message_id = ?";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 234:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 253:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 262:
              handler = 386;
              r5 = 1;
              if (r3 === r5) { block = 377; continue; }
              if (r3 === r4) { block = 358; continue; }
              r7 = env.p;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.localAgentDb;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 358:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 377:
              handler = 386;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 386:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 397:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 432; continue; }
              if (r3 === r4) { block = 420; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 420:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 432:
              handler = -1;
              throw r0;
            case 434:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33223 · ?anon_0_
  function make33223(env) {
    return H.capture(function fn33223(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 656; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 619; continue; }
              handler = 608;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r12 = 0;
              if (r12 === r7) { block = 325; continue; }
              r5 = 1;
              if (r5 === r7) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 101; continue; }
              r7 = r1[5];
              r8 = r7[0];
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 101:
              handler = 608;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 120:
              handler = 608;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 129:
              handler = 608;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 297; continue; }
              r7 = r1[5];
              r7[1] = r0;
              r10 = r7[1];
              r9 = r10.execute;
              r8 = r7[0];
              r11 = r8.id;
              r8 = [];
              r8[0] = r11;
              r11 = r7[0];
              r11 = r11.messageId;
              r8[1] = r11;
              r11 = r7[0];
              r11 = r11.kind;
              r8[2] = r11;
              r11 = r7[0];
              r11 = r11.name;
              r8[3] = r11;
              r11 = r7[0];
              r11 = r11.size;
              r8[4] = r11;
              r11 = r7[0];
              r11 = r11.path;
              r8[5] = r11;
              r7 = r7[0];
              r7 = r7.remoteUrl;
              r8[6] = r7;
              r7 = "INSERT INTO attachments (id, message_id, kind, name, size, path, remote_url) VALUES (?, ?, ?, ?, ?, ?, ?)";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 297:
              handler = 608;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 316:
              handler = 608;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 325:
              handler = 608;
              r5 = 1;
              if (r3 === r5) { block = 599; continue; }
              if (r3 === r4) { block = 580; continue; }
              r10 = H.scope(null);
              r1[5] = r10;
              r7 = r1[0];
              r8 = void 0;
              r10[0] = r8;
              r10[1] = r8;
              r9 = {id: null, messageId: null, kind: null, name: null, size: null, path: null, remoteUrl: null};
              r11 = r7.id;
              r9.id = r11;
              r11 = r7.messageId;
              r9.messageId = r11;
              r11 = r7.kind;
              r9.kind = r11;
              r13 = r7.name;
              r1[1] = r13;
              r11 = null;
              if (!(r13 == r11)) { block = 427; continue; }
              r13 = "";
              r1[1] = r13;
            case 427:
              handler = 608;
              r13 = r1[1];
              r9.name = r13;
              r13 = r7.size;
              r1[2] = r13;
              if (!(r13 == r11)) { block = 452; continue; }
              r1[2] = r12;
            case 452:
              handler = 608;
              r12 = r1[2];
              r9.size = r12;
              r12 = r7.path;
              r1[3] = r12;
              if (!(r12 == r11)) { block = 481; continue; }
              r12 = "";
              r1[3] = r12;
            case 481:
              handler = 608;
              r12 = r1[3];
              r9.path = r12;
              r7 = r7.remoteUrl;
              r1[4] = r7;
              if (!(r7 == r11)) { block = 511; continue; }
              r7 = "";
              r1[4] = r7;
            case 511:
              handler = 608;
              r7 = env.p;
              r11 = r1[4];
              r9.remoteUrl = r11;
              r10[0] = r9;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.localAgentDb;
              r7 = Reflect.apply(r7, r8, []);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 580:
              handler = 608;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 599:
              handler = 608;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 608:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 619:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 654; continue; }
              if (r3 === r4) { block = 642; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 642:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 654:
              handler = -1;
              throw r0;
            case 656:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33224 · ?anon_0_
  function make33224(env) {
    return H.capture(function fn33224(arg1) {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 906; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r16 = 4;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r5 = 1;
              r12 = "DELETE FROM attachments WHERE message_id = ?";
              r11 = "SELECT chat_id FROM messages WHERE id = ?";
              r10 = 5;
              r9 = null;
              r8 = 6;
              if (r6 === r7) { block = 872; continue; }
            case 72:
              handler = 844;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r15 === r6) { block = 716; continue; }
              if (r5 === r6) { block = 617; continue; }
              if (r4 === r6) { block = 522; continue; }
              if (r7 === r6) { block = 298; continue; }
              if (r16 === r6) { block = 275; continue; }
              if (r10 === r6) { block = 162; continue; }
              if (r3 === r5) { block = 153; continue; }
              if (!(r3 === r4)) { block = 173; continue; }
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 153:
              handler = 844;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 162:
              handler = 844;
              if (r3 === r5) { block = 266; continue; }
              if (r3 === r4) { block = 243; continue; }
              if (r0) { block = 179; continue; }
            case 173:
              handler = 844;
              r1[3] = r15;
              block = 279; continue;
            case 179:
              handler = 844;
              r6 = r1[1];
              r17 = r1[2];
              r17 = r17[3];
              r17 = r17.default;
              r18 = r17.fs;
              r17 = r18.unlink;
              r6 = r6[4];
              r17 = Reflect.apply(r17, r18, [r6]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 243:
              handler = 844;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 266:
              handler = 844;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 275:
              handler = 844;
              r1[3] = r15;
            case 279:
              handler = 844;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 298:
              handler = 844;
              if (r3 === r5) { block = 513; continue; }
              if (r3 === r4) { block = 494; continue; }
              r6 = r1[1];
              r17 = r1[2];
              r6[2] = r0;
              r18 = r17[8];
              r6 = r6[2];
              r6 = r6.rows;
              r6 = r6[0];
              r19 = r6 == r9;
              r17 = void 0;
              if (r19) { block = 357; continue; }
              r17 = r6.chat_id;
            case 357:
              handler = 844;
              r6 = r1[1];
              r17 = Reflect.apply(r18, r13, [r17]);
              r6[3] = r17;
              r6 = r6[3];
              if (r6) { block = 396; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 396:
              handler = 844;
              r17 = r1[1];
              r6 = r1[2];
              r19 = r6[4];
              r18 = r17[3];
              r6 = r17[0];
              r6 = Reflect.apply(r19, r13, [r18, r6]);
              r17[4] = r6;
              r6 = r1[1];
              r17 = r1[2];
              r1[3] = r5;
              r17 = r17[3];
              r17 = r17.default;
              r18 = r17.fs;
              r17 = r18.exists;
              r6 = r6[4];
              r17 = Reflect.apply(r17, r18, [r6]);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 494:
              handler = 844;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 513:
              handler = 844;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 522:
              handler = 844;
              if (r3 === r5) { block = 608; continue; }
              if (r3 === r4) { block = 589; continue; }
              r6 = r1[1];
              r18 = r6[1];
              r17 = r18.execute;
              r19 = r6[0];
              r6 = [];
              r6[0] = r19;
              r17 = Reflect.apply(r17, r18, [r11, r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 589:
              handler = 844;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 608:
              handler = 844;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 617:
              handler = 844;
              if (r3 === r5) { block = 707; continue; }
              if (r3 === r4) { block = 688; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r18 = r6[1];
              r17 = r18.execute;
              r19 = r6[0];
              r6 = [];
              r6[0] = r19;
              r17 = Reflect.apply(r17, r18, [r12, r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 688:
              handler = 844;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 707:
              handler = 844;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 716:
              handler = 844;
              if (r3 === r5) { block = 835; continue; }
              if (r3 === r4) { block = 816; continue; }
              r1[2] = r14;
              r6 = H.scope(null);
              r1[1] = r6;
              r17 = r1[0];
              r6[0] = r17;
              r6[1] = r13;
              r6[2] = r13;
              r6[3] = r13;
              r6[4] = r13;
              r17 = r14[0];
              r6 = r14[1];
              r6 = r6[3];
              r6 = Reflect.apply(r17, r13, [r6]);
              r6 = r6.localAgentDb;
              r17 = Reflect.apply(r6, r13, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 816:
              handler = 844;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 835:
              handler = 844;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 844:
              handler = -1;
              r6 = caught;
              r17 = r1[3];
              if (r15 === r17) { block = 863; continue; }
              r1[4] = r16;
              block = 72; continue;
            case 863:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 872:
              handler = -1;
              if (r3 === r5) { block = 904; continue; }
              if (r3 === r4) { block = 892; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 892:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 904:
              handler = -1;
              throw r0;
            case 906:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F37129
  function make37129(env) {
    return H.capture(function fn37129(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r2 = r5.id;
            r3 = "";
            r8 = r3;
            if (!(typeof r2 === "string")) { block = 26; continue; }
            r8 = r2;
          case 26:
            r2 = r5.message_id;
            r7 = r3;
            if (!(typeof r2 === "string")) { block = 46; continue; }
            r7 = r2;
          case 46:
            r6 = r5.kind;
            r4 = null;
            if (!r8) { block = 235; continue; }
            r4 = null;
            if (!r7) { block = 235; continue; }
            r2 = "image";
            if (r6 === r2) { block = 96; continue; }
            r2 = "file";
            if (r6 === r2) { block = 96; continue; }
            r2 = "video";
            r4 = null;
            if (!(r6 === r2)) { block = 235; continue; }
          case 96:
            r2 = {id: null, messageId: null, kind: null, name: null, size: null, path: null, remoteUrl: null};
            r2.id = r8;
            r2.messageId = r7;
            r2.kind = r6;
            r7 = r5.name;
            r6 = r3;
            if (!(typeof r7 === "string")) { block = 137; continue; }
            r6 = r7;
          case 137:
            r2.name = r6;
            r7 = r5.size;
            r6 = 0;
            if (!(typeof r7 === "number")) { block = 182; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r7]);
            r6 = 0;
            if (!r8) { block = 182; continue; }
            r6 = r7;
          case 182:
            r2.size = r6;
            r7 = r5.path;
            r6 = r3;
            if (!(typeof r7 === "string")) { block = 205; continue; }
            r6 = r7;
          case 205:
            r2.path = r6;
            r5 = r5.remote_url;
            if (!(typeof r5 === "string")) { block = 228; continue; }
            r3 = r5;
          case 228:
            r2.remoteUrl = r3;
            r4 = r2;
          case 235:
            if (r4) { block = 244; continue; }
            r2 = [];
            block = 255; continue;
          case 244:
            r3 = [];
            r3[0] = r4;
            r2 = r3;
          case 255:
            return r2;
        }
      }
    }, env);
  }

  return make2113(void 0);
};
