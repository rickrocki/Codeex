// Metro 611 · LocalizedError
module.exports = function(H) {
  // F612
  function make612(env) {
    return H.capture(function module611(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = H.scope(env);
      r1 = metroRequire;
      r2[0] = r1;
      r4 = exports;
      r1 = dependencies;
      r2[1] = r1;
      r1 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r7, [r4, r5, r3]);
      r0 = void 0;
      r4.CredentialStoreError = r0;
      r4.LocalizedError = r0;
      r3 = make5846(r2);
      r4.errMsg = r3;
      r3 = make5847(r2);
      r4.failureText = r3;
      r3 = make5848(r2);
      r4.formatDirectoryError = r3;
      r3 = make5850(r2);
      r4.formatTurnFailure = r3;
      r3 = make5844(r2);
      r4.looksChinese = r3;
      r3 = make5845(r2);
      r4.nativeErrorCode = r3;
      r4.sourceErrorText = r0;
      r3 = make5849(r2);
      r4.turnFailureTitle = r3;
      r3 = make5851(r2);
      r2[2] = r3;
      r4.sourceErrorText = r3;
      r5 = H.globalValue("Error");
      r5 = H.derived(make5852(r2), r5); r3 = r5.prototype;
      r2[7] = r5;
      r2[3] = r5;
      r4.LocalizedError = r5;
      r3 = H.derived(make5853(r2), r5);
      r2[8] = r3;
      r4.CredentialStoreError = r3;
      r3 = new RegExp("[\\u3400-\\u9fff]", "");
      r2[4] = r3;
      r3 = new RegExp("^([a-z][a-z0-9._-]*): ", "");
      r2[5] = r3;
      r4 = H.globalValue("Map");
      r1 = [];
      r3 = ["CONTENT_REFUSED", "modelSearch.contentRefused"];
      r1[0] = r3;
      r3 = ["AUTH", "misc.errors.code.auth"];
      r1[1] = r3;
      r3 = ["ACCOUNT_SIGNED_OUT", "misc.errors.code.accountSignedOut"];
      r1[2] = r3;
      r3 = ["ACCOUNT_SIGN_IN_REQUIRED", "misc.errors.code.accountSignInRequired"];
      r1[3] = r3;
      r3 = ["INTERRUPTED", "misc.errors.code.interrupted"];
      r1[4] = r3;
      r3 = ["QUOTA", "misc.errors.code.quota"];
      r1[5] = r3;
      r3 = ["ACCOUNT_QUOTA", "misc.errors.code.quota"];
      r1[6] = r3;
      r3 = ["ATTACHMENT_NOT_FOUND", "misc.errors.code.attachmentNotFound"];
      r1[7] = r3;
      r3 = ["ATTACHMENT_CORRUPT", "misc.errors.code.attachmentCorrupt"];
      r1[8] = r3;
      r3 = ["ATTACHMENT_READ_FAILED", "misc.errors.code.attachmentReadFailed"];
      r1[9] = r3;
      r3 = ["INVALID_IMAGE", "misc.errors.code.invalidImage"];
      r1[10] = r3;
      r3 = ["IMAGE_TOO_LARGE", "misc.errors.code.imageTooLarge"];
      r1[11] = r3;
      r3 = void 0;
      r11 = r3;
      r10 = r1;
      r1 = Reflect.construct(r4, [r10]);
      r1 = H.isObject(r1) ? r1 : r3;
      r2[6] = r1;
      return r0;
    }, env);
  }

  // F5844 · looksChinese
  function make5844(env) {
    return H.capture(function looksChinese(arg1) {
      const value = env[4];
      const get_test = value.test;
      return Reflect.apply(get_test, value, [arg1]);
    }, env);
  }

  // F5845 · nativeErrorCode
  function make5845(env) {
    return H.capture(function nativeErrorCode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (!r3) { block = 85; continue; }
            if (!(typeof r3 === "object")) { block = 85; continue; }
            r2 = r3.code;
            if (!(typeof r2 === "string")) { block = 38; continue; }
            r4 = r2.length;
            r0 = 0;
            if (r4 > r0) { block = 83; continue; }
          case 38:
            r5 = r3.message;
            if (!(typeof r5 === "string")) { block = 79; continue; }
            r3 = env;
            r4 = r3[5];
            r3 = r4.exec;
            r4 = Reflect.apply(r3, r4, [r5]);
            r3 = void 0;
            if (!r4) { block = 77; continue; }
            r3 = r4[1];
          case 77:
            return r3;
          case 79:
            r1 = void 0;
            return r1;
          case 83:
            return r2;
          case 85:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F5846 · errMsg
  function make5846(env) {
    return H.capture(function errMsg(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arguments[1];
            r0 = void 0;
            if (!(r4 === r0)) { block = 16; continue; }
            r4 = r2[2];
          case 16:
            r3 = arg1;
            r2 = r2[3];
            r1 = r3 instanceof r2;
            if (r1) { block = 87; continue; }
            if (!r3) { block = 65; continue; }
            if (!(typeof r3 === "object")) { block = 65; continue; }
            r2 = "message";
            r1 = r2 in r3;
            if (!r1) { block = 65; continue; }
            r2 = r3.message;
            if (typeof r2 === "string") { block = 80; continue; }
          case 65:
            r2 = globalThis;
            r2 = H.globalValue("String");
            r2 = Reflect.apply(r2, r0, [r3]);
            block = 85; continue;
          case 80:
            r2 = r3.message;
          case 85:
            return r2;
          case 87:
            r5 = r3.i18nKey;
            r2 = r3.i18nParams;
            r7 = Reflect.apply(r4, r0, [r5, r2]);
            r5 = r3.requestAction;
            r2 = r7;
            if (!r5) { block = 158; continue; }
            r3 = r3.requestAction;
            r6 = Reflect.apply(r4, r0, [r3]);
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r4 = "：";
            r3 = "";
            r2 = Reflect.apply(r5, r3, [r6, r4, r7]);
          case 158:
            return r2;
        }
      }
    }, env);
  }

  // F5847 · failureText
  function make5847(env) {
    return H.capture(function failureText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arguments[1];
            r0 = void 0;
            if (!(r5 === r0)) { block = 16; continue; }
            r5 = r3[2];
          case 16:
            r8 = r5;
            if (!(r8 === r0)) { block = 27; continue; }
            r8 = r3[2];
          case 27:
            r7 = arg1;
            r2 = r3[3];
            r1 = r7 instanceof r2;
            if (r1) { block = 98; continue; }
            if (!r7) { block = 76; continue; }
            if (!(typeof r7 === "object")) { block = 76; continue; }
            r2 = "message";
            r1 = r2 in r7;
            if (!r1) { block = 76; continue; }
            r2 = r7.message;
            if (typeof r2 === "string") { block = 91; continue; }
          case 76:
            r2 = globalThis;
            r2 = H.globalValue("String");
            r2 = Reflect.apply(r2, r0, [r7]);
            block = 96; continue;
          case 91:
            r2 = r7.message;
          case 96:
            block = 172; continue;
          case 98:
            r6 = r7.i18nKey;
            r4 = r7.i18nParams;
            r11 = Reflect.apply(r8, r0, [r6, r4]);
            r6 = r7.requestAction;
            r4 = r11;
            if (!r6) { block = 169; continue; }
            r6 = r7.requestAction;
            r10 = Reflect.apply(r8, r0, [r6]);
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r8 = "：";
            r6 = "";
            r4 = Reflect.apply(r9, r6, [r10, r8, r11]);
          case 169:
            r2 = r4;
          case 172:
            r6 = r3[0];
            r3 = r3[1];
            r4 = r3[7];
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.failureCauseOf;
            r4 = Reflect.apply(r4, r0, [r7]);
            r1 = null;
            if (r4 === r1) { block = 290; continue; }
            r7 = "network";
            if (r4 === r7) { block = 290; continue; }
            r7 = "host-stuck";
            if (r4 === r7) { block = 290; continue; }
            r3 = r3[7];
            r3 = Reflect.apply(r6, r0, [r3]);
            r3 = r3.failureCauseKeys;
            r4 = Reflect.apply(r3, r0, [r4]);
            r3 = r2;
            if (!r4) { block = 288; continue; }
            r4 = r4.action;
            r7 = Reflect.apply(r5, r0, [r4]);
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r5 = "\n";
            r4 = "";
            r3 = Reflect.apply(r6, r4, [r2, r5, r7]);
          case 288:
            return r3;
          case 290:
            return r2;
        }
      }
    }, env);
  }

  // F5848 · formatDirectoryError
  function make5848(env) {
    return H.capture(function formatDirectoryError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r2 = env;
        r3 = r2[2];
      }
      r5 = arg1;
      r1 = null;
      r1 = r5 == r1;
      r2 = "";
      if (!(r1)) {
        r4 = globalThis;
        r6 = H.globalValue("Error");
        r1 = r5 instanceof r6;
        if (!(r1)) {
          r4 = H.globalValue("String");
          r4 = Reflect.apply(r4, r0, [r5]);
        } else {
          r4 = r5.message;
        }
        r2 = r4;
      }
      r4 = r2.toLowerCase;
      r6 = Reflect.apply(r4, r2, []);
      r5 = r6.includes;
      r4 = "timeout";
      r4 = Reflect.apply(r5, r6, [r4]);
      if (!(r4)) {
        r5 = r6.includes;
        r4 = "timed out";
        r4 = Reflect.apply(r5, r6, [r4]);
        if (!(r4)) {
          r5 = r6.includes;
          r4 = "permission";
          r4 = Reflect.apply(r5, r6, [r4]);
          if (!(r4)) {
            r5 = r6.includes;
            r4 = "forbidden";
            r4 = Reflect.apply(r5, r6, [r4]);
            if (!(r4)) {
              r5 = r6.includes;
              r4 = "权限";
              r4 = Reflect.apply(r5, r6, [r4]);
              if (!(r4)) {
                r5 = r6.includes;
                r4 = "not found";
                r4 = Reflect.apply(r5, r6, [r4]);
                if (!(r4)) {
                  r5 = r6.includes;
                  r4 = "不存在";
                  r4 = Reflect.apply(r5, r6, [r4]);
                  if (!(r4)) {
                    r5 = r6.includes;
                    r4 = "browse capability";
                    r4 = Reflect.apply(r5, r6, [r4]);
                    if (!(r4)) {
                      r5 = r6.includes;
                      r4 = "directory-picker-unavailable";
                      r4 = Reflect.apply(r5, r6, [r4]);
                      if (!(r4)) {
                        r5 = r6.includes;
                        r4 = "already exists";
                        r4 = Reflect.apply(r5, r6, [r4]);
                        if (!(r4)) {
                          r5 = r6.includes;
                          r4 = "已存在";
                          r4 = Reflect.apply(r5, r6, [r4]);
                          if (!(r4)) {
                            if (!(r2)) {
                              r4 = "misc.errors.directory.generic";
                              r2 = Reflect.apply(r3, r0, [r4]);
                            }
                            return r2;
                          }
                        }
                        r2 = "misc.errors.directory.exists";
                        r2 = Reflect.apply(r3, r0, [r2]);
                        return r2;
                      }
                    }
                    r2 = "misc.errors.directory.browseCapability";
                    r2 = Reflect.apply(r3, r0, [r2]);
                    return r2;
                  }
                }
                r2 = "misc.errors.directory.notFound";
                r2 = Reflect.apply(r3, r0, [r2]);
                return r2;
              }
            }
          }
          r2 = "misc.errors.directory.permission";
          r2 = Reflect.apply(r3, r0, [r2]);
          return r2;
        }
      }
      r2 = "misc.errors.directory.timeout";
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F5849 · turnFailureTitle
  function make5849(env) {
    return H.capture(function turnFailureTitle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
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
            r2 = arg1;
            r1 = "ACCOUNT_SIGNED_OUT";
            if (r2 === r1) { block = 50; continue; }
            r1 = "INTERRUPTED";
            if (r2 === r1) { block = 50; continue; }
            r1 = "misc.errors.title.turnFailed";
            r1 = Reflect.apply(r3, r0, [r1]);
            block = 59; continue;
          case 50:
            r2 = "misc.errors.title.stopped";
            r1 = Reflect.apply(r3, r0, [r2]);
          case 59:
            return r1;
        }
      }
    }, env);
  }

  // F5850 · formatTurnFailure
  function make5850(env) {
    return H.capture(function formatTurnFailure(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arguments[2];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r1[2];
      }
      r5 = arg2;
      r2 = void 0;
      if (!(r5 === r0)) {
        r4 = r1[6];
        r1 = r4.get;
        r2 = Reflect.apply(r1, r4, [r5]);
      }
      r1 = void 0;
      if (!(r2 === r1)) {
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = arg1;
      }
      if (!(!(r1 == r0))) {
        r1 = "";
      }
      return r1;
    }, env);
  }

  // F5851 · sourceErrorText
  function make5851(env) {
    return H.capture(function sourceErrorText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r5 = arg1;
            r6 = r1[0];
            r1 = r1[1];
            r2 = r1[5];
            r0 = void 0;
            r2 = Reflect.apply(r6, r0, [r2]);
            r4 = r2.translate;
            r3 = r5.startsWith;
            r2 = "modelSearch.";
            r2 = Reflect.apply(r3, r5, [r2]);
            if (r2) { block = 163; continue; }
            r3 = r5.startsWith;
            r2 = "nativeErr.";
            r2 = Reflect.apply(r3, r5, [r2]);
            if (r2) { block = 147; continue; }
            r3 = r5.startsWith;
            r2 = "err.";
            r2 = Reflect.apply(r3, r5, [r2]);
            if (r2) { block = 131; continue; }
            r3 = r5.startsWith;
            r2 = "git.";
            r2 = Reflect.apply(r3, r5, [r2]);
            if (r2) { block = 115; continue; }
            r2 = r1[4];
            r2 = Reflect.apply(r6, r0, [r2]);
            r3 = r2.MESSAGES;
            block = 177; continue;
          case 115:
            r2 = r1[3];
            r2 = Reflect.apply(r6, r0, [r2]);
            r3 = r2.MESSAGES;
            block = 177; continue;
          case 131:
            r2 = r1[2];
            r2 = Reflect.apply(r6, r0, [r2]);
            r3 = r2.MESSAGES;
            block = 177; continue;
          case 147:
            r2 = r1[1];
            r2 = Reflect.apply(r6, r0, [r2]);
            r3 = r2.MESSAGES;
            block = 177; continue;
          case 163:
            r2 = r1[0];
            r2 = Reflect.apply(r6, r0, [r2]);
            r3 = r2.MESSAGES;
          case 177:
            r7 = arg2;
            r1 = r1[6];
            r1 = Reflect.apply(r6, r0, [r1]);
            r9 = r1.SOURCE_LANGUAGE;
            r11 = void 0;
            r10 = r3;
            r8 = r5;
            r1 = Reflect.apply(r4, r11, [r10, r9, r8, r7]);
            return r1;
        }
      }
    }, env);
  }

  // F5852 · LocalizedError
  function make5852(env) {
    return H.capture(function LocalizedError(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[7];
      const value2 = H.proto(value);
      const value3 = env[2];
      const value4 = value3(arg1, arg2);
      const value5 = Reflect.construct(value2, [value4], get_target);
      const value6 = H.isObject(value5) ? value5 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value6.name = "LocalizedError";
      value6.i18nKey = arg1;
      value6.i18nParams = arg2;
      return value6;
    }, env);
  }

  // F5853 · CredentialStoreError
  function make5853(env) {
    return H.capture(function CredentialStoreError() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arguments[0];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = "misc.credential.saveFailed";
      }
      r1 = env;
      r3 = new.target;
      r1 = r1[8];
      r1 = H.proto(r1);
      r2 = void 0;
      r6 = r2;
      r5 = r4;
      r1 = Reflect.construct(r1, [r5], r3);
      r1 = H.isObject(r1) ? r1 : r2;
      r2 = H.EMPTY;
      if (r2 !== H.EMPTY) H.invalid('Repeated super call');
      r2 = "CredentialStoreError";
      r1.name = r2;
      return r1;
    }, env);
  }

  return make612(void 0);
};
