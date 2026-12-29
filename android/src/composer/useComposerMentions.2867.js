// Metro 2867 · useComposerMentions
module.exports = function(H) {
  // F2868
  function make2868(env) {
    return H.capture(function module2867(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useComposerMentions = make18591(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18591 · useComposerMentions
  function make18591(env) {
    return H.capture(function useComposerMentions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = H.scope(env);
            r7 = arg1;
            r6 = r7.input;
            r4[0] = r6;
            r3 = r7.onChangeInput;
            r4[1] = r3;
            r3 = r7.onMentionQuery;
            r4[2] = r3;
            r11 = r7.mentionResult;
            r1 = void 0;
            r4[3] = r1;
            r8 = r5[2];
            r9 = r8.useMemo;
            r7 = [];
            r7[0] = r6;
            r6 = make29385(r4);
            r7 = Reflect.apply(r9, r1, [r6, r7]);
            r4[3] = r7;
            r10 = "";
            if (!r7) { block = 131; continue; }
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[1];
            r5 = Reflect.apply(r6, r1, [r5]);
            r9 = r5.mentionQueryKey;
            r6 = r7.query;
            r5 = r7.quoted;
            r10 = Reflect.apply(r9, r1, [r6, r5]);
          case 131:
            if (!r11) { block = 143; continue; }
            r5 = r11.key;
            if (r5 === r10) { block = 149; continue; }
          case 143:
            r6 = [];
            block = 155; continue;
          case 149:
            r6 = r11.rows;
          case 155:
            r5 = void 0;
            if (!r11) { block = 176; continue; }
            r9 = r11.key;
            r5 = void 0;
            if (!(r9 === r10)) { block = 176; continue; }
            r5 = r11.error;
          case 176:
            r0 = !r7;
            r0 = !r0;
            if (!r0) { block = 191; continue; }
            r2 = !r3;
            r0 = !r2;
          case 191:
            if (!r0) { block = 212; continue; }
            r9 = r11;
            if (!r9) { block = 209; continue; }
            r11 = r11.key;
            r9 = r11 === r10;
          case 209:
            r0 = !r9;
          case 212:
            r9 = r8.useEffect;
            r8 = [];
            r8[0] = r10;
            r8[1] = r3;
            r3 = make29386(r4);
            r3 = Reflect.apply(r9, r1, [r3, r8]);
            r3 = {token: null, rows: null, error: null, loading: null, choose: null};
            r3.token = r7;
            r3.rows = r6;
            r3.error = r5;
            r3.loading = r0;
            r4 = make29387(r4);
            r3.choose = r4;
            return r3;
        }
      }
    }, env);
  }

  // F29385
  function make29385(env) {
    return H.capture(function fn29385() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_activeMentionToken = value4.activeMentionToken;
      const value5 = env[0];
      return get_activeMentionToken(value5);
    }, env);
  }

  // F29386
  function make29386(env) {
    return H.capture(function fn29386() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[3];
            if (!r1) { block = 17; continue; }
            r1 = r2[2];
            if (r1) { block = 21; continue; }
          case 17:
            r0 = void 0;
            return r0;
          case 21:
            r1 = H.scope(env);
            r3 = globalThis;
            r4 = H.globalValue("setTimeout");
            r3 = env.p;
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[1];
            r0 = void 0;
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.MENTION_DEBOUNCE_MS;
            r2 = make35256(r2);
            r2 = Reflect.apply(r4, r0, [r2, r3]);
            r1[0] = r2;
            r1 = make35257(r1);
            return r1;
        }
      }
    }, env);
  }

  // F29387 · choose
  function make29387(env) {
    return H.capture(function choose(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r5 = r1[3];
            if (!r5) { block = 21; continue; }
            r2 = arg1;
            r3 = r2.item;
            if (r3) { block = 25; continue; }
          case 21:
            r0 = void 0;
            return r0;
          case 25:
            r3 = env.p;
            r6 = r3[0];
            r3 = r3[1];
            r4 = r3[1];
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.mentionInsertText;
            r2 = r2.item;
            r4 = Reflect.apply(r4, r0, [r5, r2]);
            if (r4) { block = 69; continue; }
            return r0;
          case 69:
            r2 = r1[1];
            r3 = r3[1];
            r3 = Reflect.apply(r6, r0, [r3]);
            r3 = r3.applyMention;
            r1 = r1[0];
            r1 = Reflect.apply(r3, r0, [r1, r5, r4]);
            r1 = Reflect.apply(r2, r0, [r1]);
            return r0;
        }
      }
    }, env);
  }

  // F35256
  function make35256(env) {
    return H.capture(function fn35256() {
      const value = env[2];
      const value2 = env[3];
      const get_query = value2.query;
      const get_quoted = value2.quoted;
      return value(get_query, get_quoted);
    }, env);
  }

  // F35257
  function make35257(env) {
    return H.capture(function fn35257() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  return make2868(void 0);
};
