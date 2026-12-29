// Metro 2534 · streamDraftSnapshot
module.exports = function(H) {
  // F2535
  function make2535(env) {
    return H.capture(function module2534(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make17287(scope);
      const fn_streamDraftSnapshot = make17288(scope);
      scope[7] = fn_streamDraftSnapshot;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.appendReasoningDraft = make17297(scope);
      exports.appendTextDraft = make17296(scope);
      exports.applyToolCallDelta = make17298(scope);
      exports.bindStreamDrafts = make17293(scope);
      exports.clearStreamDrafts = make17294(scope);
      exports.draftCharsOf = make17290(scope);
      exports.finishToolCallBlock = make17299(scope);
      exports.releaseStreamDrafts = make17295(scope);
      exports.setDrafting = make17300(scope);
      exports.streamDraftPresence = make17291(scope);
      exports.streamDraftSnapshot = fn_streamDraftSnapshot;
      exports.streamDraftToolCalls = make17289(scope);
      exports.subscribeStreamDrafts = make17292(scope);
      const value2 = {text: "", reasoning: null, toolCalls: null, drafting: false};
      const value3 = [];
      value2.toolCalls = value3;
      scope[2] = value2;
      const value4 = [];
      scope[3] = value4;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[4] = value6;
      const global_Set = H.globalValue("Set");
      const value7 = Reflect.construct(global_Set, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[5] = value8;
      return void 0;
    }, env);
  }

  // F17287 · notify
  function make17287(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r6 = r0[5];
              r0 = [];
              r5 = 0;
              r7 = r0;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 28:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 55; continue; }
              handler = 48;
              r3 = Reflect.apply(r3, r0, []);
              block = 28; continue;
            case 48:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 55:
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

  // F17288 · streamDraftSnapshot
  function make17288(env) {
    return H.capture(function streamDraftSnapshot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r0 = null;
            r2 = null;
            if (!r6) { block = 36; continue; }
            r5 = r4[4];
            r3 = r5.get;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (!(r3 == r0)) { block = 33; continue; }
            r3 = null;
          case 33:
            r2 = r3;
          case 36:
            if (r2) { block = 45; continue; }
            r3 = r4[2];
            return r3;
          case 45:
            r3 = r2.snapshot;
            if (r3) { block = 394; continue; }
            r3 = r2.textCache;
            if (!r3) { block = 81; continue; }
            r6 = r3.source;
            r5 = r2.drafts;
            if (r6 === r5) { block = 153; continue; }
          case 81:
            r6 = r4[0];
            r5 = r4[1];
            r5 = r5[0];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.draftsToText;
            r5 = r2.drafts;
            r5 = Reflect.apply(r6, r1, [r5]);
            if (!(r5 == r0)) { block = 125; continue; }
            r5 = "";
          case 125:
            r6 = {source: null, value: null};
            r7 = r2.drafts;
            r6.source = r7;
            r6.value = r5;
            r2.textCache = r6;
            block = 158; continue;
          case 153:
            r5 = r3.value;
          case 158:
            r3 = {text: null, reasoning: null, toolCalls: null, drafting: null};
            r3.text = H.pilot.codeexAnswerText(arg1, r5, true);
            r6 = r2.reasoningCache;
            if (!r6) { block = 196; continue; }
            r7 = r6.source;
            r5 = r2.reasoningDrafts;
            if (r7 === r5) { block = 260; continue; }
          case 196:
            r7 = r4[0];
            r5 = r4[1];
            r5 = r5[0];
            r0 = void 0;
            r5 = Reflect.apply(r7, r0, [r5]);
            r7 = r5.reasoningDraftsToText;
            r5 = r2.reasoningDrafts;
            r5 = Reflect.apply(r7, r0, [r5]);
            r7 = {source: null, value: null};
            r8 = r2.reasoningDrafts;
            r7.source = r8;
            r7.value = r5;
            r2.reasoningCache = r7;
            block = 265; continue;
          case 260:
            r5 = r6.value;
          case 265:
            r3.reasoning = r5;
            r5 = r2.toolCache;
            if (!r5) { block = 299; continue; }
            r5 = r2.toolCache;
            r6 = r5.source;
            r5 = r2.toolCalls;
            if (r6 === r5) { block = 363; continue; }
          case 299:
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[0];
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r4.toolCallsToArray;
            r4 = r2.toolCalls;
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = {source: null, value: null};
            r6 = r2.toolCalls;
            r5.source = r6;
            r5.value = r4;
            r2.toolCache = r5;
            block = 374; continue;
          case 363:
            r5 = r2.toolCache;
            r4 = r5.value;
          case 374:
            r3.toolCalls = r4;
            r4 = r2.drafting;
            r3.drafting = r4;
            r2.snapshot = r3;
          case 394:
            r2 = r2.snapshot;
            return r2;
        }
      }
    }, env);
  }

  // F17289 · streamDraftToolCalls
  function make17289(env) {
    return H.capture(function streamDraftToolCalls(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = arg1;
            r0 = null;
            r3 = null;
            if (!r5) { block = 36; continue; }
            r4 = r2[4];
            r1 = r4.get;
            r1 = Reflect.apply(r1, r4, [r5]);
            if (!(r1 == r0)) { block = 33; continue; }
            r1 = null;
          case 33:
            r3 = r1;
          case 36:
            if (r3) { block = 45; continue; }
            r1 = r2[3];
            block = 153; continue;
          case 45:
            r4 = r3.toolCache;
            if (!r4) { block = 75; continue; }
            r4 = r3.toolCache;
            r5 = r4.source;
            r4 = r3.toolCalls;
            if (r5 === r4) { block = 139; continue; }
          case 75:
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[0];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r4 = r2.toolCallsToArray;
            r2 = r3.toolCalls;
            r2 = Reflect.apply(r4, r0, [r2]);
            r4 = {source: null, value: null};
            r5 = r3.toolCalls;
            r4.source = r5;
            r4.value = r2;
            r3.toolCache = r4;
            block = 150; continue;
          case 139:
            r3 = r3.toolCache;
            r2 = r3.value;
          case 150:
            r1 = r2;
          case 153:
            return r1;
        }
      }
    }, env);
  }

  // F17290 · draftCharsOf
  function make17290(env) {
    return H.capture(function draftCharsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r1 = null;
            r6 = null;
            if (!r5) { block = 36; continue; }
            r4 = r3[4];
            r2 = r4.get;
            r2 = Reflect.apply(r2, r4, [r5]);
            if (!(r2 == r1)) { block = 33; continue; }
            r2 = null;
          case 33:
            r6 = r2;
          case 36:
            r2 = 0;
            if (!r6) { block = 147; continue; }
            r4 = r6.textCache;
            if (!r4) { block = 65; continue; }
            r7 = r4.source;
            r5 = r6.drafts;
            if (r7 === r5) { block = 137; continue; }
          case 65:
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[0];
            r0 = void 0;
            r3 = Reflect.apply(r5, r0, [r3]);
            r5 = r3.draftsToText;
            r3 = r6.drafts;
            r3 = Reflect.apply(r5, r0, [r3]);
            if (!(r3 == r1)) { block = 109; continue; }
            r3 = "";
          case 109:
            r5 = {source: null, value: null};
            r7 = r6.drafts;
            r5.source = r7;
            r5.value = r3;
            r6.textCache = r5;
            block = 142; continue;
          case 137:
            r3 = r4.value;
          case 142:
            r2 = r3.length;
          case 147:
            return r2;
        }
      }
    }, env);
  }

  // F17291 · streamDraftPresence
  function make17291(env) {
    return H.capture(function streamDraftPresence(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[7];
      r1 = void 0;
      r3 = arg1;
      r3 = Reflect.apply(r4, r1, [r3]);
      r5 = r3.text;
      r4 = "";
      r1 = r5 !== r4;
      if (!(r1)) {
        r4 = r3.reasoning;
        r2 = null;
        r1 = r4 !== r2;
      }
      if (!(r1)) {
        r3 = r3.toolCalls;
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F17292 · subscribeStreamDrafts
  function make17292(env) {
    return H.capture(function subscribeStreamDrafts(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[5];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27750(scope);
    }, env);
  }

  // F17293 · bindStreamDrafts
  function make17293(env) {
    return H.capture(function bindStreamDrafts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      if (r5) {
        r1 = env;
        r4 = r1[4];
        r1 = r4.get;
        r1 = Reflect.apply(r1, r4, [r5]);
        if (!(r1)) {
          r2 = {drafts: null, reasoningDrafts: null, toolCalls: null, drafting: false, snapshot: null, textCache: null, reasoningCache: null, toolCache: null};
          r3 = globalThis;
          r6 = H.globalValue("Map");
          r7 = void 0;
          r10 = r7;
          r6 = Reflect.construct(r6, []);
          r6 = H.isObject(r6) ? r6 : r7;
          r2.drafts = r6;
          r6 = H.globalValue("Map");
          r7 = void 0;
          r10 = r7;
          r6 = Reflect.construct(r6, []);
          r6 = H.isObject(r6) ? r6 : r7;
          r2.reasoningDrafts = r6;
          r3 = H.globalValue("Map");
          r6 = void 0;
          r10 = r6;
          r3 = Reflect.construct(r3, []);
          r3 = H.isObject(r3) ? r3 : r6;
          r2.toolCalls = r3;
          r3 = r4.set;
          r3 = Reflect.apply(r3, r4, [r5, r2]);
          r1 = r2;
        }
        r0 = null;
        r0 = r1 == r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17294 · clearStreamDrafts
  function make17294(env) {
    return H.capture(function clearStreamDrafts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = arguments[1];
      r2 = void 0;
      if (!(!(r4 === r2))) {
        r4 = false;
      }
      r3 = env;
      r7 = arg1;
      r1 = null;
      r5 = null;
      if (r7) {
        r8 = r3[4];
        r6 = r8.get;
        r6 = Reflect.apply(r6, r8, [r7]);
        if (!(!(r6 == r1))) {
          r6 = null;
        }
        r5 = r6;
      }
      if (!(r5)) {
        return r2;
      }
      r6 = r5.drafts;
      r6 = r6.size;
      r0 = 0;
      if (!(!(r6 === r0))) {
        r6 = r5.reasoningDrafts;
        r6 = r6.size;
        if (!(!(r6 === r0))) {
          r6 = r5.toolCalls;
          r6 = r6.size;
          if (!(!(r6 === r0))) {
            r5 = r5.drafting;
            if (!(r5)) {
              return r2;
            }
          }
        }
      }
      if (!(r4)) {
        r5 = r3[0];
        r4 = r3[1];
        r4 = r4[1];
        r4 = Reflect.apply(r5, r2, [r4]);
        r5 = r4.streamReveal;
        r4 = r5.retire;
        r4 = Reflect.apply(r4, r5, [r7]);
      }
      r6 = r3[4];
      r5 = r6.set;
      r4 = {drafts: null, reasoningDrafts: null, toolCalls: null, drafting: false, snapshot: null, textCache: null, reasoningCache: null, toolCache: null};
      r8 = globalThis;
      r9 = H.globalValue("Map");
      r10 = void 0;
      r13 = r10;
      r9 = Reflect.construct(r9, []);
      r9 = H.isObject(r9) ? r9 : r10;
      r4.drafts = r9;
      r9 = H.globalValue("Map");
      r10 = void 0;
      r13 = r10;
      r9 = Reflect.construct(r9, []);
      r9 = H.isObject(r9) ? r9 : r10;
      r4.reasoningDrafts = r9;
      r8 = H.globalValue("Map");
      r9 = void 0;
      r13 = r9;
      r8 = Reflect.construct(r8, []);
      r8 = H.isObject(r8) ? r8 : r9;
      r4.toolCalls = r8;
      r4 = Reflect.apply(r5, r6, [r7, r4]);
      r3 = r3[6];
      r1 = Reflect.apply(r3, r2, []);
      return r2;
    }, env);
  }

  // F17295 · releaseStreamDrafts
  function make17295(env) {
    return H.capture(function releaseStreamDrafts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = arg1;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[1];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.streamReveal;
      r3 = r4.release;
      r3 = Reflect.apply(r3, r4, [r5]);
      r4 = r2[4];
      r3 = r4.delete;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(r3)) {
        return r0;
      }
      r2 = r2[6];
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F17296 · appendTextDraft
  function make17296(env) {
    return H.capture(function appendTextDraft(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = arg1;
            r1 = null;
            r10 = null;
            if (!r7) { block = 143; continue; }
            r8 = r3[4];
            r4 = r8.get;
            r4 = Reflect.apply(r4, r8, [r7]);
            if (r4) { block = 134; continue; }
            r5 = {drafts: null, reasoningDrafts: null, toolCalls: null, drafting: false, snapshot: null, textCache: null, reasoningCache: null, toolCache: null};
            r6 = globalThis;
            r9 = H.globalValue("Map");
            r11 = void 0;
            r16 = r11;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r11;
            r5.drafts = r9;
            r9 = H.globalValue("Map");
            r11 = void 0;
            r16 = r11;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r11;
            r5.reasoningDrafts = r9;
            r6 = H.globalValue("Map");
            r9 = void 0;
            r16 = r9;
            r6 = Reflect.construct(r6, []);
            r6 = H.isObject(r6) ? r6 : r9;
            r5.toolCalls = r6;
            r6 = r8.set;
            r6 = Reflect.apply(r6, r8, [r7, r5]);
            r4 = r5;
          case 134:
            if (!(r4 == r1)) { block = 140; continue; }
            r4 = null;
          case 140:
            r10 = r4;
          case 143:
            r11 = arg2;
            r8 = arg3;
            r9 = r3[0];
            r4 = r3[1];
            r5 = r4[2];
            r0 = void 0;
            r5 = Reflect.apply(r9, r0, [r5]);
            r6 = r5.appendDelta;
            r5 = r10.drafts;
            r5 = Reflect.apply(r6, r0, [r5, r11, r8]);
            r10.drafts = r5;
            r2 = false;
            r10.drafting = r2;
            r10.snapshot = r1;
            r5 = r4[1];
            r5 = Reflect.apply(r9, r0, [r5]);
            r6 = r5.streamReveal;
            r5 = r6.update;
            r8 = r10.textCache;
            if (!r8) { block = 252; continue; }
            r12 = r8.source;
            r11 = r10.drafts;
            if (r12 === r11) { block = 314; continue; }
          case 252:
            r4 = r4[0];
            r4 = Reflect.apply(r9, r0, [r4]);
            r9 = r4.draftsToText;
            r4 = r10.drafts;
            r4 = Reflect.apply(r9, r0, [r4]);
            if (!(r4 == r1)) { block = 286; continue; }
            r4 = "";
          case 286:
            r9 = {source: null, value: null};
            r11 = r10.drafts;
            r9.source = r11;
            r9.value = r4;
            r10.textCache = r9;
            block = 319; continue;
          case 314:
            r4 = r8.value;
          case 319:
            r4 = Reflect.apply(r5, r6, [r7, H.pilot.codeexAnswerText(r7, r4, true)]);
            r3 = r3[6];
            r1 = Reflect.apply(r3, r0, []);
            return r0;
        }
      }
    }, env);
  }

  // F17297 · appendReasoningDraft
  function make17297(env) {
    return H.capture(function appendReasoningDraft(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = env;
      r9 = arg1;
      r0 = null;
      r4 = null;
      if (r9) {
        r8 = r3[4];
        r5 = r8.get;
        r5 = Reflect.apply(r5, r8, [r9]);
        if (!(r5)) {
          r6 = {drafts: null, reasoningDrafts: null, toolCalls: null, drafting: false, snapshot: null, textCache: null, reasoningCache: null, toolCache: null};
          r7 = globalThis;
          r10 = H.globalValue("Map");
          r11 = void 0;
          r15 = r11;
          r10 = Reflect.construct(r10, []);
          r10 = H.isObject(r10) ? r10 : r11;
          r6.drafts = r10;
          r10 = H.globalValue("Map");
          r11 = void 0;
          r15 = r11;
          r10 = Reflect.construct(r10, []);
          r10 = H.isObject(r10) ? r10 : r11;
          r6.reasoningDrafts = r10;
          r7 = H.globalValue("Map");
          r10 = void 0;
          r15 = r10;
          r7 = Reflect.construct(r7, []);
          r7 = H.isObject(r7) ? r7 : r10;
          r6.toolCalls = r7;
          r7 = r8.set;
          r7 = Reflect.apply(r7, r8, [r9, r6]);
          r5 = r6;
        }
        if (!(!(r5 == r0))) {
          r5 = null;
        }
        r4 = r5;
      }
      r8 = arg2;
      r7 = arg3;
      r6 = r3[0];
      r5 = r3[1];
      r5 = r5[2];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r6 = r5.appendReasoningDelta;
      r5 = r4.reasoningDrafts;
      r5 = Reflect.apply(r6, r1, [r5, r8, r7]);
      r4.reasoningDrafts = r5;
      r2 = true;
      r4.drafting = r2;
      r4.snapshot = r0;
      r3 = r3[6];
      r0 = Reflect.apply(r3, r1, []);
      return r1;
    }, env);
  }

  // F17298 · applyToolCallDelta
  function make17298(env) {
    return H.capture(function applyToolCallDelta(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = env;
      r9 = arg1;
      r0 = null;
      r4 = null;
      if (r9) {
        r8 = r3[4];
        r5 = r8.get;
        r5 = Reflect.apply(r5, r8, [r9]);
        if (!(r5)) {
          r6 = {drafts: null, reasoningDrafts: null, toolCalls: null, drafting: false, snapshot: null, textCache: null, reasoningCache: null, toolCache: null};
          r7 = globalThis;
          r10 = H.globalValue("Map");
          r11 = void 0;
          r15 = r11;
          r10 = Reflect.construct(r10, []);
          r10 = H.isObject(r10) ? r10 : r11;
          r6.drafts = r10;
          r10 = H.globalValue("Map");
          r11 = void 0;
          r15 = r11;
          r10 = Reflect.construct(r10, []);
          r10 = H.isObject(r10) ? r10 : r11;
          r6.reasoningDrafts = r10;
          r7 = H.globalValue("Map");
          r10 = void 0;
          r15 = r10;
          r7 = Reflect.construct(r7, []);
          r7 = H.isObject(r7) ? r7 : r10;
          r6.toolCalls = r7;
          r7 = r8.set;
          r7 = Reflect.apply(r7, r8, [r9, r6]);
          r5 = r6;
        }
        if (!(!(r5 == r0))) {
          r5 = null;
        }
        r4 = r5;
      }
      r8 = arg2;
      r7 = arg3;
      r6 = r3[0];
      r5 = r3[1];
      r5 = r5[2];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r6 = r5.toolCallFromDelta;
      r5 = r4.toolCalls;
      r5 = Reflect.apply(r6, r1, [r5, r8, r7]);
      r4.toolCalls = r5;
      r2 = false;
      r4.drafting = r2;
      r4.snapshot = r0;
      r3 = r3[6];
      r0 = Reflect.apply(r3, r1, []);
      return r1;
    }, env);
  }

  // F17299 · finishToolCallBlock
  function make17299(env) {
    return H.capture(function finishToolCallBlock(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r7 = arg1;
      r0 = null;
      r4 = null;
      if (r7) {
        r6 = r3[4];
        r5 = r6.get;
        r5 = Reflect.apply(r5, r6, [r7]);
        if (!(!(r5 == r0))) {
          r5 = null;
        }
        r4 = r5;
      }
      r1 = void 0;
      if (!(r4)) {
        return r1;
      }
      r7 = arg2;
      r6 = r3[0];
      r5 = r3[1];
      r5 = r5[2];
      r5 = Reflect.apply(r6, r1, [r5]);
      r6 = r5.markToolBlockFinished;
      r5 = r4.toolCalls;
      r5 = Reflect.apply(r6, r1, [r5, r7]);
      r6 = r4.toolCalls;
      if (!(r5 === r6)) {
        r4.toolCalls = r5;
        r2 = false;
        r4.drafting = r2;
        r4.snapshot = r0;
        r3 = r3[6];
        r0 = Reflect.apply(r3, r1, []);
        return r1;
      }
      return r1;
    }, env);
  }

  // F17300 · setDrafting
  function make17300(env) {
    return H.capture(function setDrafting(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r8 = arg1;
      r0 = null;
      r3 = null;
      if (r8) {
        r7 = r2[4];
        r4 = r7.get;
        r4 = Reflect.apply(r4, r7, [r8]);
        if (!(r4)) {
          r5 = {drafts: null, reasoningDrafts: null, toolCalls: null, drafting: false, snapshot: null, textCache: null, reasoningCache: null, toolCache: null};
          r6 = globalThis;
          r9 = H.globalValue("Map");
          r10 = void 0;
          r13 = r10;
          r9 = Reflect.construct(r9, []);
          r9 = H.isObject(r9) ? r9 : r10;
          r5.drafts = r9;
          r9 = H.globalValue("Map");
          r10 = void 0;
          r13 = r10;
          r9 = Reflect.construct(r9, []);
          r9 = H.isObject(r9) ? r9 : r10;
          r5.reasoningDrafts = r9;
          r6 = H.globalValue("Map");
          r9 = void 0;
          r13 = r9;
          r6 = Reflect.construct(r6, []);
          r6 = H.isObject(r6) ? r6 : r9;
          r5.toolCalls = r6;
          r6 = r7.set;
          r6 = Reflect.apply(r6, r7, [r8, r5]);
          r4 = r5;
        }
        if (!(!(r4 == r0))) {
          r4 = null;
        }
        r3 = r4;
      }
      r4 = arg2;
      r5 = r3.drafting;
      if (!(r5 === r4)) {
        r3.drafting = r4;
        r3.snapshot = r0;
        r2 = r2[6];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27750
  function make27750(env) {
    return H.capture(function fn27750() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2535(void 0);
};
