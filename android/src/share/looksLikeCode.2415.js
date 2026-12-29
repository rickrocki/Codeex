// Metro 2415 · looksLikeCode
module.exports = function(H) {
  // F2416
  function make2416(env) {
    return H.capture(function module2415(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.looksLikeCode = make16683(scope);
      exports.looksLikeError = make16682(scope);
      exports.quotedBlock = make16687(void 0);
      exports.shareActionDraft = make16688(scope);
      exports.shareActionHintKey = make16686(void 0);
      exports.shareActionLabelKey = make16685(void 0);
      exports.shareActionsFor = make16684(scope);
      exports.sourceShareActionText = void 0;
      exports.textSelectionDraft = make16689(void 0);
      const fn_sourceShareActionText = make16690(scope);
      scope[2] = fn_sourceShareActionText;
      exports.sourceShareActionText = fn_sourceShareActionText;
      const value2 = [];
      const value3 = new RegExp("\\b(?:[A-Z][A-Za-z]*(?:Error|Exception))(?:\\b|:)", "");
      value2[0] = value3;
      const value4 = new RegExp("^\\s*(?:Traceback \\(most recent call last\\)|panic:|fatal error:|Uncaught )", "m");
      value2[1] = value4;
      const value5 = new RegExp("^\\s*at\\s+[\\w$.<>]+\\s*\\(", "m");
      value2[2] = value5;
      const value6 = new RegExp("\\.(?:java|kt|swift|m|js|ts|tsx|py|go|rs|c|cc|cpp|h):\\d+(?::\\d+)?", "");
      value2[3] = value6;
      const value7 = new RegExp("\\b(?:ENOENT|EACCES|ECONNREFUSED|ETIMEDOUT|EADDRINUSE|MODULE_NOT_FOUND)\\b", "");
      value2[4] = value7;
      const value8 = new RegExp("^\\s*(?:npm|pnpm|yarn) ERR!", "m");
      value2[5] = value8;
      const value9 = new RegExp("^(?:\\[?(?:ERROR|ERRO|FATAL)\\]?\\s)", "m");
      value2[6] = value9;
      scope[3] = value2;
      const value10 = [];
      const value11 = new RegExp("^\\s*```", "m");
      value10[0] = value11;
      const value12 = new RegExp("^\\s*(?:import|export|from|const|let|var|func|def|class|package|using|fn|impl|struct|interface|public|private|protected)\\s+\\S", "m");
      value10[1] = value12;
      const value13 = new RegExp("^\\s*(?:if|for|while|switch|return|try)\\b.*[{(]\\s*$", "m");
      value10[2] = value13;
      const value14 = new RegExp("=>|->|::", "");
      value10[3] = value14;
      scope[4] = value10;
      const value15 = new RegExp("\\.(?:js|jsx|ts|tsx|mjs|cjs|py|rb|go|rs|java|kt|kts|swift|m|mm|c|cc|cpp|h|hpp|cs|php|sh|bash|zsh|sql|vue|svelte)$", "i");
      scope[5] = value15;
      scope[6] = 4000;
      return void 0;
    }, env);
  }

  // F16682 · looksLikeError
  function make16682(env) {
    return H.capture(function looksLikeError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      if (!(r5)) {
        r5 = "";
      }
      r3 = env;
      r2 = H.scope(null);
      r4 = r5.slice;
      r1 = r3[6];
      r0 = 0;
      r5 = Reflect.apply(r4, r5, [r0, r1]);
      r2[0] = r5;
      r4 = r5.trim;
      r4 = Reflect.apply(r4, r5, []);
      if (!(r4)) {
        r1 = false;
        return r1;
      }
      r4 = r3[3];
      r3 = r4.some;
      r2 = make27217(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F16683 · looksLikeCode
  function make16683(env) {
    return H.capture(function looksLikeCode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r4 = r2.name;
            if (!r4) { block = 36; continue; }
            r6 = r3[5];
            r5 = r6.test;
            r4 = r2.name;
            r4 = Reflect.apply(r5, r6, [r4]);
            if (r4) { block = 112; continue; }
          case 36:
            r5 = r2.text;
            if (r5) { block = 48; continue; }
            r5 = "";
          case 48:
            r2 = H.scope(null);
            r4 = r5.slice;
            r1 = r3[6];
            r0 = 0;
            r5 = Reflect.apply(r4, r5, [r0, r1]);
            r2[0] = r5;
            r4 = r5.trim;
            r4 = Reflect.apply(r4, r5, []);
            if (r4) { block = 91; continue; }
            r1 = false;
            return r1;
          case 91:
            r4 = r3[4];
            r3 = r4.some;
            r2 = make27218(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
          case 112:
            r1 = true;
            return r1;
        }
      }
    }, env);
  }

  // F16684 · shareActionsFor
  function make16684(env) {
    return H.capture(function shareActionsFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arguments[1];
            r1 = void 0;
            if (!(r4 === r1)) { block = 11; continue; }
            r4 = false;
          case 11:
            r7 = arg1;
            r6 = r7.text;
            r3 = H.scope(null);
            r3[0] = r1;
            if (r6) { block = 36; continue; }
            r6 = "";
          case 36:
            r8 = env;
            r5 = r6.slice;
            r2 = r8[6];
            r0 = 0;
            r6 = Reflect.apply(r5, r6, [r0, r2]);
            r3[0] = r6;
            r5 = r6.trim;
            r6 = Reflect.apply(r5, r6, []);
            r5 = false;
            if (!r6) { block = 93; continue; }
            r9 = r8[3];
            r6 = r9.some;
            r3 = make27217(r3);
            r5 = Reflect.apply(r6, r9, [r3]);
          case 93:
            r3 = r5;
            if (r3) { block = 200; continue; }
            r6 = r7.name;
            if (!r6) { block = 131; continue; }
            r10 = r8[5];
            r9 = r10.test;
            r6 = r7.name;
            r9 = Reflect.apply(r9, r10, [r6]);
            r6 = true;
            if (r9) { block = 197; continue; }
          case 131:
            r10 = r7.text;
            if (r10) { block = 143; continue; }
            r10 = "";
          case 143:
            r7 = H.scope(null);
            r9 = r10.slice;
            r10 = Reflect.apply(r9, r10, [r0, r2]);
            r7[0] = r10;
            r9 = r10.trim;
            r9 = Reflect.apply(r9, r10, []);
            r6 = false;
            if (!r9) { block = 197; continue; }
            r9 = r8[4];
            r8 = r9.some;
            r7 = make27218(r7);
            r6 = Reflect.apply(r8, r9, [r7]);
          case 197:
            r3 = r6;
          case 200:
            if (r5) { block = 230; continue; }
            if (r3) { block = 218; continue; }
            r3 = ["ask"];
            block = 228; continue;
          case 218:
            r3 = ["fix-code", "ask"];
          case 228:
            block = 240; continue;
          case 230:
            r3 = ["explain-error", "fix-code"];
          case 240:
            if (r4) { block = 259; continue; }
            r5 = r3.push;
            r4 = "save-inbox";
            r4 = Reflect.apply(r5, r3, [r4]);
          case 259:
            return r3;
        }
      }
    }, env);
  }

  // F16685 · shareActionLabelKey
  function make16685(env) {
    return H.capture(function shareActionLabelKey(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = "explain-error";
      if (!(r1 === r0)) {
        r0 = "fix-code";
        if (!(r1 === r0)) {
          r0 = "save-inbox";
          if (!(r1 === r0)) {
            r0 = "assist.share.action.ask";
            return r0;
          }
          r0 = "assist.share.action.saveInbox";
          return r0;
        }
        r0 = "assist.share.action.fixCode";
        return r0;
      }
      r0 = "assist.share.action.explainError";
      return r0;
    }, env);
  }

  // F16686 · shareActionHintKey
  function make16686(env) {
    return H.capture(function shareActionHintKey(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = "explain-error";
      if (!(r1 === r0)) {
        r0 = "fix-code";
        if (!(r1 === r0)) {
          r0 = "save-inbox";
          if (!(r1 === r0)) {
            r0 = "assist.share.hint.ask";
            return r0;
          }
          r0 = "assist.share.hint.saveInbox";
          return r0;
        }
        r0 = "assist.share.hint.fixCode";
        return r0;
      }
      r0 = "assist.share.hint.explainError";
      return r0;
    }, env);
  }

  // F16687 · quotedBlock
  function make16687(env) {
    return H.capture(function quotedBlock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = "";
      r4 = r1;
      if (!(!(typeof r2 === "string"))) {
        r4 = r2;
      }
      if (!(r4)) {
        return r1;
      }
      r3 = r4.replace;
      r0 = void 0;
      r2 = make27219(r0);
      r1 = new RegExp("\\r\\n|\\r|\\n", "g");
      r4 = Reflect.apply(r3, r4, [r1, r2]);
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = "\n\n";
      r1 = "> ";
      r1 = Reflect.apply(r3, r1, [r4, r2]);
      return r1;
    }, env);
  }

  // F16688 · shareActionDraft
  function make16688(env) {
    return H.capture(function shareActionDraft(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = arguments[2];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = env;
        r3 = r1[2];
      }
      r1 = arguments[3];
      if (!(!(r1 === r0))) {
        r1 = "";
      }
      r6 = arg1;
      r2 = "save-inbox";
      if (!(r6 === r2)) {
        r2 = "assist.share.prompt.explainError";
        r4 = "explain-error";
        if (!(r6 === r4)) {
          r4 = "assist.share.prompt.ask";
          r5 = "fix-code";
          if (!(!(r6 === r5))) {
            r4 = "assist.share.prompt.fixCode";
          }
          r2 = r4;
        }
        r4 = arg2;
        r5 = Reflect.apply(r3, r0, [r2]);
        r3 = r4.text;
        r6 = "";
        r2 = r6;
        if (!(!(typeof r3 === "string"))) {
          r2 = r4.text;
        }
        r3 = r2.trim;
        r3 = Reflect.apply(r3, r2, []);
        if (!(r3)) {
          r7 = r4.name;
          r3 = r6;
          if (!(!(typeof r7 === "string"))) {
            r3 = r4.name;
          }
          r2 = r3;
        }
        r8 = r6;
        if (!(!(typeof r2 === "string"))) {
          r8 = r2;
        }
        r4 = r6;
        if (r8) {
          r7 = r8.replace;
          r3 = make27219(r0);
          r2 = new RegExp("\\r\\n|\\r|\\n", "g");
          r8 = Reflect.apply(r7, r8, [r2, r3]);
          r2 = globalThis;
          r2 = H.globalValue("HermesInternal");
          r7 = r2.concat;
          r3 = "\n\n";
          r2 = "> ";
          r4 = Reflect.apply(r7, r2, [r8, r3]);
        }
        r2 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r3 = r3.concat;
        r7 = "\n\n";
        r5 = Reflect.apply(r3, r6, [r5, r7, r4]);
        r4 = r6;
        if (!(!(typeof r1 === "string"))) {
          r4 = r1;
        }
        r1 = r5;
        if (r4) {
          r3 = r4.endsWith;
          r8 = Reflect.apply(r3, r4, [r7]);
          r3 = r6;
          if (!(r8)) {
            r9 = r4.endsWith;
            r8 = "\n";
            r9 = Reflect.apply(r9, r4, [r8]);
            if (r9) {
              r7 = r8;
            }
            r3 = r7;
          }
          r2 = H.globalValue("HermesInternal");
          r2 = r2.concat;
          r1 = Reflect.apply(r2, r6, [r4, r3, r5]);
        }
        return r1;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F16689 · textSelectionDraft
  function make16689(env) {
    return H.capture(function textSelectionDraft(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = "";
      }
      r4 = arg1;
      r7 = "";
      r3 = r7;
      if (!(!(typeof r4 === "string"))) {
        r3 = r4;
      }
      r4 = r3.trim;
      r4 = Reflect.apply(r4, r3, []);
      if (!(r4)) {
        r1 = null;
        return r1;
      }
      r8 = r7;
      if (!(!(typeof r3 === "string"))) {
        r8 = r3;
      }
      r6 = r7;
      if (r8) {
        r5 = r8.replace;
        r4 = make27219(r0);
        r3 = new RegExp("\\r\\n|\\r|\\n", "g");
        r8 = Reflect.apply(r5, r8, [r3, r4]);
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r4 = "\n\n";
        r3 = "> ";
        r6 = Reflect.apply(r5, r3, [r8, r4]);
      }
      r5 = r7;
      if (!(!(typeof r2 === "string"))) {
        r5 = r2;
      }
      r3 = r6;
      if (r5) {
        r4 = r5.endsWith;
        r2 = "\n\n";
        r8 = Reflect.apply(r4, r5, [r2]);
        r4 = r7;
        if (!(r8)) {
          r9 = r5.endsWith;
          r8 = "\n";
          r9 = Reflect.apply(r9, r5, [r8]);
          if (r9) {
            r2 = r8;
          }
          r4 = r2;
        }
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r2 = r2.concat;
        r3 = Reflect.apply(r2, r7, [r5, r4, r6]);
      }
      r2 = {text: null, caret: null};
      r2.text = r3;
      r3 = r3.length;
      r2.caret = r3;
      return r2;
    }, env);
  }

  // F16690 · sourceShareActionText
  function make16690(env) {
    return H.capture(function sourceShareActionText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F27217
  function make27217(env) {
    return H.capture(function fn27217(arg1) {
      const get_test = arg1.test;
      const value = env[0];
      return Reflect.apply(get_test, arg1, [value]);
    }, env);
  }

  // F27218
  function make27218(env) {
    return H.capture(function fn27218(arg1) {
      const get_test = arg1.test;
      const value = env[0];
      return Reflect.apply(get_test, arg1, [value]);
    }, env);
  }

  // F27219
  function make27219(env) {
    return H.capture(function fn27219(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "> "]);
    }, env);
  }

  return make2416(void 0);
};
