// Metro 1237 · peekAttachment
module.exports = function(H) {
  // F1238
  function make1238(env) {
    return H.capture(function module1237(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make9504(scope);
      const fn_peekAttachment = make9506(scope);
      scope[8] = fn_peekAttachment;
      scope[9] = make9509(scope);
      scope[10] = make9512(scope);
      scope[11] = make9514(scope);
      scope[12] = make9515(scope);
      scope[13] = make9516(scope);
      scope[14] = make9518(scope);
      scope[15] = make9520(scope);
      scope[16] = make9522(scope);
      scope[18] = make9523(scope);
      scope[19] = make9524(scope);
      scope[24] = make9526(void 0);
      scope[25] = make9527(scope);
      scope[26] = make9528(scope);
      scope[27] = make9529(scope);
      scope[28] = make9530(scope);
      scope[29] = make9531(scope);
      scope[30] = make9532(scope);
      scope[33] = make9533(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ATTACHMENT_REARM_DELAY_MS = void 0;
      exports.ATTACHMENT_RETRY_DELAY_MS = void 0;
      exports.ATTACHMENT_RETRY_JITTER = void 0;
      exports.acquireFetchSlot = make9534(scope);
      exports.attachmentCacheBytes = make9525(scope);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make9538(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "attachmentPath", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make9539(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "attachmentResource", value3]);
      exports.attachmentRetryDelayMs = make9503(scope);
      exports.attachmentRevisionOf = make9505(scope);
      exports.cancelFetchSlotWaiter = make9536(scope);
      exports.clearAllAttachmentCaches = make9521(scope);
      exports.clearAttachmentCaches = make9517(scope);
      exports.clearSessionAttachments = make9519(scope);
      exports.ensureAttachment = make9508(scope);
      exports.forgetAttachment = make9510(scope);
      exports.peekAttachment = fn_peekAttachment;
      exports.rearmFailedAttachments = make9513(scope);
      exports.releaseFetchSlot = make9535(scope);
      exports.resetAttachmentIndex = make9537(scope);
      exports.seedAttachment = make9511(scope);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make9540(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "sessionDir", value4]);
      exports.subscribeAttachments = make9507(scope);
      const value5 = dependencies[1];
      const imported = metroRequire(value5);
      const get_default = imported.default;
      const value6 = dependencies[2];
      const imported2 = metroRequire(value6);
      const value7 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value7;
      const value8 = dependencies[1];
      const imported3 = metroRequire(value8);
      const get_default2 = imported3.default;
      const value9 = dependencies[3];
      const imported4 = metroRequire(value9);
      const value10 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value10;
      const value11 = dependencies[4];
      const imported5 = metroRequire(value11);
      const get_IMAGE_RETRY_DELAY_MS = imported5.IMAGE_RETRY_DELAY_MS;
      exports.ATTACHMENT_RETRY_DELAY_MS = get_IMAGE_RETRY_DELAY_MS;
      const value12 = dependencies[4];
      const imported6 = metroRequire(value12);
      const get_IMAGE_RETRY_JITTER = imported6.IMAGE_RETRY_JITTER;
      exports.ATTACHMENT_RETRY_JITTER = get_IMAGE_RETRY_JITTER;
      const value13 = dependencies[4];
      const imported7 = metroRequire(value13);
      const get_IMAGE_REARM_DELAY_MS = imported7.IMAGE_REARM_DELAY_MS;
      exports.ATTACHMENT_REARM_DELAY_MS = get_IMAGE_REARM_DELAY_MS;
      const global_WeakMap = H.globalValue("WeakMap");
      const value14 = Reflect.construct(global_WeakMap, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[4] = value15;
      scope[6] = make9541(void 0);
      scope[7] = make9542(scope);
      scope[17] = 8;
      scope[20] = 268435456;
      scope[21] = 300000;
      scope[22] = 16;
      scope[23] = 64;
      scope[31] = 0;
      scope[32] = false;
      const value16 = dependencies[0];
      const imported8 = metroRequire(value16);
      const get_attachmentResource = imported8.attachmentResource;
      const get_subscribeAll = get_attachmentResource.subscribeAll;
      const value17 = make9543(scope);
      Reflect.apply(get_subscribeAll, get_attachmentResource, [value17]);
      scope[34] = 3;
      scope[35] = 2;
      const value18 = [];
      scope[36] = value18;
      scope[37] = 0;
      return void 0;
    }, env);
  }

  // F9503 · attachmentRetryDelayMs
  function make9503(env) {
    return H.capture(function attachmentRetryDelayMs(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_imageRetryDelayMs = value4.imageRetryDelayMs;
      return get_imageRetryDelayMs(arg1);
    }, env);
  }

  // F9504 · legacy
  function make9504(env) {
    return H.capture(function legacy(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r1 = env;
            r4 = r1[4];
            r1 = r4.get;
            r1 = Reflect.apply(r1, r4, [r5]);
            if (r1) { block = 219; continue; }
            r3 = r5.phase;
            r2 = "ready";
            if (!(r3 === r2)) { block = 50; continue; }
            r2 = r5.uri;
            if (r2) { block = 184; continue; }
          case 50:
            r2 = r5.retryAt;
            r0 = void 0;
            if (!(r2 === r0)) { block = 66; continue; }
            r3 = {};
            block = 85; continue;
          case 66:
            r2 = {retryAt: null};
            r6 = r5.retryAt;
            r2.retryAt = r6;
            r3 = r2;
          case 85:
            r2 = {status: "missing"};
            r9 = r2;
            r8 = r3;
            r3 = H.spread(r9, r8);
            r3 = r5.attempts;
            if (!(r3 === r0)) { block = 119; continue; }
            r3 = {};
            block = 138; continue;
          case 119:
            r6 = {attempts: null};
            r7 = r5.attempts;
            r6.attempts = r7;
            r3 = r6;
          case 138:
            r7 = arg2;
            r9 = r2;
            r8 = r3;
            r3 = H.spread(r9, r8);
            if (!(r7 === r0)) { block = 159; continue; }
            r3 = {};
            block = 172; continue;
          case 159:
            r6 = {failedAt: null};
            r6.failedAt = r7;
            r3 = r6;
          case 172:
            r9 = r2;
            r8 = r3;
            r3 = H.spread(r9, r8);
            block = 206; continue;
          case 184:
            r3 = {status: "ready", uri: null};
            r6 = r5.uri;
            r3.uri = r6;
            r2 = r3;
          case 206:
            r3 = r4.set;
            r3 = Reflect.apply(r3, r4, [r5, r2]);
            return r2;
          case 219:
            return r1;
        }
      }
    }, env);
  }

  // F9505 · attachmentRevisionOf
  function make9505(env) {
    return H.capture(function attachmentRevisionOf(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r5 = r1[0];
      r4 = r1[1];
      r2 = r4[0];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r3 = r2.attachmentResource;
      r2 = r3.revisionOf;
      r6 = r1[7];
      if (!(typeof r6 === "function")) {
        r10 = "Trying to call a non-function";
        r6 = H.invalid(r10);
      }
      r4 = r4[0];
      r4 = Reflect.apply(r5, r0, [r4]);
      r6 = r4.attachmentResource;
      r5 = r6.key;
      r1 = r1[6];
      if (!(typeof r1 === "function")) {
        r10 = "Trying to call a non-function";
        r1 = H.invalid(r10);
      }
      r8 = arg1;
      r1 = arg2;
      r7 = arg3;
      r4 = {session: null, sessionId: null};
      r4.session = r8;
      r4.sessionId = r1;
      r1 = {attachmentId: null};
      r1.attachmentId = r7;
      r1 = Reflect.apply(r5, r6, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F9506 · peekAttachment
  function make9506(env) {
    return H.capture(function peekAttachment(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = r1[0];
            r2 = r1[1];
            r4 = r2[0];
            r0 = void 0;
            r4 = Reflect.apply(r3, r0, [r4]);
            r6 = r4.attachmentResource;
            r5 = r6.stateOf;
            r4 = r1[7];
            if (typeof r4 === "function") { block = 56; continue; }
            r13 = "Trying to call a non-function";
            r4 = H.invalid(r13);
          case 56:
            r4 = r2[0];
            r4 = Reflect.apply(r3, r0, [r4]);
            r9 = r4.attachmentResource;
            r8 = r9.key;
            r4 = r1[6];
            if (typeof r4 === "function") { block = 98; continue; }
            r13 = "Trying to call a non-function";
            r4 = H.invalid(r13);
          case 98:
            r11 = arg1;
            r4 = arg2;
            r10 = arg3;
            r7 = {session: null, sessionId: null};
            r7.session = r11;
            r7.sessionId = r4;
            r4 = {attachmentId: null};
            r4.attachmentId = r10;
            r4 = Reflect.apply(r8, r9, [r7, r4]);
            r4 = Reflect.apply(r5, r6, [r4]);
            if (!r4) { block = 457; continue; }
            r5 = r4.view;
            r6 = r5.phase;
            r5 = "queued";
            if (r6 === r5) { block = 457; continue; }
            r5 = r4.view;
            r6 = r5.phase;
            r5 = "fetching";
            if (r6 === r5) { block = 457; continue; }
            r7 = r4.view;
            r9 = r4.failedAt;
            r6 = r1[4];
            r1 = r6.get;
            r1 = Reflect.apply(r1, r6, [r7]);
            if (r1) { block = 415; continue; }
            r5 = r7.phase;
            r4 = "ready";
            if (!(r5 === r4)) { block = 250; continue; }
            r4 = r7.uri;
            if (r4) { block = 379; continue; }
          case 250:
            r4 = r7.retryAt;
            if (!(r4 === r0)) { block = 264; continue; }
            r5 = {};
            block = 283; continue;
          case 264:
            r4 = {retryAt: null};
            r8 = r7.retryAt;
            r4.retryAt = r8;
            r5 = r4;
          case 283:
            r4 = {status: "missing"};
            r13 = r4;
            r12 = r5;
            r5 = H.spread(r13, r12);
            r5 = r7.attempts;
            if (!(r5 === r0)) { block = 317; continue; }
            r5 = {};
            block = 336; continue;
          case 317:
            r8 = {attempts: null};
            r10 = r7.attempts;
            r8.attempts = r10;
            r5 = r8;
          case 336:
            r13 = r4;
            r12 = r5;
            r5 = H.spread(r13, r12);
            if (!(r9 === r0)) { block = 354; continue; }
            r5 = {};
            block = 367; continue;
          case 354:
            r8 = {failedAt: null};
            r8.failedAt = r9;
            r5 = r8;
          case 367:
            r13 = r4;
            r12 = r5;
            r5 = H.spread(r13, r12);
            block = 401; continue;
          case 379:
            r5 = {status: "ready", uri: null};
            r8 = r7.uri;
            r5.uri = r8;
            r4 = r5;
          case 401:
            r5 = r6.set;
            r5 = Reflect.apply(r5, r6, [r7, r4]);
            r1 = r4;
          case 415:
            r2 = r2[5];
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r2.markImageInUse;
            r5 = r1.status;
            r4 = "ready";
            r2 = void 0;
            if (!(r5 === r4)) { block = 450; continue; }
            r2 = r1.uri;
          case 450:
            r2 = Reflect.apply(r3, r0, [r2]);
            return r1;
          case 457:
            return r0;
        }
      }
    }, env);
  }

  // F9507 · subscribeAttachments
  function make9507(env) {
    return H.capture(function subscribeAttachments(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_attachmentResource = value4.attachmentResource;
      const get_subscribeAll = get_attachmentResource.subscribeAll;
      return Reflect.apply(get_subscribeAll, get_attachmentResource, [arg1]);
    }, env);
  }

  // F9508 · ensureAttachment
  function make9508(env) {
    return H.capture(function ensureAttachment(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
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

  // F9509 · _ensureAttachment
  function make9509(env) {
    return H.capture(function _ensureAttachment() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22022(r4);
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

  // F9510 · forgetAttachment
  function make9510(env) {
    return H.capture(function forgetAttachment(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r5 = r1[0];
      r4 = r1[1];
      r2 = r4[0];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r3 = r2.attachmentResource;
      r2 = r3.forget;
      r6 = r1[7];
      if (!(typeof r6 === "function")) {
        r10 = "Trying to call a non-function";
        r6 = H.invalid(r10);
      }
      r4 = r4[0];
      r4 = Reflect.apply(r5, r0, [r4]);
      r6 = r4.attachmentResource;
      r5 = r6.key;
      r1 = r1[6];
      if (!(typeof r1 === "function")) {
        r10 = "Trying to call a non-function";
        r1 = H.invalid(r10);
      }
      r8 = arg1;
      r1 = arg2;
      r7 = arg3;
      r4 = {session: null, sessionId: null};
      r4.session = r8;
      r4.sessionId = r1;
      r1 = {attachmentId: null};
      r1.attachmentId = r7;
      r1 = Reflect.apply(r5, r6, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F9511 · seedAttachment
  function make9511(env) {
    return H.capture(function seedAttachment(arg1, arg2, arg3, arg4, arg5) {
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

  // F9512 · _seedAttachment
  function make9512(env) {
    return H.capture(function _seedAttachment() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22023(r4);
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

  // F9513 · rearmFailedAttachments
  function make9513(env) {
    return H.capture(function rearmFailedAttachments() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_attachmentResource = value4.attachmentResource;
      const get_rearm = get_attachmentResource.rearm;
      Reflect.apply(get_rearm, get_attachmentResource, [void 0, true]);
      return void 0;
    }, env);
  }

  // F9514 · rootDir
  function make9514(env) {
    return H.capture(function rootDir() {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_CacheDir, "/dsh-attachments"]);
    }, env);
  }

  // F9515 · unlinkDir
  function make9515(env) {
    return H.capture(function unlinkDir(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F9516 · _unlinkDir
  function make9516(env) {
    return H.capture(function _unlinkDir() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22024(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F9517 · clearAttachmentCaches
  function make9517(env) {
    return H.capture(function clearAttachmentCaches(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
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

  // F9518 · _clearAttachmentCaches
  function make9518(env) {
    return H.capture(function _clearAttachmentCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22025(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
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

  // F9519 · clearSessionAttachments
  function make9519(env) {
    return H.capture(function clearSessionAttachments(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F9520 · _clearSessionAttachments
  function make9520(env) {
    return H.capture(function _clearSessionAttachments() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22026(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F9521 · clearAllAttachmentCaches
  function make9521(env) {
    return H.capture(function clearAllAttachmentCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F9522 · _clearAllAttachmentCaches
  function make9522(env) {
    return H.capture(function _clearAllAttachmentCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22027(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F9523 · measureTree
  function make9523(env) {
    return H.capture(function measureTree(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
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

  // F9524 · _measureTree
  function make9524(env) {
    return H.capture(function _measureTree() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22028(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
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

  // F9525 · attachmentCacheBytes
  function make9525(env) {
    return H.capture(function attachmentCacheBytes() {
      const value = env[18];
      const value2 = env[3];
      const get_default = value2.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "", [get_CacheDir, "/dsh-attachments"]);
      return value(value3);
    }, env);
  }

  // F9526 · yieldTurn
  function make9526(env) {
    return H.capture(function yieldTurn() {
      const global_Promise = H.globalValue("Promise");
      const value = make22029(void 0);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F9527 · lsQuiet
  function make9527(env) {
    return H.capture(function lsQuiet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[26];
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

  // F9528 · _lsQuiet
  function make9528(env) {
    return H.capture(function _lsQuiet() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22030(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[26] = r2;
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

  // F9529 · listAttachmentCacheFiles
  function make9529(env) {
    return H.capture(function listAttachmentCacheFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[28];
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

  // F9530 · _listAttachmentCacheFiles
  function make9530(env) {
    return H.capture(function _listAttachmentCacheFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22031(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[28] = r2;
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

  // F9531 · pruneAttachmentCache
  function make9531(env) {
    return H.capture(function pruneAttachmentCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[30];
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

  // F9532 · _pruneAttachmentCache
  function make9532(env) {
    return H.capture(function _pruneAttachmentCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22032(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[30] = r2;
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

  // F9533 · scheduleAttachmentPrune
  function make9533(env) {
    return H.capture(function scheduleAttachmentPrune() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[32];
      if (!(r0)) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r2 = Reflect.apply(r2, r3, []);
        r3 = r1[31];
        r3 = r2 - r3;
        r0 = r1[21];
        if (!(r3 < r0)) {
          r1[31] = r2;
          r0 = true;
          r1[32] = r0;
          r2 = r1[29];
          r0 = void 0;
          r4 = Reflect.apply(r2, r0, []);
          r3 = r4.catch;
          r2 = make22033(r0);
          r3 = Reflect.apply(r3, r4, [r2]);
          r2 = r3.finally;
          r1 = make22034(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F9534 · acquireFetchSlot
  function make9534(env) {
    return H.capture(function acquireFetchSlot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = H.scope(env);
      r4 = arg1;
      r3[0] = r4;
      r4 = r4.cancelled;
      if (!(r4)) {
        r4 = env;
        r6 = r4[0];
        r5 = r4[1];
        r5 = r5[7];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r5.currentNetworkStress;
        r6 = Reflect.apply(r5, r1, []);
        r5 = "good";
        if (!(r6 === r5)) {
          r1 = r4[35];
        } else {
          r1 = r4[34];
        }
        r5 = r4[37];
        if (!(r5 < r1)) {
          r5 = globalThis;
          r6 = H.globalValue("Promise");
          r5 = void 0;
          r7 = make22035(r3);
          r8 = r5;
          r3 = Reflect.construct(r6, [r7]);
          r3 = H.isObject(r3) ? r3 : r5;
          return r3;
        }
        r3 = r4[37];
        r0 = 1;
        r3 = r3 + r0;
        r4[37] = r3;
        r3 = globalThis;
        r4 = H.globalValue("Promise");
        r3 = r4.resolve;
        r1 = true;
        r3 = Reflect.apply(r3, r4, [r1]);
        return r3;
      }
      r3 = globalThis;
      r4 = H.globalValue("Promise");
      r3 = r4.resolve;
      r1 = false;
      r3 = Reflect.apply(r3, r4, [r1]);
      return r3;
    }, env);
  }

  // F9535 · releaseFetchSlot
  function make9535(env) {
    return H.capture(function releaseFetchSlot() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = globalThis;
            r8 = H.globalValue("Math");
            r6 = r8.max;
            r9 = r7[37];
            r0 = 1;
            r1 = r9 - r0;
            r2 = 0;
            r6 = Reflect.apply(r6, r8, [r2, r1]);
            r7[37] = r6;
            r6 = r7[36];
            r6 = r6.length;
            r3 = false;
            r5 = null;
            if (!(r6 > r2)) { block = 137; continue; }
          case 56:
            r6 = r7[36];
            r8 = r6.pop;
            r9 = Reflect.apply(r8, r6, []);
            if (!r9) { block = 137; continue; }
            r8 = r9.cancelled;
            if (r8) { block = 114; continue; }
            r8 = r7[37];
            r8 = r8 + r0;
            r7[37] = r8;
            r8 = r9.resolve;
            if (r8 == r5) { block = 110; continue; }
            r4 = true;
            r8 = Reflect.apply(r8, r9, [r4]);
          case 110:
            r4 = void 0;
            return r4;
          case 114:
            r8 = r9.resolve;
            if (r8 == r5) { block = 128; continue; }
            r8 = Reflect.apply(r8, r9, [r3]);
          case 128:
            r6 = r6.length;
            if (r6 > r2) { block = 56; continue; }
          case 137:
            r5 = void 0;
            return r5;
        }
      }
    }, env);
  }

  // F9536 · cancelFetchSlotWaiter
  function make9536(env) {
    return H.capture(function cancelFetchSlotWaiter(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = r3.cancelled;
      if (!(r2)) {
        r2 = env;
        r1 = true;
        r3.cancelled = r1;
        r5 = r2[36];
        r2 = r5.indexOf;
        r4 = Reflect.apply(r2, r5, [r3]);
        r0 = 0;
        if (!(r4 < r0)) {
          r2 = r5.splice;
          r0 = 1;
          r2 = Reflect.apply(r2, r5, [r4, r0]);
          r2 = r3.resolve;
          r1 = null;
          if (!(r2 == r1)) {
            r1 = false;
            r2 = Reflect.apply(r2, r3, [r1]);
          }
          r1 = void 0;
          return r1;
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F9537 · resetAttachmentIndex
  function make9537(env) {
    return H.capture(function resetAttachmentIndex() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r3 = r2[0];
              r0 = r2[1];
              r1 = r0[0];
              r0 = void 0;
              r1 = Reflect.apply(r3, r0, [r1]);
              r3 = r1.attachmentResource;
              r1 = r3.clearAll;
              r1 = Reflect.apply(r1, r3, []);
              r4 = r2[36];
              r3 = r4.splice;
              r1 = 0;
              r3 = Reflect.apply(r3, r4, [r1]);
              r7 = r3;
              r4 = H.begin(r7);
              r6 = false;
              r5 = true;
              r3 = null;
            case 67:
              handler = -1;
              r8 = r7;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r8 = r4;
              if (r8 === r0) { block = 110; continue; }
              handler = 103;
              r9.cancelled = r5;
              r8 = r9.resolve;
              if (r8 == r3) { block = 101; continue; }
              r8 = Reflect.apply(r8, r9, [r6]);
            case 101:
              handler = 103;
              block = 67; continue;
            case 103:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 110:
              handler = -1;
              r2[37] = r1;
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

  // F9538 · get
  function make9538(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.attachmentPath;
    }, env);
  }

  // F9539 · get
  function make9539(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.attachmentResource;
    }, env);
  }

  // F9540 · get
  function make9540(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.sessionDir;
    }, env);
  }

  // F9541 · scopeOf
  function make9541(env) {
    return H.capture(function scopeOf(arg1, arg2) {
      const value = {session: null, sessionId: null};
      value.session = arg1;
      value.sessionId = arg2;
      return value;
    }, env);
  }

  // F9542 · keyOf
  function make9542(env) {
    return H.capture(function keyOf(arg1, arg2, arg3) {
    }, env);
  }

  // F9543
  function make9543(env) {
    return H.capture(function fn9543() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[32];
      if (!(r0)) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r2 = Reflect.apply(r2, r3, []);
        r3 = r1[31];
        r3 = r2 - r3;
        r0 = r1[21];
        if (!(r3 < r0)) {
          r1[31] = r2;
          r0 = true;
          r1[32] = r0;
          r2 = r1[29];
          r0 = void 0;
          r4 = Reflect.apply(r2, r0, []);
          r3 = r4.catch;
          r2 = make22033(r0);
          r3 = Reflect.apply(r3, r4, [r2]);
          r2 = r3.finally;
          r1 = make22034(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22022
  function make22022(env) {
    return H.capture(function fn22022(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[6] = arg7;
      scope[7] = arg8;
      scope[10] = 0;
      scope[11] = 0;
      return H.generator(make31437(scope));
    }, env);
  }

  // F22023
  function make22023(env) {
    return H.capture(function fn22023(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make31438(scope));
    }, env);
  }

  // F22024
  function make22024(env) {
    return H.capture(function fn22024(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31439(scope));
    }, env);
  }

  // F22025
  function make22025(env) {
    return H.capture(function fn22025(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31440(scope));
    }, env);
  }

  // F22026
  function make22026(env) {
    return H.capture(function fn22026(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31441(scope));
    }, env);
  }

  // F22027
  function make22027(env) {
    return H.capture(function fn22027() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make31442(scope));
    }, env);
  }

  // F22028
  function make22028(env) {
    return H.capture(function fn22028(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make31443(scope));
    }, env);
  }

  // F22029
  function make22029(env) {
    return H.capture(function fn22029(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      return global_setTimeout(arg1, 0);
    }, env);
  }

  // F22030
  function make22030(env) {
    return H.capture(function fn22030(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make31444(scope));
    }, env);
  }

  // F22031
  function make22031(env) {
    return H.capture(function fn22031() {
      const scope = H.scope(env);
      scope[14] = 0;
      scope[15] = 0;
      scope[12] = 0;
      return H.generator(make31445(scope));
    }, env);
  }

  // F22032
  function make22032(env) {
    return H.capture(function fn22032() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31446(scope));
    }, env);
  }

  // F22033
  function make22033(env) {
    return H.capture(function fn22033() {
      return void 0;
    }, env);
  }

  // F22034
  function make22034(env) {
    return H.capture(function fn22034() {
      env[32] = false;
      return void 0;
    }, env);
  }

  // F22035
  function make22035(env) {
    return H.capture(function fn22035(arg1) {
      const value = env[0];
      value.resolve = arg1;
      const get_p = env.p;
      const value2 = get_p[36];
      const get_push = value2.push;
      Reflect.apply(get_push, value2, [value]);
      return void 0;
    }, env);
  }

  // F31437 · ?anon_0_
  function make31437(env) {
    return H.capture(function fn31437(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 634; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 597; continue; }
              handler = 586;
              r2 = r4;
              r1[11] = r4;
              r7 = r1[10];
              r5 = 0;
              if (r5 === r7) { block = 336; continue; }
              r5 = 1;
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 308; continue; }
              r5 = r1[8];
              r12 = r1[9];
              r5[2] = r0;
              r11 = r12[5];
              r10 = r5[2];
              r9 = r12[0];
              r7 = r12[1];
              r7 = r7[0];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r9 = r7.attachmentResource;
              r7 = r9.stateOf;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[0];
              r12 = Reflect.apply(r13, r8, [r12]);
              r14 = r12.attachmentResource;
              r13 = r14.key;
              r12 = r5[0];
              r5 = r5[1];
              r5 = Reflect.apply(r13, r14, [r12, r5]);
              r5 = Reflect.apply(r7, r9, [r5]);
              r7 = null;
              r7 = r5 == r7;
              r9 = void 0;
              if (r7) { block = 191; continue; }
              r9 = r5.failedAt;
            case 191:
              handler = 586;
              r5 = r1[8];
              r7 = r1[9];
              r9 = Reflect.apply(r11, r8, [r10, r9]);
              r5[3] = r9;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r9, r8, [r7]);
              r10 = r7.markImageInUse;
              r5 = r5[3];
              r7 = r5.status;
              r5 = "ready";
              r9 = void 0;
              if (!(r7 === r5)) { block = 264; continue; }
              r5 = r1[8];
              r5 = r5[3];
              r9 = r5.uri;
            case 264:
              handler = 586;
              r5 = r1[8];
              r7 = r1[9];
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[33];
              r7 = Reflect.apply(r7, r8, []);
              r7 = r5[3];
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 308:
              handler = 586;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 327:
              handler = 586;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 336:
              handler = 586;
              r5 = 1;
              if (r3 === r5) { block = 577; continue; }
              if (r3 === r4) { block = 558; continue; }
              r7 = env.p;
              r1[9] = r7;
              r8 = H.scope(null);
              r1[8] = r8;
              r18 = r1[0];
              r11 = r1[1];
              r17 = r1[2];
              r16 = r1[3];
              r15 = r1[4];
              r9 = r1[5];
              r14 = r1[6];
              r13 = r1[7];
              r12 = void 0;
              r8[0] = r12;
              r8[1] = r12;
              r8[2] = r12;
              r8[3] = r12;
              r10 = r7[6];
              r11 = Reflect.apply(r10, r12, [r18, r11]);
              r8[0] = r11;
              r10 = {attachmentId: null, mediaType: null, fetchBytes: null, fetchFile: null};
              r10.attachmentId = r17;
              r10.mediaType = r16;
              r10.fetchBytes = r15;
              r10.fetchFile = r9;
              r8[1] = r10;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[0];
              r7 = Reflect.apply(r8, r12, [r7]);
              r9 = r7.attachmentResource;
              r8 = r9.ensure;
              r7 = {signal: null};
              r7.signal = r14;
              r22 = r7;
              r21 = r13;
              r13 = H.spread(r22, r21);
              r23 = r9;
              r22 = r11;
              r21 = r10;
              r20 = void 0;
              r19 = r7;
              r7 = Reflect.apply(r8, r23, [r22, r21, r20, r19]);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 558:
              handler = 586;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 577:
              handler = 586;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 586:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[11] = r6;
              throw r5;
            case 597:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 632; continue; }
              if (r3 === r4) { block = 620; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 620:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 632:
              handler = -1;
              throw r0;
            case 634:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F31438 · ?anon_0_
  function make31438(env) {
    return H.capture(function fn31438(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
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
              if (r0 === r4) { block = 834; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = "ready";
              r12 = null;
              r11 = env.p;
              r10 = "base64";
              r9 = globalThis;
              r8 = "file://";
              if (r6 === r7) { block = 800; continue; }
            case 67:
              handler = 772;
              r2 = r4;
              r1[9] = r4;
              r6 = r1[8];
              if (r15 === r6) { block = 499; continue; }
              if (r5 === r6) { block = 476; continue; }
              if (r4 === r6) { block = 314; continue; }
              if (r3 === r5) { block = 305; continue; }
              if (r3 === r4) { block = 282; continue; }
              r16 = r1[5];
              r6 = r1[6];
              r18 = r6[0];
              r17 = r6[1];
              r17 = r17[0];
              r17 = Reflect.apply(r18, r14, [r17]);
              r21 = r17.attachmentResource;
              r20 = r21.seed;
              r19 = r6[6];
              r18 = r16[0];
              r17 = r16[1];
              r19 = Reflect.apply(r19, r14, [r18, r17]);
              r18 = {attachmentId: null, mediaType: null};
              r17 = r16[2];
              r18.attachmentId = r17;
              r17 = r16[3];
              r18.mediaType = r17;
              r22 = r16[5];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r8, [r22]);
              r17 = Reflect.apply(r20, r21, [r19, r18, r17]);
              r18 = r6[0];
              r17 = r6[1];
              r17 = r17[5];
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r17.markImageInUse;
              r18 = r16[5];
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r16 = Reflect.apply(r16, r8, [r18]);
              r16 = Reflect.apply(r17, r14, [r16]);
              r6 = r6[33];
              r6 = Reflect.apply(r6, r14, []);
              r1[7] = r15;
              block = 480; continue;
            case 282:
              handler = 772;
              r1[7] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 305:
              handler = 772;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 314:
              handler = 772;
              if (r3 === r5) { block = 467; continue; }
              if (r3 === r4) { block = 444; continue; }
              r6 = r1[5];
              r16 = r1[6];
              r18 = r16[0];
              r17 = r16[1];
              r17 = r17[0];
              r17 = Reflect.apply(r18, r14, [r17]);
              r21 = r17.attachmentPath;
              r26 = r6[0];
              r25 = r6[1];
              r24 = r6[2];
              r23 = r6[3];
              r27 = void 0;
              r17 = Reflect.apply(r21, r27, [r26, r25, r24, r23]);
              r6[5] = r17;
              r16 = r16[3];
              r16 = r16.default;
              r18 = r16.fs;
              r17 = r18.writeFile;
              r16 = r6[5];
              r6 = r6[4];
              r16 = Reflect.apply(r17, r18, [r16, r6, r10]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 444:
              handler = 772;
              r1[7] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 467:
              handler = 772;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 476:
              handler = 772;
              r1[7] = r15;
            case 480:
              handler = 772;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 499:
              handler = 772;
              if (r3 === r5) { block = 763; continue; }
              if (r3 === r4) { block = 744; continue; }
              r1[6] = r11;
              r17 = H.scope(null);
              r1[5] = r17;
              r19 = r1[0];
              r17[0] = r19;
              r18 = r1[1];
              r17[1] = r18;
              r16 = r1[2];
              r17[2] = r16;
              r6 = r1[3];
              r17[3] = r6;
              r6 = r1[4];
              r17[4] = r6;
              r17[5] = r14;
              if (!r16) { block = 577; continue; }
              if (r6) { block = 596; continue; }
            case 577:
              handler = 772;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 596:
              handler = 772;
              r6 = r11[8];
              r16 = Reflect.apply(r6, r14, [r19, r18, r16]);
              r17 = r16 == r12;
              r6 = void 0;
              if (r17) { block = 621; continue; }
              r6 = r16.status;
            case 621:
              handler = 772;
              if (r6 === r13) { block = 725; continue; }
              r1[7] = r5;
              r6 = r11[3];
              r6 = r6.default;
              r17 = r6.fs;
              r16 = r17.mkdir;
              r20 = r11[0];
              r6 = r11[1];
              r6 = r6[0];
              r6 = Reflect.apply(r20, r14, [r6]);
              r6 = r6.sessionDir;
              r6 = Reflect.apply(r6, r14, [r19, r18]);
              r17 = Reflect.apply(r16, r17, [r6]);
              r16 = r17.catch;
              r6 = make36378(r14);
              r16 = Reflect.apply(r16, r17, [r6]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 725:
              handler = 772;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 744:
              handler = 772;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 763:
              handler = 772;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 772:
              handler = -1;
              r6 = caught;
              r16 = r1[7];
              if (r15 === r16) { block = 791; continue; }
              r1[8] = r5;
              block = 67; continue;
            case 791:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 800:
              handler = -1;
              if (r3 === r5) { block = 832; continue; }
              if (r3 === r4) { block = 820; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 820:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 832:
              handler = -1;
              throw r0;
            case 834:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F31439 · ?anon_0_
  function make31439(env) {
    return H.capture(function fn31439(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 428; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              if (r6 === r7) { block = 394; continue; }
            case 47:
              handler = 366;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r9 === r6) { block = 252; continue; }
              if (r5 === r6) { block = 229; continue; }
              if (r4 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (!(r3 === r4)) { block = 127; continue; }
              r1[3] = r9;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 366;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 116:
              handler = 366;
              if (r3 === r5) { block = 220; continue; }
              if (r3 === r4) { block = 197; continue; }
              if (r0) { block = 133; continue; }
            case 127:
              handler = 366;
              r1[3] = r9;
              block = 233; continue;
            case 133:
              handler = 366;
              r6 = r1[1];
              r10 = r1[2];
              r10 = r10[3];
              r10 = r10.default;
              r11 = r10.fs;
              r10 = r11.unlink;
              r6 = r6[0];
              r10 = Reflect.apply(r10, r11, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 197:
              handler = 366;
              r1[3] = r9;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 220:
              handler = 366;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 229:
              handler = 366;
              r1[3] = r9;
            case 233:
              handler = 366;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 252:
              handler = 366;
              if (r3 === r5) { block = 357; continue; }
              if (r3 === r4) { block = 338; continue; }
              r1[2] = r8;
              r6 = H.scope(null);
              r1[1] = r6;
              r11 = r1[0];
              r6[0] = r11;
              r1[3] = r5;
              r6 = r8[3];
              r6 = r6.default;
              r10 = r6.fs;
              r6 = r10.exists;
              r10 = Reflect.apply(r6, r10, [r11]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 338:
              handler = 366;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 357:
              handler = 366;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 366:
              handler = -1;
              r6 = caught;
              r10 = r1[3];
              if (r9 === r10) { block = 385; continue; }
              r1[4] = r5;
              block = 47; continue;
            case 385:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 394:
              handler = -1;
              if (r3 === r5) { block = 426; continue; }
              if (r3 === r4) { block = 414; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 414:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 426:
              handler = -1;
              throw r0;
            case 428:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F31440 · ?anon_0_
  function make31440(env) {
    return H.capture(function fn31440(arg1) {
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
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 379; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 342; continue; }
              handler = 331;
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
              handler = 331;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 331;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 331;
              r5 = 1;
              if (r3 === r5) { block = 322; continue; }
              if (r3 === r4) { block = 303; continue; }
              r11 = env.p;
              r14 = r1[0];
              r15 = r11[0];
              r10 = r11[1];
              r7 = r10[0];
              r9 = void 0;
              r7 = Reflect.apply(r15, r9, [r7]);
              r17 = r7.attachmentResource;
              r16 = r17.clear;
              r7 = r10[6];
              r7 = Reflect.apply(r15, r9, [r7]);
              r7 = r7.identitySegment;
              r18 = Reflect.apply(r7, r9, [r14]);
              r7 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r8 = r8.concat;
              r13 = "/";
              r12 = "";
              r8 = Reflect.apply(r8, r12, [r18, r13]);
              r8 = Reflect.apply(r16, r17, [r8]);
              r8 = r11[12];
              r11 = r11[11];
              r11 = Reflect.apply(r11, r9, []);
              r10 = r10[6];
              r10 = Reflect.apply(r15, r9, [r10]);
              r10 = r10.identitySegment;
              r10 = Reflect.apply(r10, r9, [r14]);
              r7 = H.globalValue("HermesInternal");
              r7 = r7.concat;
              r7 = Reflect.apply(r7, r12, [r11, r13, r10]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 303:
              handler = 331;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 322:
              handler = 331;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 331:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 342:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 377; continue; }
              if (r3 === r4) { block = 365; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 365:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 377:
              handler = -1;
              throw r0;
            case 379:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F31441 · ?anon_0_
  function make31441(env) {
    return H.capture(function fn31441(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 365; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 328; continue; }
              handler = 317;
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
              handler = 317;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 317;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 317;
              r5 = 1;
              if (r3 === r5) { block = 308; continue; }
              if (r3 === r4) { block = 289; continue; }
              r8 = env.p;
              r11 = r1[0];
              r10 = r1[1];
              r12 = r8[0];
              r7 = r8[1];
              r13 = r7[0];
              r9 = void 0;
              r13 = Reflect.apply(r12, r9, [r13]);
              r15 = r13.attachmentResource;
              r14 = r15.clear;
              r13 = r7[6];
              r13 = Reflect.apply(r12, r9, [r13]);
              r13 = r13.identitySegment;
              r22 = Reflect.apply(r13, r9, [r11]);
              r13 = globalThis;
              r13 = H.globalValue("HermesInternal");
              r17 = r13.concat;
              r16 = "/";
              r23 = "";
              r21 = r16;
              r20 = r10;
              r19 = r16;
              r13 = Reflect.apply(r17, r23, [r22, r21, r20, r19]);
              r13 = Reflect.apply(r14, r15, [r13]);
              r8 = r8[12];
              r7 = r7[0];
              r7 = Reflect.apply(r12, r9, [r7]);
              r7 = r7.sessionDir;
              r7 = Reflect.apply(r7, r9, [r11, r10]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 289:
              handler = 317;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 308:
              handler = 317;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 317:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 328:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 363; continue; }
              if (r3 === r4) { block = 351; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 351:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 363:
              handler = -1;
              throw r0;
            case 365:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F31442 · ?anon_0_
  function make31442(env) {
    return H.capture(function fn31442() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 283; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 246; continue; }
              handler = 235;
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
              handler = 235;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 235;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 235;
              r5 = 1;
              if (r3 === r5) { block = 226; continue; }
              if (r3 === r4) { block = 207; continue; }
              r7 = env.p;
              r10 = r7[0];
              r8 = r7[1];
              r8 = r8[0];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r10 = r8.attachmentResource;
              r8 = r10.clearAll;
              r8 = Reflect.apply(r8, r10, []);
              r8 = r7[12];
              r7 = r7[11];
              r7 = Reflect.apply(r7, r9, []);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 207:
              handler = 235;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 226:
              handler = 235;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 235:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 246:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 281; continue; }
              if (r3 === r4) { block = 269; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 269:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 281:
              handler = -1;
              throw r0;
            case 283:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F31443 · ?anon_0_
  function make31443(env) {
    return H.capture(function fn31443(arg1) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 639; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 605; continue; }
            case 51:
              handler = 577;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r11 === r6) { block = 446; continue; }
              if (r5 === r6) { block = 423; continue; }
              if (r4 === r6) { block = 195; continue; }
              if (r3 === r5) { block = 186; continue; }
              if (r3 === r4) { block = 167; continue; }
              r13 = r1[1];
              r12 = r1[2];
              r14 = r0.reduce;
              r6 = make36380(r9);
              r6 = Reflect.apply(r14, r0, [r6, r11]);
              r6 = r13 + r6;
              r12[3] = r6;
              r6 = r1[2];
              r12 = r1[3];
              r13 = r6[4];
              r12 = r12[17];
              r12 = r13 + r12;
              r6[4] = r12;
              r12 = r6[4];
              r6 = r6[1];
              r6 = r6.length;
              if (r12 < r6) { block = 286; continue; }
              block = 259; continue;
            case 167:
              handler = 577;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 186:
              handler = 577;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 195:
              handler = 577;
              if (r3 === r5) { block = 414; continue; }
              if (r3 === r4) { block = 391; continue; }
              r6 = r1[2];
              r6[1] = r0;
              r1[4] = r11;
              r12 = make36379(r6);
              r12 = Reflect.apply(r12, r9, []);
              r6[2] = r12;
              r6[3] = r11;
              r6[4] = r11;
              r12 = r6[4];
              r6 = r6[1];
              r6 = r6.length;
              if (r12 < r6) { block = 286; continue; }
            case 259:
              handler = 577;
              r6 = r1[2];
              r12 = r6[3];
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 286:
              handler = 577;
              r6 = r1[2];
              r14 = r1[3];
              r12 = r6[3];
              r1[1] = r12;
              r13 = H.globalValue("Promise");
              r12 = r13.all;
              r17 = r6[1];
              r16 = r17.slice;
              r15 = r6[4];
              r18 = r6[4];
              r14 = r14[17];
              r14 = r18 + r14;
              r15 = Reflect.apply(r16, r17, [r15, r14]);
              r14 = r15.map;
              r6 = r6[2];
              r6 = Reflect.apply(r14, r15, [r6]);
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 391:
              handler = 577;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 414:
              handler = 577;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 423:
              handler = 577;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 446:
              handler = 577;
              if (r3 === r5) { block = 568; continue; }
              if (r3 === r4) { block = 549; continue; }
              r1[3] = r10;
              r6 = H.scope(r10);
              r1[2] = r6;
              r13 = r1[0];
              r6[0] = r13;
              r6[1] = r9;
              r6[2] = r9;
              r6[3] = r9;
              r6[4] = r9;
              r1[4] = r5;
              r6 = r10[3];
              r6 = r6.default;
              r12 = r6.fs;
              r6 = r12.ls;
              r12 = Reflect.apply(r6, r12, [r13]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 549:
              handler = 577;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 568:
              handler = 577;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 577:
              handler = -1;
              r6 = caught;
              r12 = r1[4];
              if (r11 === r12) { block = 596; continue; }
              r1[5] = r5;
              block = 51; continue;
            case 596:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 605:
              handler = -1;
              if (r3 === r5) { block = 637; continue; }
              if (r3 === r4) { block = 625; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 625:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 637:
              handler = -1;
              throw r0;
            case 639:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31444 · ?anon_0_
  function make31444(env) {
    return H.capture(function fn31444(arg1) {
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
              if (r0 === r4) { block = 314; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              if (r6 === r7) { block = 280; continue; }
            case 47:
              handler = 252;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r9 === r6) { block = 156; continue; }
              if (r5 === r6) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 97; continue; }
              r1[3] = r9;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 97:
              handler = 252;
              r1[3] = r9;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 120:
              handler = 252;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 129:
              handler = 252;
              r1[3] = r9;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r10 = [];
              r6 = {value: null, done: true};
              r6.value = r10;
              return r6;
            case 156:
              handler = 252;
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 224; continue; }
              r11 = r1[0];
              r1[3] = r5;
              r6 = r8[3];
              r6 = r6.default;
              r10 = r6.fs;
              r6 = r10.ls;
              r10 = Reflect.apply(r6, r10, [r11]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 224:
              handler = 252;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 243:
              handler = 252;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 252:
              handler = -1;
              r6 = caught;
              r10 = r1[3];
              if (r9 === r10) { block = 271; continue; }
              r1[2] = r5;
              block = 47; continue;
            case 271:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 280:
              handler = -1;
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

  // F31445 · ?anon_0_
  function make31445(env) {
    return H.capture(function fn31445() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[15];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1435; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r26 = r2;
              r7 = 3;
              r25 = 4;
              r24 = 6;
              r23 = 8;
              r5 = 1;
              r22 = 0;
              r21 = env.p;
              r20 = void 0;
              r19 = globalThis;
              r18 = "/";
              r17 = "";
              r16 = 5;
              r15 = 7;
              r14 = "iterator.next() did not return an object";
              r13 = Symbol;
              r12 = "iterator is not an object";
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r26 === r7) { block = 1401; continue; }
            case 109:
              handler = 1327;
              r2 = r4;
              r1[15] = r4;
              r26 = r1[14];
              if (r22 === r26) { block = 1189; continue; }
              if (r5 === r26) { block = 996; continue; }
              if (r4 === r26) { block = 976; continue; }
              if (r7 === r26) { block = 784; continue; }
              if (r25 === r26) { block = 764; continue; }
              if (r16 === r26) { block = 524; continue; }
              if (r24 === r26) { block = 504; continue; }
              if (r15 === r26) { block = 288; continue; }
              r33 = r1[9];
              r28 = r1[13];
              r6 = r28;
              r1[12] = r7;
              r32 = r8;
              r27 = H.method(r33, r32);
              if (r27 === r20) { block = 248; continue; }
              r26 = r1[9];
              r26 = Reflect.apply(r27, r26, [r28]);
              r33 = r26;
              r32 = r9;
              r27 = H.verify(r33, r32);
              r27 = r26.done;
              if (r27) { block = 239; continue; }
              r1[14] = r15;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r26;
            case 239:
              handler = 1327;
              r1[7] = r26;
              block = 690; continue;
            case 248:
              handler = 1327;
              r33 = r1[9];
              r32 = r10;
              r27 = H.method(r33, r32);
              if (r27 === r20) { block = 278; continue; }
              r26 = r1[9];
              r33 = Reflect.apply(r27, r26, []);
              r32 = r11;
              r26 = H.verify(r33, r32);
            case 278:
              handler = 1327;
              r33 = "yield* delegate must have a .throw() method";
              r26 = H.invalid(r33);
            case 288:
              handler = 1327;
              r1[12] = r25;
              if (r3 === r5) { block = 495; continue; }
              r1[6] = r0;
              if (r3 === r4) { block = 319; continue; }
              r1[12] = r7;
              r28 = r0;
              block = 642; continue;
            case 319:
              handler = 1327;
              r1[6] = r0;
              r1[12] = r7;
              r33 = r1[9];
              r32 = r10;
              r29 = H.method(r33, r32);
              if (r29 === r20) { block = 443; continue; }
              r27 = r1[9];
              r26 = r1[6];
              r26 = Reflect.apply(r29, r27, [r26]);
              r33 = r26;
              r32 = r11;
              r27 = H.verify(r33, r32);
              r27 = r26.done;
              if (r27) { block = 386; continue; }
              r1[14] = r15;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r26;
            case 386:
              handler = 1327;
              r27 = r26.value;
              r1[12] = r4;
              r26 = r1[4];
              H.close(r26, false);
              r1[12] = r5;
              r26 = r1[2];
              H.close(r26, false);
              r1[12] = r22;
              r26 = r1[0];
              H.close(r26, false);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r27;
              return r26;
            case 443:
              handler = 1327;
              r1[12] = r4;
              r26 = r1[4];
              H.close(r26, false);
              r1[12] = r5;
              r26 = r1[2];
              H.close(r26, false);
              r1[12] = r22;
              r26 = r1[0];
              H.close(r26, false);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 495:
              handler = 1327;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 504:
              handler = 1327;
              r26 = r1[13];
              r6 = r26;
              r1[12] = r4;
              r27 = r1[4];
              H.close(r27, true);
              throw r26;
            case 524:
              handler = 1327;
              if (r3 === r5) { block = 755; continue; }
              if (r3 === r4) { block = 714; continue; }
              r1[5] = r0;
              r27 = r0;
              r26 = H.begin(r27);
              r1[5] = r27;
              r1[4] = r26;
            case 556:
              handler = 1327;
              r27 = r1[5];
              r26 = r1[4];
              step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
              r1[4] = r26;
              if (r26 === r20) { block = 708; continue; }
              r26 = r1[10];
              r1[12] = r7;
              r26[7] = r27;
              r26 = r26[6];
              r27 = Reflect.apply(r26, r20, []);
              r26 = r13.iterator;
              r26 = r27[r26];
              r26 = Reflect.apply(r26, r27, []);
              r1[9] = r26;
              r33 = r26;
              r32 = r12;
              r27 = H.verify(r33, r32);
              r26 = r26.next;
              r1[8] = r26;
              r1[6] = r20;
              r28 = void 0;
            case 642:
              handler = 1327;
              r27 = r1[8];
              r26 = r1[9];
              r26 = Reflect.apply(r27, r26, [r28]);
              r33 = r26;
              r32 = r14;
              r27 = H.verify(r33, r32);
              r1[7] = r26;
              r27 = r26.done;
              if (r27) { block = 690; continue; }
              r1[14] = r15;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r26;
            case 690:
              handler = 1327;
              r26 = r1[7];
              r26 = r26.value;
              r1[12] = r4;
              block = 556; continue;
            case 708:
              handler = 1327;
              r1[12] = r5;
              block = 816; continue;
            case 714:
              handler = 1327;
              r1[12] = r5;
              r26 = r1[2];
              H.close(r26, false);
              r1[12] = r22;
              r26 = r1[0];
              H.close(r26, false);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 755:
              handler = 1327;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 764:
              handler = 1327;
              r26 = r1[13];
              r6 = r26;
              r1[12] = r5;
              r27 = r1[2];
              H.close(r27, true);
              throw r26;
            case 784:
              handler = 1327;
              if (r3 === r5) { block = 967; continue; }
              if (r3 === r4) { block = 937; continue; }
              r1[3] = r0;
              r27 = r0;
              r26 = H.begin(r27);
              r1[3] = r27;
              r1[2] = r26;
            case 816:
              handler = 1327;
              r27 = r1[3];
              r26 = r1[2];
              step = H.next(r26); if (step) { r28 = step.value; } else { r26 = r28 = void 0; };
              r1[2] = r26;
              if (r26 === r20) { block = 931; continue; }
              r26 = r1[10];
              r27 = r1[11];
              r1[12] = r4;
              r26[4] = r28;
              r30 = r26[3];
              r29 = r26[4];
              r28 = H.globalValue("HermesInternal");
              r28 = r28.concat;
              r28 = Reflect.apply(r28, r17, [r30, r18, r29]);
              r26[5] = r28;
              r28 = make36381(r26);
              r26[6] = r28;
              r27 = r27[25];
              r26 = r26[5];
              r27 = Reflect.apply(r27, r20, [r26]);
              r1[14] = r16;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 931:
              handler = 1327;
              r1[12] = r22;
              block = 1028; continue;
            case 937:
              handler = 1327;
              r1[12] = r22;
              r26 = r1[0];
              H.close(r26, false);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 967:
              handler = 1327;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 976:
              handler = 1327;
              r26 = r1[13];
              r6 = r26;
              r1[12] = r22;
              r27 = r1[0];
              H.close(r27, true);
              throw r26;
            case 996:
              handler = 1327;
              if (r3 === r5) { block = 1180; continue; }
              if (r3 === r4) { block = 1161; continue; }
              r1[1] = r0;
              r27 = r0;
              r26 = H.begin(r27);
              r1[1] = r27;
              r1[0] = r26;
            case 1028:
              handler = 1327;
              r27 = r1[1];
              r26 = r1[0];
              step = H.next(r26); if (step) { r28 = step.value; } else { r26 = r28 = void 0; };
              r1[0] = r26;
              if (r26 === r20) { block = 1134; continue; }
              r26 = r1[10];
              r27 = r1[11];
              r1[12] = r5;
              r26[2] = r28;
              r30 = r26[1];
              r29 = r26[2];
              r28 = H.globalValue("HermesInternal");
              r28 = r28.concat;
              r28 = Reflect.apply(r28, r17, [r30, r18, r29]);
              r26[3] = r28;
              r27 = r27[25];
              r26 = r26[3];
              r27 = Reflect.apply(r27, r20, [r26]);
              r1[14] = r7;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1134:
              handler = 1327;
              r26 = r1[10];
              r27 = r26[0];
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r27;
              return r26;
            case 1161:
              handler = 1327;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1180:
              handler = 1327;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1189:
              handler = 1327;
              if (r3 === r5) { block = 1318; continue; }
              if (r3 === r4) { block = 1299; continue; }
              r1[11] = r21;
              r26 = H.scope(r21);
              r1[10] = r26;
              r26[1] = r20;
              r26[2] = r20;
              r26[3] = r20;
              r26[4] = r20;
              r26[5] = r20;
              r26[6] = r20;
              r26[7] = r20;
              r27 = [];
              r26[0] = r27;
              r27 = r21[11];
              r27 = Reflect.apply(r27, r20, []);
              r26[1] = r27;
              r26 = r21[25];
              r27 = Reflect.apply(r26, r20, [r27]);
              r1[14] = r5;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1299:
              handler = 1327;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1318:
              handler = 1327;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1327:
              handler = -1;
              r26 = caught;
              r6 = r26;
              r1[13] = r26;
              r26 = r1[12];
              if (r22 === r26) { block = 1392; continue; }
              if (r5 === r26) { block = 1383; continue; }
              if (r4 === r26) { block = 1374; continue; }
              if (r7 === r26) { block = 1365; continue; }
              r1[14] = r23;
              block = 109; continue;
            case 1365:
              handler = -1;
              r1[14] = r24;
              block = 109; continue;
            case 1374:
              handler = -1;
              r1[14] = r25;
              block = 109; continue;
            case 1383:
              handler = -1;
              r1[14] = r4;
              block = 109; continue;
            case 1392:
              handler = -1;
              r2 = r7;
              r1[15] = r7;
              throw r6;
            case 1401:
              handler = -1;
              if (r3 === r5) { block = 1433; continue; }
              if (r3 === r4) { block = 1421; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1421:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1433:
              handler = -1;
              throw r0;
            case 1435:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[15] = r0;
              r33 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r33);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31446 · ?anon_0_
  function make31446(env) {
    return H.capture(function fn31446() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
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
              if (r0 === r4) { block = 990; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = 4;
              r10 = 5;
              r9 = globalThis;
              r8 = "file://";
              if (r15 === r7) { block = 956; continue; }
            case 63:
              handler = 908;
              r2 = r4;
              r1[7] = r4;
              r15 = r1[6];
              if (r14 === r15) { block = 802; continue; }
              if (r5 === r15) { block = 412; continue; }
              if (r4 === r15) { block = 392; continue; }
              if (r7 === r15) { block = 312; continue; }
              if (r11 === r15) { block = 156; continue; }
              if (r3 === r5) { block = 147; continue; }
              if (!(r3 === r4)) { block = 348; continue; }
              r1[5] = r14;
              r15 = r1[0];
              H.close(r15, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 147:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 156:
              handler = 908;
              if (r3 === r5) { block = 303; continue; }
              if (r3 === r4) { block = 273; continue; }
              r16 = r1[2];
              r15 = r1[3];
              r17 = r15[0];
              r15 = r15[1];
              r15 = r15[0];
              r15 = Reflect.apply(r17, r12, [r15]);
              r18 = r15.attachmentResource;
              r17 = r18.forgetByUri;
              r15 = r16[4];
              r19 = r15.path;
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r8, [r19]);
              r15 = Reflect.apply(r17, r18, [r15]);
              r17 = r16[1];
              r15 = r16[4];
              r15 = r15.size;
              r15 = r17 - r15;
              r16[1] = r15;
              r15 = r16[3];
              r15 = r15 + r5;
              r16[3] = r15;
              r1[5] = r5;
              block = 316; continue;
            case 273:
              handler = 908;
              r1[5] = r14;
              r15 = r1[0];
              H.close(r15, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 303:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 312:
              handler = 908;
              r1[5] = r5;
            case 316:
              handler = 908;
              r16 = r1[2];
              r15 = r16[3];
              if (!(r15 > r14)) { block = 348; continue; }
              r15 = r1[3];
              r17 = r16[3];
              r16 = r15[22];
              r16 = r17 % r16;
              if (r16 === r14) { block = 357; continue; }
            case 348:
              handler = 908;
              r1[5] = r14;
              block = 570; continue;
            case 357:
              handler = 908;
              r15 = r15[24];
              r16 = Reflect.apply(r15, r12, []);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 392:
              handler = 908;
              r15 = r1[4];
              r6 = r15;
              r1[5] = r14;
              r16 = r1[0];
              H.close(r16, true);
              throw r15;
            case 412:
              handler = 908;
              if (r3 === r5) { block = 793; continue; }
              if (r3 === r4) { block = 774; continue; }
              r15 = r1[2];
              r15[0] = r0;
              r15 = r15[0];
              r15 = r15.length;
              if (r15 === r14) { block = 755; continue; }
              r16 = r1[2];
              r15 = r1[3];
              r19 = r16[0];
              r18 = r19.reduce;
              r17 = make36382(r12);
              r17 = Reflect.apply(r18, r19, [r17, r14]);
              r16[1] = r17;
              r16 = r16[1];
              r15 = r15[20];
              if (r16 <= r15) { block = 736; continue; }
              r15 = r1[2];
              r18 = r15[0];
              r17 = r18.filter;
              r16 = r15.p;
              r16 = make36383(r16);
              r18 = Reflect.apply(r17, r18, [r16]);
              r17 = r18.sort;
              r16 = make36384(r12);
              r16 = Reflect.apply(r17, r18, [r16]);
              r15[2] = r16;
              r15[3] = r14;
              r15 = r15[2];
              r1[1] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[1] = r16;
              r1[0] = r15;
            case 570:
              handler = 908;
              r16 = r1[1];
              r15 = r1[0];
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r1[0] = r15;
              if (r15 === r12) { block = 717; continue; }
              r16 = r1[2];
              r15 = r1[3];
              r1[5] = r5;
              r16[4] = r17;
              r16 = r16[1];
              r15 = r15[20];
              if (r16 <= r15) { block = 706; continue; }
              r15 = r1[2];
              r16 = r1[3];
              r18 = r15[3];
              r17 = r16[23];
              if (r18 >= r17) { block = 706; continue; }
              r1[5] = r4;
              r16 = r16[3];
              r16 = r16.default;
              r17 = r16.fs;
              r16 = r17.unlink;
              r15 = r15[4];
              r15 = r15.path;
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[6] = r11;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 706:
              handler = 908;
              r1[5] = r14;
              r15 = r1[0];
              H.close(r15, false);
            case 717:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 736:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 755:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 774:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 793:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 802:
              handler = 908;
              if (r3 === r5) { block = 899; continue; }
              if (r3 === r4) { block = 880; continue; }
              r1[3] = r13;
              r15 = H.scope(r13);
              r1[2] = r15;
              r15[0] = r12;
              r15[1] = r12;
              r15[2] = r12;
              r15[3] = r12;
              r15[4] = r12;
              r15 = r13[27];
              r16 = Reflect.apply(r15, r12, []);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 880:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 899:
              handler = 908;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 908:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[4] = r15;
              r15 = r1[5];
              if (r14 === r15) { block = 947; continue; }
              if (r5 === r15) { block = 938; continue; }
              r1[6] = r7;
              block = 63; continue;
            case 938:
              handler = -1;
              r1[6] = r4;
              block = 63; continue;
            case 947:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 956:
              handler = -1;
              if (r3 === r5) { block = 988; continue; }
              if (r3 === r4) { block = 976; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 976:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 988:
              handler = -1;
              throw r0;
            case 990:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F36378
  function make36378(env) {
    return H.capture(function fn36378() {
      return void 0;
    }, env);
  }

  // F36379
  function make36379(env) {
    return H.capture(function fn36379() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38210(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38211(scope);
    }, env);
  }

  // F36380
  function make36380(env) {
    return H.capture(function fn36380(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F36381 · _loop
  function make36381(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38212(scope));
    }, env);
  }

  // F36382
  function make36382(env) {
    return H.capture(function fn36382(arg1, arg2) {
      const get_size = arg2.size;
      return arg1 + get_size;
    }, env);
  }

  // F36383
  function make36383(env) {
    return H.capture(function fn36383(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r4 = r3.at;
      r0 = 0;
      r1 = r4 > r0;
      if (r1) {
        r4 = env;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[5];
        r2 = void 0;
        r4 = Reflect.apply(r5, r2, [r4]);
        r4 = r4.isImageInUse;
        r3 = r3.path;
        r3 = Reflect.apply(r4, r2, [r3]);
        r1 = !r3;
      }
      return r1;
    }, env);
  }

  // F36384
  function make36384(env) {
    return H.capture(function fn36384(arg1, arg2) {
      const get_at = arg1.at;
      const get_at2 = arg2.at;
      return get_at - get_at2;
    }, env);
  }

  // F38210
  function make38210(env) {
    return H.capture(function fn38210(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38850(scope));
    }, env);
  }

  // F38211 · childBytes
  function make38211(env) {
    return H.capture(function childBytes(arg1) {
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

  // F38212 · _loop
  function make38212(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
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
              if (r0 === r4) { block = 844; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r15 = 0;
              r14 = env.p;
              r13 = r14.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = "/";
              r9 = "";
              r5 = 1;
              r8 = 4;
              if (r16 === r7) { block = 810; continue; }
            case 66:
              handler = 775;
              r2 = r4;
              r1[7] = r4;
              r16 = r1[6];
              if (r15 === r16) { block = 631; continue; }
              if (r5 === r16) { block = 427; continue; }
              if (r4 === r16) { block = 158; continue; }
              if (r7 === r16) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (!(r3 === r4)) { block = 306; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 129:
              handler = 775;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 138:
              handler = 775;
              r16 = r1[4];
              r6 = r16;
              r1[5] = r15;
              r17 = r1[0];
              H.close(r17, true);
              throw r16;
            case 158:
              handler = 775;
              if (r3 === r5) { block = 418; continue; }
              if (r3 === r4) { block = 399; continue; }
              r16 = r1[2];
              r16[4] = r0;
              r16 = r16[4];
              r1[1] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[1] = r17;
              r1[0] = r16;
            case 202:
              handler = 775;
              r17 = r1[1];
              r16 = r1[0];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[0] = r16;
              if (r16 === r12) { block = 269; continue; }
              r16 = r1[2];
              r1[5] = r5;
              r16[5] = r17;
              r17 = r16[5];
              if (!r17) { block = 263; continue; }
              r17 = r1[3];
              r18 = r17[0];
              r17 = r18.push;
              r16 = r16[5];
              r16 = Reflect.apply(r17, r18, [r16]);
            case 263:
              handler = 775;
              r1[5] = r15;
              block = 202; continue;
            case 269:
              handler = 775;
              r17 = r1[2];
              r16 = r1[3];
              r18 = r17[2];
              r16 = r16.p;
              r16 = r16[22];
              r17 = r17[1];
              r17 = r17.length;
              r16 = r18 + r16;
              if (r16 < r17) { block = 356; continue; }
            case 306:
              handler = 775;
              r16 = r1[2];
              r17 = r1[3];
              r18 = r16[2];
              r17 = r17.p;
              r17 = r17[22];
              r17 = r18 + r17;
              r16[2] = r17;
              r17 = r16[2];
              r16 = r16[1];
              r16 = r16.length;
              if (r17 < r16) { block = 489; continue; }
              block = 470; continue;
            case 356:
              handler = 775;
              r16 = r1[3];
              r16 = r16.p;
              r16 = r16[24];
              r17 = Reflect.apply(r16, r12, []);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 399:
              handler = 775;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 418:
              handler = 775;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 427:
              handler = 775;
              if (r3 === r5) { block = 622; continue; }
              if (r3 === r4) { block = 603; continue; }
              r16 = r1[2];
              r16[1] = r0;
              r16[2] = r15;
              r17 = r16[2];
              r16 = r16[1];
              r16 = r16.length;
              if (r17 < r16) { block = 489; continue; }
            case 470:
              handler = 775;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 489:
              handler = 775;
              r16 = r1[2];
              r17 = r1[3];
              r20 = r16[1];
              r19 = r20.slice;
              r18 = r16[2];
              r21 = r16[2];
              r17 = r17.p;
              r17 = r17[22];
              r17 = r21 + r17;
              r17 = Reflect.apply(r19, r20, [r18, r17]);
              r16[3] = r17;
              r18 = H.globalValue("Promise");
              r17 = r18.all;
              r20 = r16[3];
              r19 = r20.map;
              r16 = make38851(r16);
              r16 = Reflect.apply(r16, r12, []);
              r16 = Reflect.apply(r19, r20, [r16]);
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 603:
              handler = 775;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 622:
              handler = 775;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 631:
              handler = 775;
              if (r3 === r5) { block = 766; continue; }
              if (r3 === r4) { block = 747; continue; }
              r1[3] = r14;
              r16 = H.scope(r13);
              r1[2] = r16;
              r16[0] = r12;
              r16[1] = r12;
              r16[2] = r12;
              r16[3] = r12;
              r16[4] = r12;
              r16[5] = r12;
              r19 = r14[5];
              r18 = r14[7];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r9, [r19, r10, r18]);
              r16[0] = r17;
              r16 = r13[25];
              r17 = Reflect.apply(r16, r12, [r17]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 747:
              handler = 775;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 766:
              handler = 775;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 775:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[4] = r16;
              r16 = r1[5];
              if (r15 === r16) { block = 801; continue; }
              r1[6] = r7;
              block = 66; continue;
            case 801:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 810:
              handler = -1;
              if (r3 === r5) { block = 842; continue; }
              if (r3 === r4) { block = 830; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 830:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 842:
              handler = -1;
              throw r0;
            case 844:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38850 · ?anon_0_
  function make38850(env) {
    return H.capture(function fn38850(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 543; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = r15.p;
              r12 = globalThis;
              r11 = "/";
              r10 = "";
              r9 = r15.p.p;
              r8 = "directory";
              if (r6 === r7) { block = 509; continue; }
            case 71:
              handler = 481;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r16 === r6) { block = 334; continue; }
              if (r5 === r6) { block = 311; continue; }
              if (r3 === r5) { block = 302; continue; }
              if (r3 === r4) { block = 279; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r17 = r6[1];
              if (r17) { block = 148; continue; }
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: 0, done: true};
              return r17;
            case 148:
              handler = 481;
              r6 = r6[1];
              r6 = r6.type;
              if (r6 === r8) { block = 231; continue; }
              r6 = r1[1];
              r18 = H.globalValue("Number");
              r17 = r18.isFinite;
              r6 = r6[1];
              r6 = r6.size;
              r6 = Reflect.apply(r17, r18, [r6]);
              r17 = 0;
              if (!r6) { block = 208; continue; }
              r6 = r1[1];
              r6 = r6[1];
              r17 = r6.size;
            case 208:
              handler = 481;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 231:
              handler = 481;
              r6 = r1[1];
              r17 = r1[2];
              r17 = r17.p.p;
              r17 = r17[18];
              r6 = r6[0];
              r17 = Reflect.apply(r17, r14, [r6]);
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 279:
              handler = 481;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 302:
              handler = 481;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 311:
              handler = 481;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 334:
              handler = 481;
              if (r3 === r5) { block = 472; continue; }
              if (r3 === r4) { block = 453; continue; }
              r1[2] = r15;
              r6 = H.scope(null);
              r1[1] = r6;
              r19 = r1[0];
              r6[0] = r14;
              r6[1] = r14;
              r18 = r13[0];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r18 = Reflect.apply(r17, r10, [r18, r11, r19]);
              r6[0] = r18;
              r1[3] = r5;
              r6 = r9[3];
              r6 = r6.default;
              r17 = r6.fs;
              r6 = r17.stat;
              r17 = Reflect.apply(r6, r17, [r18]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 453:
              handler = 481;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 472:
              handler = 481;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 481:
              handler = -1;
              r6 = caught;
              r17 = r1[3];
              if (r16 === r17) { block = 500; continue; }
              r1[4] = r5;
              block = 71; continue;
            case 500:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 509:
              handler = -1;
              if (r3 === r5) { block = 541; continue; }
              if (r3 === r4) { block = 529; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 529:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 541:
              handler = -1;
              throw r0;
            case 543:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38851
  function make38851(env) {
    return H.capture(function fn38851() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make39178(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make39179(scope);
    }, env);
  }

  // F39178
  function make39178(env) {
    return H.capture(function fn39178(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make39276(scope));
    }, env);
  }

  // F39179
  function make39179(env) {
    return H.capture(function fn39179(arg1) {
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

  // F39276 · ?anon_0_
  function make39276(env) {
    return H.capture(function fn39276(arg1) {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 558; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r8 = env.p;
              r14 = void 0;
              r13 = r8.p;
              r12 = globalThis;
              r11 = "/";
              r10 = "";
              r9 = r8.p.p;
              r8 = "directory";
              if (r6 === r7) { block = 524; continue; }
            case 71:
              handler = 496;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r15 === r6) { block = 353; continue; }
              if (r5 === r6) { block = 334; continue; }
              if (r3 === r5) { block = 325; continue; }
              if (r3 === r4) { block = 302; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r16 = r6[1];
              if (!r16) { block = 283; continue; }
              r6 = r6[1];
              r6 = r6.type;
              if (r6 === r8) { block = 283; continue; }
              r6 = r1[1];
              r17 = H.globalValue("Number");
              r16 = r17.isFinite;
              r6 = r6[1];
              r6 = r6.size;
              r6 = Reflect.apply(r16, r17, [r6]);
              if (!r6) { block = 283; continue; }
              r6 = r1[1];
              r16 = {path: null, size: null, at: null};
              r17 = r6[0];
              r16.path = r17;
              r17 = r6[1];
              r17 = r17.size;
              r16.size = r17;
              r18 = H.globalValue("Number");
              r17 = r18.isFinite;
              r6 = r6[1];
              r6 = r6.lastModified;
              r17 = Reflect.apply(r17, r18, [r6]);
              r6 = 0;
              if (!r17) { block = 256; continue; }
              r17 = r1[1];
              r17 = r17[1];
              r6 = r17.lastModified;
            case 256:
              handler = 496;
              r16.at = r6;
              r1[3] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 283:
              handler = 496;
              r1[3] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 302:
              handler = 496;
              r1[3] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 325:
              handler = 496;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 334:
              handler = 496;
              r1[3] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 353:
              handler = 496;
              if (r3 === r5) { block = 487; continue; }
              if (r3 === r4) { block = 468; continue; }
              r6 = H.scope(null);
              r1[1] = r6;
              r18 = r1[0];
              r6[0] = r14;
              r6[1] = r14;
              r17 = r13[0];
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r17 = Reflect.apply(r16, r10, [r17, r11, r18]);
              r6[0] = r17;
              r1[3] = r5;
              r6 = r9[3];
              r6 = r6.default;
              r16 = r6.fs;
              r6 = r16.stat;
              r16 = Reflect.apply(r6, r16, [r17]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 468:
              handler = 496;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 487:
              handler = 496;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 496:
              handler = -1;
              r6 = caught;
              r16 = r1[3];
              if (r15 === r16) { block = 515; continue; }
              r1[2] = r5;
              block = 71; continue;
            case 515:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 524:
              handler = -1;
              if (r3 === r5) { block = 556; continue; }
              if (r3 === r4) { block = 544; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 544:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 556:
              handler = -1;
              throw r0;
            case 558:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make1238(void 0);
};
