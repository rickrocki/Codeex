// Metro 2720 · localActionNames
module.exports = function(H) {
  // F2721
  function make2721(env) {
    return H.capture(function module2720(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LOCAL_ACTION_TEXT_LIMIT = void 0;
      exports.localActionNames = make18105(scope);
      exports.runLocalAction = make18106(scope);
      exports.LOCAL_ACTION_TEXT_LIMIT = 8000;
      scope[2] = 8000;
      scope[3] = make18107(void 0);
      const global_Object2 = H.globalValue("Object");
      const get_freeze = global_Object2.freeze;
      const value2 = {"chat.draft": null, "chat.draft.read": null, "chat.draft.write": null};
      const fn_chatDraft = make18102(scope);
      value2["chat.draft"] = fn_chatDraft;
      const fn_currentDraftRead = make18103(scope);
      value2["chat.draft.read"] = fn_currentDraftRead;
      const fn_currentDraftWrite = make18104(scope);
      value2["chat.draft.write"] = fn_currentDraftWrite;
      const value3 = Reflect.apply(get_freeze, global_Object2, [value2]);
      scope[4] = value3;
      return void 0;
    }, env);
  }

  // F18102 · chatDraft
  function make18102(env) {
    return H.capture(function chatDraft(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = r3[3];
      if (!(typeof r4 === "function")) {
        r10 = "Trying to call a non-function";
        r4 = H.invalid(r10);
      }
      r6 = arg1;
      r1 = typeof r6 === "object";
      if (!(!(typeof r6 === "object"))) {
        r2 = null;
        r1 = r6 !== r2;
      }
      if (r1) {
        r4 = globalThis;
        r5 = H.globalValue("Array");
        r4 = r5.isArray;
        r4 = Reflect.apply(r4, r5, [r6]);
        r1 = !r4;
      }
      r2 = null;
      r5 = null;
      if (r1) {
        r8 = r6.text;
        r4 = "";
        r7 = r4;
        if (!(!(typeof r8 === "string"))) {
          r7 = r6.text;
        }
        r6 = r7.trim;
        r6 = Reflect.apply(r6, r7, []);
        r5 = null;
        if (!(r6 === r4)) {
          r4 = r6.slice;
          r1 = r3[2];
          r0 = 0;
          r5 = Reflect.apply(r4, r6, [r0, r1]);
        }
      }
      if (!(r5 === r2)) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[1];
        r2 = void 0;
        r3 = Reflect.apply(r4, r2, [r3]);
        r4 = r3.requestNewChatDraft;
        r3 = {text: null, attachments: null};
        r3.text = r5;
        r5 = [];
        r3.attachments = r5;
        r3 = Reflect.apply(r4, r2, [r3]);
        r3 = {ok: true, result: null};
        r4 = {opened: "new-chat"};
        r3.result = r4;
        return r3;
      }
      r3 = {ok: false, code: "action-bad-params", message: "missing text"};
      return r3;
    }, env);
  }

  // F18103 · currentDraftRead
  function make18103(env) {
    return H.capture(function currentDraftRead(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg2;
      r1 = null;
      r2 = r5 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5.sessionId;
      }
      r3 = "";
      r7 = r3;
      if (!(!(typeof r4 === "string"))) {
        r6 = r5.sessionId;
        r4 = r6.trim;
        r7 = Reflect.apply(r4, r6, []);
      }
      r1 = r5 == r1;
      r6 = void 0;
      if (!(r1)) {
        r6 = r5.deviceId;
      }
      r4 = r3;
      if (!(!(typeof r6 === "string"))) {
        r6 = r5.deviceId;
        r5 = r6.trim;
        r4 = Reflect.apply(r5, r6, []);
      }
      r5 = env;
      r6 = r3;
      if (r7) {
        r6 = r3;
        if (r4) {
          r8 = r5[0];
          r3 = r5[1];
          r3 = r3[0];
          r3 = Reflect.apply(r8, r0, [r3]);
          r3 = r3.draftKeyOf;
          r6 = Reflect.apply(r3, r0, [r4, r7]);
        }
      }
      if (!(r6)) {
        r3 = {ok: false, code: "action-no-conversation", message: "no current conversation"};
        return r3;
      }
      r3 = {ok: true, result: null};
      r4 = {text: null};
      r7 = r5[0];
      r5 = r5[1];
      r5 = r5[0];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = r5.draftTextOf;
      r5 = Reflect.apply(r5, r0, [r6]);
      r4.text = r5;
      r3.result = r4;
      return r3;
    }, env);
  }

  // F18104 · currentDraftWrite
  function make18104(env) {
    return H.capture(function currentDraftWrite(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = arg2;
      r3 = null;
      r1 = r5 == r3;
      r2 = void 0;
      r6 = void 0;
      if (!(r1)) {
        r6 = r5.sessionId;
      }
      r10 = "";
      r9 = r10;
      if (!(!(typeof r6 === "string"))) {
        r7 = r5.sessionId;
        r6 = r7.trim;
        r9 = Reflect.apply(r6, r7, []);
      }
      r1 = r5 == r3;
      r6 = void 0;
      if (!(r1)) {
        r6 = r5.deviceId;
      }
      r8 = r10;
      if (!(!(typeof r6 === "string"))) {
        r6 = r5.deviceId;
        r5 = r6.trim;
        r8 = Reflect.apply(r5, r6, []);
      }
      r5 = env;
      r7 = r10;
      if (r9) {
        r7 = r10;
        if (r8) {
          r11 = r5[0];
          r6 = r5[1];
          r6 = r6[0];
          r6 = Reflect.apply(r11, r2, [r6]);
          r6 = r6.draftKeyOf;
          r7 = Reflect.apply(r6, r2, [r8, r9]);
        }
      }
      if (!(r7)) {
        r6 = {ok: false, code: "action-no-conversation", message: "no current conversation"};
        return r6;
      }
      r6 = r5[3];
      if (!(typeof r6 === "function")) {
        r13 = "Trying to call a non-function";
        r6 = H.invalid(r13);
      }
      r8 = arg1;
      r1 = typeof r8 === "object";
      if (!(!(typeof r8 === "object"))) {
        r1 = r8 !== r3;
      }
      if (r1) {
        r6 = globalThis;
        r9 = H.globalValue("Array");
        r6 = r9.isArray;
        r6 = Reflect.apply(r6, r9, [r8]);
        r1 = !r6;
      }
      r6 = r10;
      if (r1) {
        r9 = r8.text;
        r6 = r10;
        if (!(!(typeof r9 === "string"))) {
          r6 = r8.text;
        }
      }
      r8 = r6.trim;
      r8 = Reflect.apply(r8, r6, []);
      r9 = r6;
      r6 = null;
      if (!(r8 === r10)) {
        r8 = r9.slice;
        r1 = r5[2];
        r0 = 0;
        r6 = Reflect.apply(r8, r9, [r0, r1]);
      }
      if (!(r6 === r3)) {
        r8 = r5[0];
        r5 = r5[1];
        r5 = r5[0];
        r5 = Reflect.apply(r8, r2, [r5]);
        r5 = r5.writeDraft;
        r5 = Reflect.apply(r5, r2, [r7, r6]);
        r5 = {ok: true, result: null};
        r6 = {updated: true};
        r5.result = r6;
        return r5;
      }
      r5 = {ok: false, code: "action-bad-params", message: "missing text"};
      return r5;
    }, env);
  }

  // F18105 · localActionNames
  function make18105(env) {
    return H.capture(function localActionNames() {
      const global_Object = H.globalValue("Object");
      const get_keys = global_Object.keys;
      const value = env[4];
      return Reflect.apply(get_keys, global_Object, [value]);
    }, env);
  }

  // F18106 · runLocalAction
  function make18106(env) {
    return H.capture(function runLocalAction(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              if (!(typeof r1 === "string")) { block = 130; continue; }
              r0 = "";
              if (r1 === r0) { block = 130; continue; }
              r0 = env;
              r0 = r0[4];
              r3 = r0[r1];
              if (!(typeof r3 === "function")) { block = 126; continue; }
              handler = 54;
              r2 = arg2;
              r1 = arg3;
              r0 = void 0;
              r0 = Reflect.apply(r3, r0, [r2, r1]);
              handler = -1;
              return r0;
            case 54:
              handler = -1;
              r0 = caught;
              r1 = globalThis;
              r3 = H.globalValue("String");
              r4 = null;
              r5 = r0 == r4;
              r2 = void 0;
              r1 = void 0;
              if (r5) { block = 82; continue; }
              r1 = r0.message;
            case 82:
              handler = -1;
              if (!(r1 == r4)) { block = 89; continue; }
              r1 = r0;
            case 89:
              handler = -1;
              r0 = {ok: false, code: "action-failed", message: null};
              r4 = Reflect.apply(r3, r2, [r1]);
              r3 = r4.slice;
              r2 = 200;
              r1 = 0;
              r1 = Reflect.apply(r3, r4, [r1, r2]);
              r0.message = r1;
              return r0;
            case 126:
              handler = -1;
              r0 = null;
              return r0;
            case 130:
              handler = -1;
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

  // F18107 · isRecord
  function make18107(env) {
    return H.capture(function isRecord(arg1) {
    }, env);
  }

  return make2721(void 0);
};
