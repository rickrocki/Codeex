// Metro 2626 · useChatMessageActions
module.exports = function(H) {
  // F2627
  function make2627(env) {
    return H.capture(function module2626(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make17707(scope);
      scope[9] = make17709(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatMessageActions = make17710(scope);
      exports.useForkInFlight = make17708(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const global_Set = H.globalValue("Set");
      const value9 = Reflect.construct(global_Set, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[5] = value10;
      const global_Set2 = H.globalValue("Set");
      const value11 = Reflect.construct(global_Set2, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[6] = value12;
      scope[7] = make17711(void 0);
      return void 0;
    }, env);
  }

  // F17707 · emitForkInFlight
  function make17707(env) {
    return H.capture(function emitForkInFlight() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[6];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F17708 · useForkInFlight
  function make17708(env) {
    return H.capture(function useForkInFlight(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = arg1;
            r9 = arg2;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[4];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 5;
            r7 = Reflect.apply(r4, r1, [r0]);
            r5 = r3[9];
            r4 = r7[0];
            if (!(r4 === r9)) { block = 67; continue; }
            r4 = r7[1];
            if (!(r4 === r6)) { block = 67; continue; }
            r8 = r7[2];
            block = 155; continue;
          case 67:
            r4 = r3[7];
            if (typeof r4 === "function") { block = 89; continue; }
            r15 = "Trying to call a non-function";
            r4 = H.invalid(r15);
          case 89:
            r2 = null;
            r12 = r9;
            if (!(r12 == r2)) { block = 104; continue; }
            r12 = -1;
          case 104:
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r11 = r4.concat;
            r10 = ":";
            r4 = "";
            r4 = Reflect.apply(r11, r4, [r6, r10, r12]);
            r0 = 0;
            r7[r0] = r9;
            r0 = 1;
            r7[r0] = r6;
            r0 = 2;
            r7[r0] = r4;
            r8 = r4;
          case 155:
            r6 = H.scope(env);
            r6[0] = r8;
            r4 = r7[3];
            if (!(r4 === r8)) { block = 176; continue; }
            r4 = r7[4];
            block = 198; continue;
          case 176:
            r6 = make28154(r6);
            r0 = 3;
            r7[r0] = r8;
            r0 = 4;
            r7[r0] = r6;
            r4 = r6;
          case 198:
            r3 = r3[3];
            r3 = r3.useSyncExternalStore;
            r3 = Reflect.apply(r3, r1, [r5, r4, r4]);
            return r3;
        }
      }
    }, env);
  }

  // F17709 · _temp
  function make17709(env) {
    return H.capture(function _temp(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[6];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make28155(scope);
    }, env);
  }

  // F17710 · useChatMessageActions
  function make17710(env) {
    return H.capture(function useChatMessageActions(arg1) {
      const scope = H.scope(env);
      const get_api = arg1.api;
      scope[0] = get_api;
      const get_sessionId = arg1.sessionId;
      scope[1] = get_sessionId;
      const get_initialTitle = arg1.initialTitle;
      scope[2] = get_initialTitle;
      const get_onForkedSession = arg1.onForkedSession;
      scope[3] = get_onForkedSession;
      const get_notice = arg1.notice;
      scope[4] = get_notice;
      const get_confirm = arg1.confirm;
      scope[5] = get_confirm;
      const get_t = arg1.t;
      scope[6] = get_t;
      const get_draftKey = arg1.draftKey;
      const get_getAttachments = arg1.getAttachments;
      const get_messages = arg1.messages;
      const get_recordFork = arg1.recordFork;
      scope[7] = get_recordFork;
      const get_writeDraft = arg1.writeDraft;
      const get_setAttachments = arg1.setAttachments;
      scope[8] = get_setAttachments;
      const get_provenance = arg1.provenance;
      scope[9] = void 0;
      scope[10] = void 0;
      scope[11] = void 0;
      const value = env[3];
      const get_useRef = value.useRef;
      const value2 = {draftKey: null, getAttachments: null, writeDraft: null, t: null};
      value2.draftKey = get_draftKey;
      value2.getAttachments = get_getAttachments;
      value2.writeDraft = get_writeDraft;
      value2.t = get_t;
      const value3 = get_useRef(value2);
      scope[9] = value3;
      const value4 = {draftKey: null, getAttachments: null, writeDraft: null, t: null};
      value4.draftKey = get_draftKey;
      value4.getAttachments = get_getAttachments;
      value4.writeDraft = get_writeDraft;
      value4.t = get_t;
      value3.current = value4;
      const get_useRef2 = value.useRef;
      const value5 = get_useRef2(get_messages);
      scope[10] = value5;
      value5.current = get_messages;
      const get_useRef3 = value.useRef;
      const value6 = get_useRef3(get_provenance);
      value6.current = get_provenance;
      const get_useCallback = value.useCallback;
      const value7 = [];
      value7[0] = get_api;
      value7[1] = get_initialTitle;
      value7[2] = get_onForkedSession;
      value7[3] = get_notice;
      value7[4] = get_confirm;
      value7[5] = get_recordFork;
      value7[6] = get_sessionId;
      value7[7] = get_t;
      const value8 = make28156(scope);
      const value9 = get_useCallback(value8, value7);
      const get_useCallback2 = value.useCallback;
      const value10 = [];
      const value11 = make28157(scope);
      const value12 = get_useCallback2(value11, value10);
      const get_useCallback3 = value.useCallback;
      const value13 = [];
      const value14 = make28158(scope);
      const value15 = get_useCallback3(value14, value13);
      scope[11] = value15;
      const get_useCallback4 = value.useCallback;
      const value16 = [];
      value16[0] = value15;
      const value17 = make28159(scope);
      const value18 = get_useCallback4(value17, value16);
      const get_useCallback5 = value.useCallback;
      const value19 = [];
      value19[0] = value15;
      const value20 = make28160(scope);
      const value21 = get_useCallback5(value20, value19);
      const get_useCallback6 = value.useCallback;
      const value22 = [];
      const value23 = make28161(scope);
      const value24 = get_useCallback6(value23, value22);
      const get_useCallback7 = value.useCallback;
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const value25 = env[2];
      const get_default = value25.default;
      const value26 = make34662(scope2);
      const value27 = get_default(value26);
      scope2[0] = value27;
      const value28 = [];
      value28[0] = get_api;
      value28[1] = get_sessionId;
      const value29 = make34663(scope2);
      const value30 = get_useCallback7(value29, value28);
      const get_useCallback8 = value.useCallback;
      const scope3 = H.scope(scope);
      scope3[0] = void 0;
      const get_default2 = value25.default;
      const value31 = make34664(scope3);
      const value32 = get_default2(value31);
      scope3[0] = value32;
      const value33 = [];
      value33[0] = get_setAttachments;
      value33[1] = get_t;
      const value34 = make34665(scope3);
      const value35 = get_useCallback8(value34, value33);
      const value36 = {handleForkFromMessage: null, handleQuoteMessage: null, handleAskSelection: null, handleRewriteSelection: null, handlePinSelection: null, handleRetryImage: null, handleResendFailed: null};
      value36.handleForkFromMessage = value9;
      value36.handleQuoteMessage = value12;
      value36.handleAskSelection = value18;
      value36.handleRewriteSelection = value21;
      value36.handlePinSelection = value24;
      value36.handleRetryImage = value30;
      value36.handleResendFailed = value35;
      return value36;
    }, env);
  }

  // F17711 · forkKey
  function make17711(env) {
    return H.capture(function forkKey(arg1, arg2) {
    }, env);
  }

  // F28154 · t1
  function make28154(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[5];
      const get_has = value.has;
      const value2 = env[0];
      return Reflect.apply(get_has, value, [value2]);
    }, env);
  }

  // F28155
  function make28155(env) {
    return H.capture(function fn28155() {
      const get_p = env.p;
      const value = get_p[6];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F28156
  function make28156(env) {
    return H.capture(function fn28156(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.scope(env);
      r10 = arg1;
      r4[0] = r10;
      r5 = env.p;
      r3 = r5[7];
      r6 = env;
      r9 = r6[1];
      if (!(typeof r3 === "function")) {
        r13 = "Trying to call a non-function";
        r3 = H.invalid(r13);
      }
      r1 = null;
      if (!(!(r10 == r1))) {
        r10 = -1;
      }
      r3 = globalThis;
      r6 = H.globalValue("HermesInternal");
      r8 = r6.concat;
      r7 = ":";
      r6 = "";
      r8 = Reflect.apply(r8, r6, [r9, r7, r10]);
      r4[1] = r8;
      r7 = r5[5];
      r6 = r7.has;
      r6 = Reflect.apply(r6, r7, [r8]);
      if (!(r6)) {
        r6 = r7.add;
        r6 = Reflect.apply(r6, r7, [r8]);
        r6 = r5[8];
        r1 = void 0;
        r2 = Reflect.apply(r6, r1, []);
        r5 = r5[2];
        r5 = r5.default;
        r4 = make34661(r4);
        r4 = Reflect.apply(r5, r1, [r4]);
        r4 = Reflect.apply(r4, r1, []);
        return r4;
      }
      r4 = H.globalValue("Promise");
      r3 = r4.resolve;
      r1 = false;
      r3 = Reflect.apply(r3, r4, [r1]);
      return r3;
    }, env);
  }

  // F28157
  function make28157(env) {
    return H.capture(function fn28157(arg1) {
      const value = env[9];
      const get_current = value.current;
      const get_draftKey = get_current.draftKey;
      const get_writeDraft = get_current.writeDraft;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[7];
      const value5 = value2(value4);
      const get_quoteDraft = value5.quoteDraft;
      const value6 = value3[8];
      const value7 = value2(value6);
      const get_draftTextOf = value7.draftTextOf;
      const value8 = get_draftTextOf(get_draftKey);
      const value9 = get_quoteDraft(arg1, value8);
      get_writeDraft(value9);
      return void 0;
    }, env);
  }

  // F28158
  function make28158(env) {
    return H.capture(function fn28158(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env;
      r1 = r1[9];
      r1 = r1.current;
      r3 = r1.draftKey;
      r6 = r1.writeDraft;
      r9 = r1.t;
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r1 = arg2;
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r5 = r2[9];
      r5 = Reflect.apply(r4, r0, [r5]);
      r8 = r5.selectionDraft;
      r5 = r2[8];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.draftTextOf;
      r7 = Reflect.apply(r5, r0, [r3]);
      r5 = void 0;
      if (r1) {
        r1 = "chat.selection.rewritePrompt";
        r5 = Reflect.apply(r9, r0, [r1]);
      }
      r1 = arg1;
      r1 = Reflect.apply(r8, r0, [r1, r7, r5]);
      if (!(r1)) {
        return r0;
      }
      r5 = r1.text;
      r5 = Reflect.apply(r6, r0, [r5]);
      r2 = r2[10];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.requestComposerFocus;
      r1 = r1.selection;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F28159
  function make28159(env) {
    return H.capture(function fn28159(arg1) {
      const value = env[11];
      value(arg1, false);
      return void 0;
    }, env);
  }

  // F28160
  function make28160(env) {
    return H.capture(function fn28160(arg1) {
      const value = env[11];
      value(arg1, true);
      return void 0;
    }, env);
  }

  // F28161
  function make28161(env) {
    return H.capture(function fn28161(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r1 = r1[9];
      r1 = r1.current;
      r3 = r1.draftKey;
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r1 = arg1;
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[11];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.pinSegment;
      r1 = r1.text;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F34661
  function make34661(env) {
    return H.capture(function fn34661() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37706(scope));
    }, env);
  }

  // F34662
  function make34662(env) {
    return H.capture(function fn34662(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make37707(scope));
    }, env);
  }

  // F34663
  function make34663(env) {
    return H.capture(function fn34663(arg1) {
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

  // F34664
  function make34664(env) {
    return H.capture(function fn34664(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make37708(scope));
    }, env);
  }

  // F34665
  function make34665(env) {
    return H.capture(function fn34665(arg1) {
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

  // F37706 · ?anon_0_
  function make37706(env) {
    return H.capture(function fn37706() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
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
              if (r0 === r4) { block = 1459; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r25 = r2;
              r7 = 3;
              r5 = 1;
              r24 = 0;
              r23 = env.p;
              r22 = void 0;
              r21 = r23.p;
              r20 = "chat.bubble.createBranch";
              r19 = "chat.bubble.branchConfirmBody";
              r18 = 6;
              r17 = "chat.screen.retryLater";
              r16 = "chat.screen.forkFailed";
              r15 = globalThis;
              r14 = 4;
              r13 = "chat.screen.newSession";
              r12 = null;
              r11 = "chat.screen.forkDone";
              r10 = "chat.screen.forkDoneBody";
              r9 = 5;
              r8 = "chat.screen.forkNoSession";
              if (r25 === r7) { block = 1425; continue; }
            case 98:
              handler = 1377;
              r2 = r4;
              r1[6] = r4;
              r25 = r1[5];
              if (r24 === r25) { block = 1247; continue; }
              if (r5 === r25) { block = 1200; continue; }
              if (r4 === r25) { block = 1065; continue; }
              if (r7 === r25) { block = 849; continue; }
              if (r14 === r25) { block = 359; continue; }
              if (r9 === r25) { block = 282; continue; }
              if (r3 === r5) { block = 273; continue; }
              if (r3 === r4) { block = 216; continue; }
              r1[4] = r24;
              r26 = r1[2];
              r25 = r26.p.p;
              r28 = r25[5];
              r27 = r28.delete;
              r26 = r26[1];
              r26 = Reflect.apply(r27, r28, [r26]);
              r25 = r25[8];
              r25 = Reflect.apply(r25, r22, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r25 = {value: false, done: true};
              return r25;
            case 216:
              handler = 1377;
              r1[4] = r24;
              r26 = r1[2];
              r25 = r26.p.p;
              r28 = r25[5];
              r27 = r28.delete;
              r26 = r26[1];
              r26 = Reflect.apply(r27, r28, [r26]);
              r25 = r25[8];
              r25 = Reflect.apply(r25, r22, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 273:
              handler = 1377;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 282:
              handler = 1377;
              if (r3 === r5) { block = 350; continue; }
              if (!(r3 === r4)) { block = 730; continue; }
              r1[4] = r24;
              r26 = r1[2];
              r25 = r26.p.p;
              r28 = r25[5];
              r27 = r28.delete;
              r26 = r26[1];
              r26 = Reflect.apply(r27, r28, [r26]);
              r25 = r25[8];
              r25 = Reflect.apply(r25, r22, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 350:
              handler = 1377;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 359:
              handler = 1377;
              if (r3 === r5) { block = 840; continue; }
              if (r3 === r4) { block = 783; continue; }
              r25 = r1[1];
              r25[1] = r0;
              r26 = r25[1];
              r25 = r1[2];
              r25 = r25.p;
              if (r26) { block = 428; continue; }
              r28 = H.globalValue("Error");
              r26 = r25[6];
              r34 = Reflect.apply(r26, r22, [r8]);
              r27 = void 0;
              r35 = r27;
              r26 = Reflect.construct(r28, [r34]);
              r26 = H.isObject(r26) ? r26 : r27;
              throw r26;
            case 428:
              handler = 1377;
              r28 = r25[7];
              if (r28 == r12) { block = 564; continue; }
              r25 = r1[1];
              r29 = r1[2];
              r27 = r25[1];
              r25 = r29.p;
              r26 = r25[1];
              r29 = r29.p.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[5];
              r29 = Reflect.apply(r30, r22, [r29]);
              r30 = r29.forkTurnAt;
              r25 = r25[10];
              r25 = r25.current;
              if (typeof r25 === "function") { block = 522; continue; }
              r25 = r1[2];
              r25 = r25.p;
              r25 = r25[10];
              r29 = r25.current;
              block = 543; continue;
            case 522:
              handler = 1377;
              r25 = r1[2];
              r25 = r25.p;
              r31 = r25[10];
              r25 = r31.current;
              r29 = Reflect.apply(r25, r31, []);
            case 543:
              handler = 1377;
              r25 = r1[2];
              r25 = r25[0];
              r25 = Reflect.apply(r30, r22, [r29, r25]);
              r25 = Reflect.apply(r28, r22, [r27, r26, r25]);
            case 564:
              handler = 1377;
              r28 = r1[2];
              r25 = r28.p;
              r27 = r25[3];
              if (r27) { block = 647; continue; }
              r29 = r25[4];
              r26 = {title: null, message: null};
              r30 = r25[6];
              r30 = Reflect.apply(r30, r22, [r11]);
              r26.title = r30;
              r30 = r25[6];
              r30 = Reflect.apply(r30, r22, [r10]);
              r26.message = r30;
              r29 = Reflect.apply(r29, r22, [r26]);
              r1[5] = r9;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r29;
              return r26;
            case 647:
              handler = 1377;
              r26 = r1[1];
              r26 = r26[1];
              r28 = r28.p.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[6];
              r28 = Reflect.apply(r29, r22, [r28]);
              r28 = r28.forkChildTitle;
              r25 = r25[2];
              r25 = Reflect.apply(r28, r22, [r25]);
              r1[0] = r25;
              if (!(r25 == r12)) { block = 720; continue; }
              r25 = r1[2];
              r25 = r25.p;
              r25 = r25[6];
              r25 = Reflect.apply(r25, r22, [r13]);
              r1[0] = r25;
            case 720:
              handler = 1377;
              r25 = r1[0];
              r25 = Reflect.apply(r27, r22, [r26, r25]);
            case 730:
              handler = 1377;
              r1[4] = r24;
              r26 = r1[2];
              r25 = r26.p.p;
              r28 = r25[5];
              r27 = r28.delete;
              r26 = r26[1];
              r26 = Reflect.apply(r27, r28, [r26]);
              r25 = r25[8];
              r25 = Reflect.apply(r25, r22, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r25 = {value: true, done: true};
              return r25;
            case 783:
              handler = 1377;
              r1[4] = r24;
              r26 = r1[2];
              r25 = r26.p.p;
              r28 = r25[5];
              r27 = r28.delete;
              r26 = r26[1];
              r26 = Reflect.apply(r27, r28, [r26]);
              r25 = r25[8];
              r25 = Reflect.apply(r25, r22, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 840:
              handler = 1377;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 849:
              handler = 1377;
              if (r3 === r5) { block = 1056; continue; }
              if (r3 === r4) { block = 999; continue; }
              r25 = r1[1];
              r25[0] = r0;
              r25 = r25[0];
              if (r25) { block = 935; continue; }
              r1[4] = r24;
              r26 = r1[2];
              r25 = r26.p.p;
              r28 = r25[5];
              r27 = r28.delete;
              r26 = r26[1];
              r26 = Reflect.apply(r27, r28, [r26]);
              r25 = r25[8];
              r25 = Reflect.apply(r25, r22, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r25 = {value: false, done: true};
              return r25;
            case 935:
              handler = 1377;
              r26 = r1[2];
              r25 = r26.p;
              r29 = r25[0];
              r28 = r29.fork;
              r27 = r25[1];
              r26 = r26[0];
              r25 = r25[2];
              r26 = Reflect.apply(r28, r29, [r27, r26, r25]);
              r1[5] = r14;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 999:
              handler = 1377;
              r1[4] = r24;
              r26 = r1[2];
              r25 = r26.p.p;
              r28 = r25[5];
              r27 = r28.delete;
              r26 = r26[1];
              r26 = Reflect.apply(r27, r28, [r26]);
              r25 = r25[8];
              r25 = Reflect.apply(r25, r22, []);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1056:
              handler = 1377;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1065:
              handler = 1377;
              r27 = r1[1];
              r25 = r1[2];
              r26 = r1[3];
              r6 = r26;
              r1[4] = r5;
              r27[2] = r26;
              r28 = r25.p;
              r26 = r28[4];
              r25 = {title: null, message: null};
              r28 = r28[6];
              r28 = Reflect.apply(r28, r22, [r16]);
              r25.title = r28;
              r28 = r27[2];
              r27 = H.globalValue("Error");
              r27 = r28 instanceof r27;
              if (r27) { block = 1151; continue; }
              r27 = r1[2];
              r27 = r27.p;
              r27 = r27[6];
              r27 = Reflect.apply(r27, r22, [r17]);
              block = 1164; continue;
            case 1151:
              handler = 1377;
              r28 = r1[1];
              r28 = r28[2];
              r27 = r28.message;
            case 1164:
              handler = 1377;
              r25.message = r27;
              r26 = Reflect.apply(r26, r22, [r25]);
              r1[5] = r18;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1200:
              handler = 1377;
              r27 = r1[2];
              r25 = r1[3];
              r6 = r25;
              r1[4] = r24;
              r26 = r27.p.p;
              r29 = r26[5];
              r28 = r29.delete;
              r27 = r27[1];
              r27 = Reflect.apply(r28, r29, [r27]);
              r26 = r26[8];
              r26 = Reflect.apply(r26, r22, []);
              throw r25;
            case 1247:
              handler = 1377;
              if (r3 === r5) { block = 1368; continue; }
              if (r3 === r4) { block = 1349; continue; }
              r1[2] = r23;
              r25 = H.scope(null);
              r1[1] = r25;
              r25[0] = r22;
              r25[1] = r22;
              r1[4] = r4;
              r26 = r21[5];
              r25 = {title: null, message: null};
              r27 = r21[6];
              r27 = Reflect.apply(r27, r22, [r20]);
              r25.title = r27;
              r27 = r21[6];
              r27 = Reflect.apply(r27, r22, [r19]);
              r25.message = r27;
              r26 = Reflect.apply(r26, r22, [r25]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1349:
              handler = 1377;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1368:
              handler = 1377;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1377:
              handler = -1;
              r25 = caught;
              r6 = r25;
              r1[3] = r25;
              r25 = r1[4];
              if (r24 === r25) { block = 1416; continue; }
              if (r5 === r25) { block = 1407; continue; }
              r1[5] = r4;
              block = 98; continue;
            case 1407:
              handler = -1;
              r1[5] = r5;
              block = 98; continue;
            case 1416:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1425:
              handler = -1;
              if (r3 === r5) { block = 1457; continue; }
              if (r3 === r4) { block = 1445; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1445:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1457:
              handler = -1;
              throw r0;
            case 1459:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r34 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r34);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37707 · ?anon_0_
  function make37707(env) {
    return H.capture(function fn37707(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 498; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 461; continue; }
              handler = 450;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 231; continue; }
              r5 = 1;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 203; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r5[0] = r0;
              r8 = r5[0];
              r9 = r8.phase;
              r8 = "ready";
              r8 = r9 === r8;
              r5[1] = r8;
              r8 = r7.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[13];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.reportRetryResult;
              r8 = r5[1];
              r7 = r7.p;
              r11 = r7[6];
              r5 = r5[1];
              r7 = "common.retryFailed";
              if (!r5) { block = 165; continue; }
              r7 = "common.retryDone";
            case 165:
              handler = 450;
              r5 = r1[1];
              r7 = Reflect.apply(r11, r10, [r7]);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r7 = r5[1];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 203:
              handler = 450;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 222:
              handler = 450;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 231:
              handler = 450;
              r5 = 1;
              if (r3 === r5) { block = 441; continue; }
              if (r3 === r4) { block = 422; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r12 = r1[0];
              r10 = void 0;
              r8[0] = r10;
              r8[1] = r10;
              r8 = r7.p.p;
              r11 = r8[0];
              r9 = r8[1];
              r9 = r9[12];
              r9 = Reflect.apply(r11, r10, [r9]);
              r13 = r9.forgetAttachment;
              r7 = r7.p;
              r11 = r7[0];
              r9 = r11.session;
              r7 = r7[1];
              r9 = Reflect.apply(r13, r10, [r9, r7, r12]);
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[12];
              r8 = Reflect.apply(r9, r10, [r8]);
              r10 = r8.attachmentResource;
              r9 = r10.ensure;
              r8 = {session: null, sessionId: null};
              r13 = r11.session;
              r8.session = r13;
              r8.sessionId = r7;
              r7 = {attachmentId: null};
              r7.attachmentId = r12;
              r7 = Reflect.apply(r9, r10, [r8, r7, r11]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 422:
              handler = 450;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 441:
              handler = 450;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 450:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 461:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 496; continue; }
              if (r3 === r4) { block = 484; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 484:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 496:
              handler = -1;
              throw r0;
            case 498:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F37708 · ?anon_0_
  function make37708(env) {
    return H.capture(function fn37708(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, step;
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
              if (r0 === r4) { block = 1682; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 0;
              r19 = void 0;
              r18 = "chat.outbox.inputBusy";
              r17 = 4;
              r16 = "sessions.outbox.discardFailed";
              r15 = "common.retryQueueMissing";
              r14 = env.p;
              r13 = r14.p.p;
              r12 = "common.retryFailed";
              r11 = "";
              r10 = null;
              r9 = "common.retryDraftReady";
              r8 = "chat.outbox.empty";
              if (r21 === r7) { block = 1648; continue; }
            case 86:
              handler = 1600;
              r2 = r4;
              r1[9] = r4;
              r21 = r1[8];
              if (r20 === r21) { block = 847; continue; }
              if (r5 === r21) { block = 762; continue; }
              if (r4 === r21) { block = 742; continue; }
              if (r7 === r21) { block = 488; continue; }
              if (r3 === r5) { block = 479; continue; }
              if (r3 === r4) { block = 456; continue; }
              r21 = r1[4];
              r22 = r1[5];
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[14];
              r22 = Reflect.apply(r23, r19, [r22]);
              r23 = r22.signalOutbox;
              r22 = {type: "dropped", clientMessageId: null};
              r24 = r21[0];
              r22.clientMessageId = r24;
              r22 = Reflect.apply(r23, r19, [r22]);
              r21 = r21[1];
              r21 = r21.text;
              if (!r21) { block = 250; continue; }
              r21 = r1[4];
              r22 = r1[5];
              r22 = r22.p;
              r22 = r22[9];
              r23 = r22.current;
              r22 = r23.writeDraft;
              r21 = r21[1];
              r21 = r21.text;
              r21 = Reflect.apply(r22, r23, [r21]);
            case 250:
              handler = 1600;
              r21 = r1[4];
              r21 = r21[2];
              r21 = r21.length;
              if (!(r21 > r20)) { block = 292; continue; }
              r21 = r1[4];
              r22 = r1[5];
              r22 = r22.p;
              r22 = r22[8];
              r21 = r21[2];
              r21 = Reflect.apply(r22, r19, [r21]);
            case 292:
              handler = 1600;
              r21 = r1[4];
              r21 = r21[1];
              r21 = r21.text;
              if (r21) { block = 389; continue; }
              r21 = r1[4];
              r21 = r21[2];
              r21 = r21.length;
              if (!(r21 === r20)) { block = 389; continue; }
              r23 = r1[5];
              r21 = r23.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[15];
              r21 = Reflect.apply(r22, r19, [r21]);
              r22 = r21.showToast;
              r21 = {text: null, tone: "warn"};
              r23 = r23.p;
              r23 = r23[6];
              r23 = Reflect.apply(r23, r19, [r8]);
              r21.text = r23;
              r21 = Reflect.apply(r22, r19, [r21]);
              block = 447; continue;
            case 389:
              handler = 1600;
              r23 = r1[5];
              r21 = r23.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[15];
              r21 = Reflect.apply(r22, r19, [r21]);
              r22 = r21.showToast;
              r21 = {text: null};
              r23 = r23.p;
              r23 = r23[6];
              r23 = Reflect.apply(r23, r19, [r9]);
              r21.text = r23;
              r21 = Reflect.apply(r22, r19, [r21]);
            case 447:
              handler = 1600;
              r1[7] = r20;
              block = 828; continue;
            case 456:
              handler = 1600;
              r1[7] = r20;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 479:
              handler = 1600;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 488:
              handler = 1600;
              if (r3 === r5) { block = 733; continue; }
              if (r3 === r4) { block = 699; continue; }
              r24 = r1[4];
              r24[4] = r0;
              r21 = r24[4];
              if (r21) { block = 526; continue; }
              r1[7] = r5;
              block = 1086; continue;
            case 526:
              handler = 1600;
              r23 = r24[2];
              r22 = r23.push;
              r21 = {mediaType: null, uri: null, name: null};
              r25 = r24[3];
              r25 = r25.mediaType;
              r21.mediaType = r25;
              r25 = r24[3];
              r25 = r25.uri;
              r21.uri = r25;
              r24 = r24[3];
              r24 = r24.name;
              r1[3] = r24;
              if (!(r24 == r10)) { block = 592; continue; }
              r1[3] = r11;
            case 592:
              handler = 1600;
              r24 = r1[4];
              r25 = r1[3];
              r21.name = r25;
              r24 = r24[3];
              r24 = r24.width;
              if (!r24) { block = 632; continue; }
              r24 = r1[4];
              r24 = r24[3];
              r24 = r24.height;
              if (r24) { block = 636; continue; }
            case 632:
              handler = 1600;
              r24 = {};
              block = 675; continue;
            case 636:
              handler = 1600;
              r26 = r1[4];
              r25 = {width: null, height: null};
              r27 = r26[3];
              r27 = r27.width;
              r25.width = r27;
              r26 = r26[3];
              r26 = r26.height;
              r25.height = r26;
              r24 = r25;
            case 675:
              handler = 1600;
              r29 = r21;
              r28 = r24;
              r24 = H.spread(r29, r28);
              r21 = Reflect.apply(r22, r23, [r21]);
              r1[7] = r5;
              block = 1086; continue;
            case 699:
              handler = 1600;
              r1[7] = r5;
              r21 = r1[1];
              H.close(r21, false);
              r1[7] = r20;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 733:
              handler = 1600;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 742:
              handler = 1600;
              r21 = r1[6];
              r6 = r21;
              r1[7] = r5;
              r22 = r1[1];
              H.close(r22, true);
              throw r21;
            case 762:
              handler = 1600;
              r23 = r1[5];
              r1[7] = r20;
              r21 = r23.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[15];
              r21 = Reflect.apply(r22, r19, [r21]);
              r22 = r21.showToast;
              r21 = {text: null, tone: "warn"};
              r23 = r23.p;
              r23 = r23[6];
              r23 = Reflect.apply(r23, r19, [r12]);
              r21.text = r23;
              r21 = Reflect.apply(r22, r19, [r21]);
            case 828:
              handler = 1600;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 847:
              handler = 1600;
              if (r3 === r5) { block = 1591; continue; }
              if (r3 === r4) { block = 1572; continue; }
              r1[5] = r14;
              r23 = H.scope(r13);
              r1[4] = r23;
              r21 = r1[0];
              r23[0] = r21;
              r23[1] = r19;
              r23[2] = r19;
              r23[3] = r19;
              r23[4] = r19;
              r23[5] = r19;
              r23[6] = r19;
              r23[7] = r19;
              r23[8] = r19;
              r23[9] = r19;
              r23[10] = r19;
              r1[7] = r5;
              r22 = r13[0];
              r21 = r13[1];
              r21 = r21[14];
              r21 = Reflect.apply(r22, r19, [r21]);
              r21 = r21.listOutbox;
              r24 = Reflect.apply(r21, r19, []);
              r22 = r24.find;
              r21 = make38672(r23);
              r21 = Reflect.apply(r22, r24, [r21]);
              r23[1] = r21;
              if (r21) { block = 1054; continue; }
              r24 = r13[0];
              r22 = r13[1];
              r22 = r22[15];
              r22 = Reflect.apply(r24, r19, [r22]);
              r24 = r22.showToast;
              r22 = {text: null, tone: "warn"};
              r25 = r14.p;
              r25 = r25[6];
              r25 = Reflect.apply(r25, r19, [r15]);
              r22.text = r25;
              r22 = Reflect.apply(r24, r19, [r22]);
              r1[7] = r20;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 1054:
              handler = 1600;
              r22 = [];
              r23[2] = r22;
              r21 = r21.attachments;
              r1[2] = r21;
              r22 = r21;
              r21 = H.begin(r22);
              r1[2] = r22;
              r1[1] = r21;
            case 1086:
              handler = 1600;
              r22 = r1[2];
              r21 = r1[1];
              step = H.next(r21); if (step) { r22 = step.value; } else { r21 = r22 = void 0; };
              r1[1] = r21;
              if (r21 === r19) { block = 1224; continue; }
              r21 = r1[4];
              r1[7] = r4;
              r21[3] = r22;
              r21 = r21[3];
              r21 = r21.uri;
              if (r21) { block = 1136; continue; }
              r1[7] = r5;
              block = 1086; continue;
            case 1136:
              handler = 1600;
              r21 = r1[4];
              r22 = r1[5];
              r22 = r22.p.p;
              r22 = r22[4];
              r22 = r22.default;
              r23 = r22.fs;
              r22 = r23.exists;
              r21 = r21[3];
              r21 = r21.uri;
              r23 = Reflect.apply(r22, r23, [r21]);
              r22 = r23.catch;
              r21 = make38673(r19);
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1224:
              handler = 1600;
              r21 = r1[4];
              r22 = r1[5];
              r23 = make38674(r21);
              r21[5] = r23;
              r24 = {label: null, onPress: null};
              r23 = r22.p;
              r25 = r23[6];
              r25 = Reflect.apply(r25, r19, [r16]);
              r24.label = r25;
              r25 = r21[5];
              r24.onPress = r25;
              r21[6] = r24;
              r23 = r23[9];
              r23 = r23.current;
              r24 = r23.draftKey;
              r21[7] = r24;
              r23 = r23.getAttachments;
              r21[8] = r23;
              r23 = r21[8];
              r23 = Reflect.apply(r23, r19, []);
              r21[9] = r23;
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r19, [r22]);
              r23 = r22.draftTextOf;
              r22 = r21[7];
              r22 = Reflect.apply(r23, r19, [r22]);
              r21[10] = r22;
              r22 = r21[10];
              r21 = r22.trim;
              r21 = Reflect.apply(r21, r22, []);
              r21 = r21.length;
              if (r21 > r20) { block = 1467; continue; }
              r21 = r1[4];
              r21 = r21[9];
              r21 = r21.length;
              if (r21 > r20) { block = 1467; continue; }
              r21 = r1[4];
              r22 = r1[5];
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[14];
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = r22.forgetOutboxEntry;
              r21 = r21[0];
              r22 = Reflect.apply(r22, r19, [r21]);
              r1[8] = r17;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1467:
              handler = 1600;
              r23 = r1[4];
              r24 = r1[5];
              r21 = r24.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[15];
              r21 = Reflect.apply(r22, r19, [r21]);
              r22 = r21.showToast;
              r21 = {text: null, tone: "warn", holdMs: 6000, actions: null};
              r24 = r24.p;
              r24 = r24[6];
              r24 = Reflect.apply(r24, r19, [r18]);
              r21.text = r24;
              r24 = r23[6];
              r23 = [];
              r23[0] = r24;
              r21.actions = r23;
              r21 = Reflect.apply(r22, r19, [r21]);
              r1[7] = r20;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 1572:
              handler = 1600;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1591:
              handler = 1600;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1600:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[6] = r21;
              r21 = r1[7];
              if (r20 === r21) { block = 1639; continue; }
              if (r5 === r21) { block = 1630; continue; }
              r1[8] = r4;
              block = 86; continue;
            case 1630:
              handler = -1;
              r1[8] = r5;
              block = 86; continue;
            case 1639:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1648:
              handler = -1;
              if (r3 === r5) { block = 1680; continue; }
              if (r3 === r4) { block = 1668; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1668:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1680:
              handler = -1;
              throw r0;
            case 1682:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38672
  function make38672(env) {
    return H.capture(function fn38672(arg1) {
      const get_clientMessageId = arg1.clientMessageId;
      const value = env[0];
      return get_clientMessageId === value;
    }, env);
  }

  // F38673
  function make38673(env) {
    return H.capture(function fn38673() {
      return false;
    }, env);
  }

  // F38674 · discardFailed
  function make38674(env) {
    return H.capture(function discardFailed() {
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make39111(env);
      const value3 = get_default(value2);
      value3();
      return void 0;
    }, env);
  }

  // F39111
  function make39111(env) {
    return H.capture(function fn39111() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make39259(scope));
    }, env);
  }

  // F39259 · ?anon_0_
  function make39259(env) {
    return H.capture(function fn39259() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 329; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 292; continue; }
              handler = 281;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 170; continue; }
              r5 = 1;
              if (r3 === r5) { block = 161; continue; }
              if (r3 === r4) { block = 142; continue; }
              r9 = r1[0];
              r5 = r9.p;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[14];
              r8 = void 0;
              r5 = Reflect.apply(r7, r8, [r5]);
              r7 = r5.signalOutbox;
              r5 = {type: "dropped", clientMessageId: null};
              r9 = r9[0];
              r5.clientMessageId = r9;
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 142:
              handler = 281;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 161:
              handler = 281;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 170:
              handler = 281;
              r5 = 1;
              if (r3 === r5) { block = 272; continue; }
              if (r3 === r4) { block = 253; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[14];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.forgetOutboxEntry;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 253:
              handler = 281;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 272:
              handler = 281;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 281:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 292:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 315; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 315:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 327:
              handler = -1;
              throw r0;
            case 329:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  return make2627(void 0);
};
