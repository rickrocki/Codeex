// Metro 2939 · useLocalChatSessionSource
module.exports = function(H) {
  // F2940
  function make2940(env) {
    return H.capture(function module2939(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_localAttachmentDrafts = make18885(scope);
      scope[11] = fn_localAttachmentDrafts;
      scope[12] = make18886(scope);
      scope[13] = make18887(scope);
      const fn_localFailureText = make18888(void 0);
      scope[14] = fn_localFailureText;
      scope[15] = make18890(scope);
      scope[16] = make18891(scope);
      scope[17] = make18892(scope);
      scope[18] = make18893(scope);
      scope[19] = make18894(void 0);
      scope[20] = make18895(void 0);
      scope[21] = make18896(scope);
      scope[22] = make18897(scope);
      scope[23] = make18898(void 0);
      scope[24] = make18899(void 0);
      scope[25] = make18900(scope);
      scope[26] = make18901(scope);
      scope[27] = make18902(scope);
      scope[28] = make18903(scope);
      scope[29] = make18904(scope);
      scope[30] = make18905(scope);
      scope[31] = make18906(void 0);
      scope[32] = make18907(void 0);
      scope[33] = make18908(scope);
      scope[34] = make18909(void 0);
      scope[35] = make18910(void 0);
      scope[36] = make18911(void 0);
      scope[37] = make18912(void 0);
      scope[38] = make18913(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LocalAttachmentError = void 0;
      exports.localAttachmentDrafts = fn_localAttachmentDrafts;
      exports.localFailureText = fn_localFailureText;
      exports.useLocalChatSessionSource = make18889(scope);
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
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = [];
      scope[5] = value9;
      const value10 = [];
      scope[6] = value10;
      const value11 = [];
      scope[7] = value11;
      const global_Map = H.globalValue("Map");
      const value12 = Reflect.construct(global_Map, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[8] = value13;
      const global_Map2 = H.globalValue("Map");
      const value14 = Reflect.construct(global_Map2, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[9] = value15;
      const global_Error = H.globalValue("Error");
      const value16 = H.derived(make18914(scope), global_Error);
      scope[39] = value16;
      scope[10] = value16;
      exports.LocalAttachmentError = value16;
      return void 0;
    }, env);
  }

  // F18885 · localAttachmentDrafts
  function make18885(env) {
    return H.capture(function localAttachmentDrafts(arg1) {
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

  // F18886 · _localAttachmentDrafts
  function make18886(env) {
    return H.capture(function _localAttachmentDrafts() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29755(r4);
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

  // F18887 · localAttachmentProblemText
  function make18887(env) {
    return H.capture(function localAttachmentProblemText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r7 = arg1;
      r2 = arg2;
      r3 = r1[10];
      r0 = r7 instanceof r3;
      if (r0) {
        r4 = r7.reason;
        r3 = "read";
        if (!(r4 === r3)) {
          r3 = r7.reason;
          r8 = "file-too-large";
          if (!(r3 === r8)) {
            r3 = r1[0];
            r4 = r1[1];
            r5 = r4[4];
            r0 = void 0;
            r5 = Reflect.apply(r3, r0, [r5]);
            r5 = r5.ATTACHMENT_MAX_TOTAL_BYTES;
            r6 = r3;
          } else {
            r3 = r1[0];
            r9 = r1[1];
            r1 = r9[4];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r5 = r1.ATTACHMENT_MAX_FILE_BYTES;
            r4 = r9;
            r6 = r3;
          }
          r1 = r7.reason;
          r3 = "localAgentChat.composer.totalTooLargeActual";
          if (!(!(r1 === r8))) {
            r3 = "localAgentChat.composer.fileTooLargeActual";
          }
          r1 = {name: null, size: null, limit: null};
          r8 = r7.name;
          r1.name = r8;
          r8 = r4[4];
          r0 = void 0;
          r8 = Reflect.apply(r6, r0, [r8]);
          r8 = r8.formatAttachmentSize;
          r7 = r7.size;
          r7 = Reflect.apply(r8, r0, [r7]);
          r1.size = r7;
          r4 = r4[4];
          r4 = Reflect.apply(r6, r0, [r4]);
          r4 = r4.formatAttachmentSize;
          r4 = Reflect.apply(r4, r0, [r5]);
          r1.limit = r4;
          r1 = Reflect.apply(r2, r0, [r3, r1]);
          return r1;
        }
      }
      r1 = "localAgentChat.composer.errAttachmentRead";
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18888 · localFailureText
  function make18888(env) {
    return H.capture(function localFailureText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg2;
            r1 = arg1;
            switch (r1) {
              case "no-channel": block = 193; break;
              case "no-model": block = 193; break;
              case "http-401": block = 180; break;
              case "http-429": block = 167; break;
              case "http-404": block = 154; break;
              case "http-503": block = 141; break;
              case "host-model-failed": block = 141; break;
              case "timeout": block = 128; break;
              case "network": block = 115; break;
              case "offline": block = 102; break;
              case "aborted": block = 89; break;
              case "attachment-unsupported": block = 76; break;
              case "attachment-read": block = 63; break;
              case "attachment-save": block = 50; break;
              case "context-too-large": block = 37; break;
              case "interrupted": block = 24; break;
              default: block = 206;
            }
            continue;
          case 24:
            r1 = "localAgentChat.composer.errInterrupted";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 37:
            r1 = "localAgentChat.composer.errContextTooLarge";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 50:
            r1 = "localAgentChat.composer.errAttachmentSave";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 63:
            r1 = "localAgentChat.composer.errAttachmentRead";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 76:
            r1 = "localAgentChat.composer.errAttachmentUnsupported";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 89:
            r1 = "localAgentChat.composer.errAborted";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 102:
            r1 = "localAgentChat.composer.errOffline";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 115:
            r1 = "localAgentChat.composer.errNetwork";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 128:
            r1 = "localAgentChat.composer.errTimeout";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 141:
            r1 = "localAgentChat.composer.errHostUnavailable";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 154:
            r1 = "localAgentChat.composer.errHostChannelMissing";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 167:
            r1 = "localAgentChat.composer.errRateLimit";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 180:
            r1 = "localAgentChat.composer.errAuth";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 193:
            r1 = "localAgentChat.composer.errNoChannel";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          case 206:
            r1 = "localAgentChat.composer.errGeneric";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F18889 · useLocalChatSessionSource
  function make18889(env) {
    return H.capture(function useLocalChatSessionSource(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r7 = H.scope(env);
            r16 = arg1;
            r7[0] = r16;
            r4 = arg2;
            r15 = r10[0];
            r13 = r10[1];
            r5 = r13[6];
            r1 = void 0;
            r5 = Reflect.apply(r15, r1, [r5]);
            r5 = r5.c;
            r0 = 46;
            r8 = Reflect.apply(r5, r1, [r0]);
            r12 = "";
            r21 = r12;
            if (r4 === r1) { block = 62; continue; }
            r21 = r4;
          case 62:
            r4 = r13[7];
            r4 = Reflect.apply(r15, r1, [r4]);
            r4 = r4.useLocalChat;
            r17 = Reflect.apply(r4, r1, [r16]);
            r7[1] = r17;
            r5 = r10[4];
            r6 = r5.useState;
            r4 = r13[8];
            r4 = Reflect.apply(r15, r1, [r4]);
            r4 = r4.createChatSessionSource;
            r9 = Reflect.apply(r6, r1, [r4]);
            r4 = r9;
            r6 = H.begin(r4);
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r4 = r6;
            r2 = r4 === r1;
            r4 = void 0;
            if (r2) { block = 140; continue; }
            r4 = r9;
          case 140:
            r7[2] = r4;
            if (r2) { block = 150; continue; }
            H.close(r6, false);
          case 150:
            r6 = r8[0];
            if (!(r6 === r16)) { block = 164; continue; }
            r14 = r8[1];
            block = 200; continue;
          case 164:
            r6 = r13[9];
            r6 = Reflect.apply(r15, r1, [r6]);
            r6 = r6.localDraftKey;
            r6 = Reflect.apply(r6, r1, [r16]);
            r0 = 0;
            r8[r0] = r16;
            r0 = 1;
            r8[r0] = r6;
            r14 = r6;
          case 200:
            r7[3] = r14;
            r18 = r5.useSyncExternalStore;
            r6 = r13[10];
            r6 = Reflect.apply(r15, r1, [r6]);
            r11 = r6.subscribePromoScene;
            r6 = r13[10];
            r6 = Reflect.apply(r15, r1, [r6]);
            r9 = r6.readPromoScene;
            r6 = r13[10];
            r6 = Reflect.apply(r15, r1, [r6]);
            r6 = r6.readPromoScene;
            r6 = Reflect.apply(r18, r1, [r11, r9, r6]);
            r2 = null;
            r3 = r6 == r2;
            r22 = void 0;
            if (r3) { block = 294; continue; }
            r6 = r6.localChats;
            r3 = r6 == r2;
            r22 = void 0;
            if (r3) { block = 294; continue; }
            r22 = r6[r16];
          case 294:
            r7[4] = r22;
            r20 = null;
            if (!r22) { block = 317; continue; }
            r9 = r22.map;
            r6 = r10[38];
            r20 = Reflect.apply(r9, r22, [r6]);
          case 317:
            r11 = r20;
            if (!(r11 == r2)) { block = 349; continue; }
            r6 = r13[11];
            r6 = Reflect.apply(r15, r1, [r6]);
            r9 = r6.localChatMessages;
            r6 = r17.messages;
            r11 = Reflect.apply(r9, r1, [r6]);
          case 349:
            r2 = r22 == r2;
            r6 = void 0;
            if (r2) { block = 372; continue; }
            r18 = r22.some;
            r9 = r10[37];
            r6 = Reflect.apply(r18, r22, [r9]);
          case 372:
            r2 = !r6;
            r6 = r8[2];
            if (!(r6 === r16)) { block = 401; continue; }
            r6 = r8[3];
            if (!(r6 === r22)) { block = 401; continue; }
            r18 = r8[4];
            r9 = r8[5];
            block = 452; continue;
          case 401:
            r6 = make29756(r7);
            r19 = [];
            r19[0] = r22;
            r19[1] = r16;
            r0 = 2;
            r8[r0] = r16;
            r0 = 3;
            r8[r0] = r22;
            r0 = 4;
            r8[r0] = r6;
            r0 = 5;
            r8[r0] = r19;
            r9 = r19;
            r18 = r6;
          case 452:
            r6 = r5.useEffect;
            r6 = Reflect.apply(r6, r1, [r18, r9]);
            r9 = r8[6];
            r6 = r17.sending;
            if (!(r9 === r6)) { block = 495; continue; }
            r6 = r8[7];
            if (!(r6 === r14)) { block = 495; continue; }
            r18 = r8[8];
            r9 = r8[9];
            block = 558; continue;
          case 495:
            r6 = make29757(r7);
            r19 = [];
            r19[0] = r14;
            r22 = r17.sending;
            r19[1] = r22;
            r22 = r17.sending;
            r0 = 6;
            r8[r0] = r22;
            r0 = 7;
            r8[r0] = r14;
            r0 = 8;
            r8[r0] = r6;
            r0 = 9;
            r8[r0] = r19;
            r9 = r19;
            r18 = r6;
          case 558:
            r6 = r5.useEffect;
            r6 = Reflect.apply(r6, r1, [r18, r9]);
            r6 = r8[10];
            if (!(r6 === r14)) { block = 583; continue; }
            r26 = r8[11];
            block = 605; continue;
          case 583:
            r6 = make29758(r7);
            r0 = 10;
            r8[r0] = r14;
            r0 = 11;
            r8[r0] = r6;
            r26 = r6;
          case 605:
            r6 = r8[12];
            if (!(r6 === r14)) { block = 619; continue; }
            r24 = r8[13];
            block = 641; continue;
          case 619:
            r6 = make29759(r7);
            r0 = 12;
            r8[r0] = r14;
            r0 = 13;
            r8[r0] = r6;
            r24 = r6;
          case 641:
            r19 = r10[33];
            r9 = r8[14];
            r6 = r17.sending;
            if (!(r9 === r6)) { block = 665; continue; }
            r18 = r8[15];
            block = 693; continue;
          case 665:
            r6 = make29760(r7);
            r9 = r17.sending;
            r0 = 14;
            r8[r0] = r9;
            r0 = 15;
            r8[r0] = r6;
            r18 = r6;
          case 693:
            r9 = r5.useRef;
            r6 = r13[15];
            r6 = Reflect.apply(r15, r1, [r6]);
            r6 = r6.DEFAULT_IMAGE_LIMITS;
            r22 = Reflect.apply(r9, r1, [r6]);
            r6 = r8[16];
            if (!(r6 === r26)) { block = 748; continue; }
            r6 = r8[17];
            if (!(r6 === r18)) { block = 748; continue; }
            r6 = r8[18];
            if (!(r6 === r24)) { block = 748; continue; }
            r9 = r8[19];
            block = 809; continue;
          case 748:
            r6 = {isSending: null, getAttachments: null, limitsRef: null, setError: null, setAttachments: null};
            r6.isSending = r18;
            r6.getAttachments = r26;
            r6.limitsRef = r22;
            r6.setError = r19;
            r6.setAttachments = r24;
            r0 = 16;
            r8[r0] = r26;
            r0 = 17;
            r8[r0] = r18;
            r0 = 18;
            r8[r0] = r24;
            r0 = 19;
            r8[r0] = r6;
            r9 = r6;
          case 809:
            r6 = r13[16];
            r6 = Reflect.apply(r15, r1, [r6]);
            r6 = r6.useChatMedia;
            r25 = Reflect.apply(r6, r1, [r9]);
            r6 = r8[20];
            if (!(r6 === r17)) { block = 851; continue; }
            r6 = r8[21];
            if (!(r6 === r14)) { block = 851; continue; }
            r23 = r8[22];
            block = 910; continue;
          case 851:
            r6 = H.scope(r7);
            r9 = r10[2];
            r18 = r9.default;
            r9 = make35513(r6);
            r9 = Reflect.apply(r18, r1, [r9]);
            r6[0] = r9;
            r6 = make35514(r6);
            r0 = 20;
            r8[r0] = r17;
            r0 = 21;
            r8[r0] = r14;
            r0 = 22;
            r8[r0] = r6;
            r23 = r6;
          case 910:
            r6 = r8[23];
            if (!(r6 === r17)) { block = 924; continue; }
            r22 = r8[24];
            block = 976; continue;
          case 924:
            r6 = H.scope(r7);
            r9 = r10[2];
            r18 = r9.default;
            r9 = make35515(r6);
            r9 = Reflect.apply(r18, r1, [r9]);
            r6[0] = r9;
            r6 = make35516(r6);
            r0 = 23;
            r8[r0] = r17;
            r0 = 24;
            r8[r0] = r6;
            r22 = r6;
          case 976:
            r6 = r8[25];
            if (!(r6 === r14)) { block = 990; continue; }
            r19 = r8[26];
            block = 1012; continue;
          case 990:
            r6 = make29761(r7);
            r0 = 25;
            r8[r0] = r14;
            r0 = 26;
            r8[r0] = r6;
            r19 = r6;
          case 1012:
            r6 = r8[27];
            if (!(r6 === r17)) { block = 1026; continue; }
            r18 = r8[28];
            block = 1078; continue;
          case 1026:
            r6 = H.scope(r7);
            r9 = r10[2];
            r27 = r9.default;
            r9 = make35517(r6);
            r9 = Reflect.apply(r27, r1, [r9]);
            r6[0] = r9;
            r6 = make35518(r6);
            r0 = 27;
            r8[r0] = r17;
            r0 = 28;
            r8[r0] = r6;
            r18 = r6;
          case 1078:
            r6 = r8[29];
            if (!(r6 === r26)) { block = 1205; continue; }
            r9 = r8[30];
            r6 = r25.attachRecentPhoto;
            if (!(r9 === r6)) { block = 1205; continue; }
            r9 = r8[31];
            r6 = r25.captureImage;
            if (!(r9 === r6)) { block = 1205; continue; }
            r9 = r8[32];
            r6 = r25.pickImage;
            if (!(r9 === r6)) { block = 1205; continue; }
            r9 = r8[33];
            r6 = r25.removeAttachment;
            if (!(r9 === r6)) { block = 1205; continue; }
            r9 = r8[34];
            r6 = r25.retryAttachment;
            if (!(r9 === r6)) { block = 1205; continue; }
            r6 = r8[35];
            if (!(r6 === r24)) { block = 1205; continue; }
            r6 = r8[36];
            if (!(r6 === r23)) { block = 1205; continue; }
            r6 = r8[37];
            if (!(r6 === r22)) { block = 1205; continue; }
            r6 = r8[38];
            if (!(r6 === r19)) { block = 1205; continue; }
            r6 = r8[39];
            if (!(r6 === r18)) { block = 1205; continue; }
            r9 = r8[40];
            block = 1486; continue;
          case 1205:
            r6 = {send: null, stop: null, setInput: null, retry: null, retrySend: null, continueFailed: null, loadOlder: null, showPendingRow: null, dropPendingRow: null, pickImage: null, captureImage: null, attachRecentPhoto: null, removeAttachment: null, retryAttachment: null, getAttachments: null, setAttachments: null, handleQueueAction: null, handleQueueError: null, clearQueueError: null, answerApproval: null, answerQuestion: null};
            r6.send = r23;
            r6.stop = r22;
            r6.setInput = r19;
            r6.retry = r18;
            r27 = r10[29];
            r6.retrySend = r27;
            r27 = r10[27];
            r6.continueFailed = r27;
            r27 = r10[25];
            r6.loadOlder = r27;
            r27 = r10[24];
            r6.showPendingRow = r27;
            r27 = r10[23];
            r6.dropPendingRow = r27;
            r27 = r25.pickImage;
            r6.pickImage = r27;
            r27 = r25.captureImage;
            r6.captureImage = r27;
            r27 = r25.attachRecentPhoto;
            r6.attachRecentPhoto = r27;
            r27 = r25.removeAttachment;
            r6.removeAttachment = r27;
            r27 = r25.retryAttachment;
            r6.retryAttachment = r27;
            r6.getAttachments = r26;
            r6.setAttachments = r24;
            r27 = r10[21];
            r6.handleQueueAction = r27;
            r27 = r10[20];
            r6.handleQueueError = r27;
            r27 = r10[19];
            r6.clearQueueError = r27;
            r27 = r10[17];
            r6.answerApproval = r27;
            r27 = r10[15];
            r6.answerQuestion = r27;
            r0 = 29;
            r8[r0] = r26;
            r26 = r25.attachRecentPhoto;
            r0 = 30;
            r8[r0] = r26;
            r26 = r25.captureImage;
            r0 = 31;
            r8[r0] = r26;
            r26 = r25.pickImage;
            r0 = 32;
            r8[r0] = r26;
            r26 = r25.removeAttachment;
            r0 = 33;
            r8[r0] = r26;
            r25 = r25.retryAttachment;
            r0 = 34;
            r8[r0] = r25;
            r0 = 35;
            r8[r0] = r24;
            r0 = 36;
            r8[r0] = r23;
            r0 = 37;
            r8[r0] = r22;
            r0 = 38;
            r8[r0] = r19;
            r0 = 39;
            r8[r0] = r18;
            r0 = 40;
            r8[r0] = r6;
            r9 = r6;
          case 1486:
            r6 = r13[20];
            r6 = Reflect.apply(r15, r1, [r6]);
            r6 = r6.useStableHandlers;
            r16 = Reflect.apply(r6, r1, [r9, r16]);
            r6 = r5.useRef;
            r6 = Reflect.apply(r6, r1, [r12]);
            r7[5] = r6;
            r9 = r8[41];
            r6 = r17.errorCode;
            if (!(r9 === r6)) { block = 1545; continue; }
            r18 = r8[42];
            r9 = r8[43];
            block = 1597; continue;
          case 1545:
            r6 = make29762(r7);
            r22 = r17.errorCode;
            r19 = [];
            r19[0] = r22;
            r22 = r17.errorCode;
            r0 = 41;
            r8[r0] = r22;
            r0 = 42;
            r8[r0] = r6;
            r0 = 43;
            r8[r0] = r19;
            r9 = r19;
            r18 = r6;
          case 1597:
            r19 = !r2;
            r6 = r5.useEffect;
            r6 = Reflect.apply(r6, r1, [r18, r9]);
            r18 = r17.loading;
            r9 = r4.stage;
            r6 = {title: null, messages: null, presentedByTurn: null, turnFactsByTurn: null, running: null, runningTurn: null, completedTurn: null, interrupted: false, stopAck: "idle", jobs: null, pendingQuestion: null, pendingApproval: null, loading: null, historySettled: null, contentSettled: null, historyBehind: false, error: null};
            r6.title = r21;
            r6.messages = r11;
            r21 = r10[8];
            r6.presentedByTurn = r21;
            r21 = r10[9];
            r6.turnFactsByTurn = r21;
            if (r20) { block = 1666; continue; }
            r19 = r17.sending;
          case 1666:
            r6.running = r19;
            r19 = r10[5];
            r6.jobs = r19;
            r6.loading = r18;
            r2 = !r18;
            r6.historySettled = r2;
            r2 = !r18;
            r6.contentSettled = r2;
            r17 = r17.loadError;
            r6.error = r17;
            r30 = r6;
            r29 = r16;
            r16 = H.spread(r30, r29);
            r2 = false;
            H.own(r6, "hasMore", r2);
            H.own(r6, "loadingOlder", r2);
            r16 = "connected";
            H.own(r6, "streamState", r16);
            r13 = r13[17];
            r13 = Reflect.apply(r15, r1, [r13]);
            r13 = r13.draftTextOf;
            r13 = Reflect.apply(r13, r1, [r14]);
            H.own(r6, "input", r13);
            r11 = r11.length;
            r0 = 0;
            r3 = r11 > r0;
            H.own(r6, "hasMessages", r3);
            r11 = r10[6];
            H.own(r6, "queue", r11);
            H.own(r6, "queueError", r12);
            H.own(r6, "dockQueue", r11);
            H.own(r6, "queueActive", r2);
            H.own(r6, "queuedImmediate", r2);
            r10 = r10[7];
            H.own(r6, "historyWorkflowRuns", r10);
            r6 = Reflect.apply(r9, r4, [r6]);
            r6 = r8[44];
            if (!(r6 === r4)) { block = 1846; continue; }
            r6 = r8[45];
            block = 1868; continue;
          case 1846:
            r7 = make29763(r7);
            r0 = 44;
            r8[r0] = r4;
            r0 = 45;
            r8[r0] = r7;
            r6 = r7;
          case 1868:
            r5 = r5.useEffect;
            r5 = Reflect.apply(r5, r1, [r6]);
            return r4;
        }
      }
    }, env);
  }

  // F18890 · _temp16
  function make18890(env) {
    return H.capture(function _temp16() {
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

  // F18891 · _temp17
  function make18891(env) {
    return H.capture(function _temp17() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29764(r0);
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

  // F18892 · _temp15
  function make18892(env) {
    return H.capture(function _temp15() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F18893 · _temp18
  function make18893(env) {
    return H.capture(function _temp18() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29765(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F18894 · _temp14
  function make18894(env) {
    return H.capture(function _temp14() {
      return void 0;
    }, env);
  }

  // F18895 · _temp13
  function make18895(env) {
    return H.capture(function _temp13(arg1) {
      return void 0;
    }, env);
  }

  // F18896 · _temp12
  function make18896(env) {
    return H.capture(function _temp12() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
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

  // F18897 · _temp19
  function make18897(env) {
    return H.capture(function _temp19() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29766(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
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

  // F18898 · _temp11
  function make18898(env) {
    return H.capture(function _temp11() {
      return void 0;
    }, env);
  }

  // F18899 · _temp10
  function make18899(env) {
    return H.capture(function _temp10() {
      return void 0;
    }, env);
  }

  // F18900 · _temp1
  function make18900(env) {
    return H.capture(function _temp1() {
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

  // F18901 · _temp20
  function make18901(env) {
    return H.capture(function _temp20() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29767(r0);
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

  // F18902 · _temp0
  function make18902(env) {
    return H.capture(function _temp0() {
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

  // F18903 · _temp21
  function make18903(env) {
    return H.capture(function _temp21() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29768(r0);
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

  // F18904 · _temp9
  function make18904(env) {
    return H.capture(function _temp9() {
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

  // F18905 · _temp22
  function make18905(env) {
    return H.capture(function _temp22() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29769(r0);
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

  // F18906 · _temp8
  function make18906(env) {
    return H.capture(function _temp8() {
      return "";
    }, env);
  }

  // F18907 · _temp7
  function make18907(env) {
    return H.capture(function _temp7(arg1) {
      return arg1.preparing;
    }, env);
  }

  // F18908 · _temp6
  function make18908(env) {
    return H.capture(function _temp6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (r3) {
        r1 = env;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[18];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r2 = r1.showToast;
        r1 = {text: null, tone: "warn"};
        r1.text = r3;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F18909 · _temp5
  function make18909(env) {
    return H.capture(function _temp5(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = {key: null, step: null};
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = "promo-local-";
      r1 = arg2;
      r1 = Reflect.apply(r3, r2, [r1]);
      r0.key = r1;
      r1 = arg1;
      r0.step = r1;
      return r0;
    }, env);
  }

  // F18910 · _temp4
  function make18910(env) {
    return H.capture(function _temp4(arg1) {
      const get_state = arg1.state;
      return get_state === "running";
    }, env);
  }

  // F18911 · _temp3
  function make18911(env) {
    return H.capture(function _temp3(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r1 = r1.turnLifecycle;
      r0 = null;
      r0 = r1 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r1.state;
      }
      r1 = "running";
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F18912 · _temp2
  function make18912(env) {
    return H.capture(function _temp2(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r1 = r1.turnLifecycle;
      r0 = null;
      r0 = r1 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r1.state;
      }
      r1 = "running";
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F18913 · _temp
  function make18913(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = {};
      r6 = r1;
      r5 = r2;
      r3 = H.spread(r6, r5);
      r2 = r2.turnLifecycle;
      r0 = null;
      r0 = r2 == r0;
      r4 = void 0;
      if (!(r0)) {
        r4 = r2.state;
      }
      r2 = "done";
      r3 = "running";
      if (!(!(r4 === r3))) {
        r2 = "streaming";
      }
      H.own(r1, "localStatus", r2);
      r2 = "";
      H.own(r1, "localErrorCode", r2);
      r0 = false;
      H.own(r1, "localStopped", r0);
      H.own(r1, "localThinking", r2);
      return r1;
    }, env);
  }

  // F18914 · LocalAttachmentError
  function make18914(env) {
    return H.capture(function LocalAttachmentError(arg1, arg2, arg3) {
      "use strict";
      const get_target = new.target;
      const value = env[39];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.reason = arg1;
      value4.name = arg2;
      value4.size = arg3;
      return value4;
    }, env);
  }

  // F29755
  function make29755(env) {
    return H.capture(function fn29755(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make35510(scope));
    }, env);
  }

  // F29756 · t3
  function make29756(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r7 = r4[4];
      r5 = env.p;
      if (!(r7)) {
        r8 = r5[0];
        r6 = r5[1];
        r6 = r6[12];
        r1 = void 0;
        r6 = Reflect.apply(r8, r1, [r6]);
        r8 = r6.resetLiveSteps;
        r6 = r4[0];
        r6 = Reflect.apply(r8, r1, [r6]);
        return r1;
      }
      r8 = r7.find;
      r6 = r5[36];
      r6 = Reflect.apply(r8, r7, [r6]);
      r1 = null;
      r3 = r6 == r1;
      r2 = void 0;
      r8 = void 0;
      if (!(r3)) {
        r6 = r6.turnLifecycle;
        r3 = r6 == r1;
        r8 = void 0;
        if (!(r3)) {
          r8 = r6.turn;
        }
      }
      if (!(!(r8 == r1))) {
        r8 = null;
      }
      r6 = r7.at;
      r0 = -1;
      r6 = Reflect.apply(r6, r7, [r0]);
      r3 = r6 == r1;
      r9 = void 0;
      if (!(r3)) {
        r6 = r6.turnProcess;
        r3 = r6 == r1;
        r9 = void 0;
        if (!(r3)) {
          r9 = r6.steps;
        }
      }
      if (!(!(r9 == r1))) {
        r9 = [];
      }
      r7 = r9.filter;
      r6 = r5[35];
      r9 = Reflect.apply(r7, r9, [r6]);
      r7 = r9.map;
      r6 = r5[34];
      r12 = Reflect.apply(r7, r9, [r6]);
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[12];
      r5 = Reflect.apply(r6, r2, [r5]);
      r6 = r5.applyLiveSteps;
      r13 = r4[0];
      r11 = true;
      r14 = void 0;
      r10 = r8;
      r5 = Reflect.apply(r6, r14, [r13, r12, r11, r10]);
      r4 = make35511(r4);
      return r4;
    }, env);
  }

  // F29757 · t5
  function make29757(env) {
    return H.capture(function t5() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_writeSending = value4.writeSending;
      const value5 = env[3];
      const value6 = env[1];
      const get_sending = value6.sending;
      get_writeSending(value5, get_sending);
      return make35512(env);
    }, env);
  }

  // F29758 · t7
  function make29758(env) {
    return H.capture(function t7() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_attachmentsOf = value4.attachmentsOf;
      const value5 = env[3];
      return get_attachmentsOf(value5);
    }, env);
  }

  // F29759 · t8
  function make29759(env) {
    return H.capture(function t8(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_writeAttachments = value4.writeAttachments;
      const value5 = env[3];
      return get_writeAttachments(value5, arg1);
    }, env);
  }

  // F29760 · t9
  function make29760(env) {
    return H.capture(function t9() {
      const value = env[1];
      return value.sending;
    }, env);
  }

  // F29761 · t13
  function make29761(env) {
    return H.capture(function t13(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arg1;
      if (!(typeof r3 === "function")) {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[17];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r4 = r2.writeDraft;
        r2 = r1[3];
        r2 = Reflect.apply(r4, r0, [r2, r3]);
      } else {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[17];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.updateDraft;
        r1 = r1[3];
        r1 = Reflect.apply(r2, r0, [r1, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29762 · t16
  function make29762(env) {
    return H.capture(function t16() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[1];
            r1 = r1.errorCode;
            r2 = r2[5];
            if (r1) { block = 34; continue; }
            r3 = "";
            r2.current = r3;
            r0 = void 0;
            return r0;
          case 34:
            r3 = r2.current;
            if (r3 === r1) { block = 304; continue; }
            r2.current = r1;
            r2 = env.p;
            r4 = r2[0];
            r3 = r2[1];
            r2 = r3[18];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2.showToast;
            r3 = r3[19];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.t;
            switch (r1) {
              case "no-channel": block = 263; break;
              case "no-model": block = 263; break;
              case "http-401": block = 252; break;
              case "http-429": block = 241; break;
              case "http-404": block = 230; break;
              case "http-503": block = 219; break;
              case "host-model-failed": block = 219; break;
              case "timeout": block = 208; break;
              case "network": block = 197; break;
              case "offline": block = 186; break;
              case "aborted": block = 175; break;
              case "attachment-unsupported": block = 164; break;
              case "attachment-read": block = 153; break;
              case "attachment-save": block = 139; break;
              case "context-too-large": block = 125; break;
              case "interrupted": block = 111; break;
              default: block = 274;
            }
            continue;
          case 111:
            r1 = "localAgentChat.composer.errInterrupted";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 125:
            r1 = "localAgentChat.composer.errContextTooLarge";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 139:
            r1 = "localAgentChat.composer.errAttachmentSave";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 153:
            r1 = "localAgentChat.composer.errAttachmentRead";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 164:
            r1 = "localAgentChat.composer.errAttachmentUnsupported";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 175:
            r1 = "localAgentChat.composer.errAborted";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 186:
            r1 = "localAgentChat.composer.errOffline";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 197:
            r1 = "localAgentChat.composer.errNetwork";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 208:
            r1 = "localAgentChat.composer.errTimeout";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 219:
            r1 = "localAgentChat.composer.errHostUnavailable";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 230:
            r1 = "localAgentChat.composer.errHostChannelMissing";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 241:
            r1 = "localAgentChat.composer.errRateLimit";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 252:
            r1 = "localAgentChat.composer.errAuth";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 263:
            r1 = "localAgentChat.composer.errNoChannel";
            r3 = Reflect.apply(r4, r0, [r1]);
            block = 283; continue;
          case 274:
            r1 = "localAgentChat.composer.errGeneric";
            r3 = Reflect.apply(r4, r0, [r1]);
          case 283:
            r1 = {text: null, tone: "warn"};
            r1.text = r3;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r0;
          case 304:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29763 · t18
  function make29763(env) {
    return H.capture(function t18() {
      const value = env[2];
      const get_publish = value.publish;
      Reflect.apply(get_publish, value, []);
      return void 0;
    }, env);
  }

  // F29764
  function make29764(env) {
    return H.capture(function fn29764() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35519(scope));
    }, env);
  }

  // F29765
  function make29765(env) {
    return H.capture(function fn29765() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35520(scope));
    }, env);
  }

  // F29766
  function make29766(env) {
    return H.capture(function fn29766() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35521(scope));
    }, env);
  }

  // F29767
  function make29767(env) {
    return H.capture(function fn29767() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35522(scope));
    }, env);
  }

  // F29768
  function make29768(env) {
    return H.capture(function fn29768() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35523(scope));
    }, env);
  }

  // F29769
  function make29769(env) {
    return H.capture(function fn29769() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make35524(scope));
    }, env);
  }

  // F35510 · ?anon_0_
  function make35510(env) {
    return H.capture(function fn35510(arg1) {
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
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1029; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = "file-too-large";
              r16 = void 0;
              r15 = "base64";
              r14 = "total-too-large";
              r13 = "image";
              r12 = "image/";
              r11 = "file";
              r10 = "read";
              r9 = null;
              r8 = env.p;
              if (r19 === r7) { block = 995; continue; }
            case 85:
              handler = 960;
              r2 = r4;
              r1[11] = r4;
              r19 = r1[10];
              if (r18 === r19) { block = 180; continue; }
              if (r5 === r19) { block = 160; continue; }
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 121; continue; }
              r1[7] = r0;
              block = 412; continue;
            case 121:
              handler = 960;
              r1[8] = r18;
              r19 = r1[1];
              H.close(r19, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 151:
              handler = 960;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 160:
              handler = 960;
              r19 = r1[9];
              r6 = r19;
              r1[8] = r18;
              r20 = r1[1];
              H.close(r20, true);
              throw r19;
            case 180:
              handler = 960;
              if (r3 === r5) { block = 951; continue; }
              if (r3 === r4) { block = 932; continue; }
              r1[6] = r8;
              r20 = H.scope(null);
              r1[5] = r20;
              r19 = r1[0];
              r20[2] = r16;
              r20[3] = r16;
              r20[4] = r16;
              r20[5] = r16;
              r21 = [];
              r20[0] = r21;
              r20[1] = r18;
              r1[2] = r19;
              r20 = r19;
              r19 = H.begin(r20);
              r1[2] = r20;
              r1[1] = r19;
            case 258:
              handler = 960;
              r20 = r1[2];
              r19 = r1[1];
              step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
              r1[1] = r19;
              if (r19 === r16) { block = 905; continue; }
              r19 = r1[5];
              r1[8] = r5;
              r19[2] = r20;
              r19 = r19[2];
              r19 = r19.size;
              r1[3] = r19;
              if (!(r19 == r9)) { block = 314; continue; }
              r1[3] = r18;
            case 314:
              handler = 960;
              r20 = r1[5];
              r19 = r1[6];
              r21 = r1[3];
              r20[3] = r21;
              r20 = r20[3];
              r21 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r21, r16, [r19]);
              r19 = r19.ATTACHMENT_MAX_FILE_BYTES;
              if (r20 > r19) { block = 865; continue; }
              r19 = r1[5];
              r19 = r19[2];
              r19 = r19.data;
              r1[4] = r19;
              if (!(r19 == r9)) { block = 420; continue; }
              r19 = r1[5];
              r19 = r19[2];
              r19 = r19.uri;
              if (r19) { block = 795; continue; }
              r19 = "";
              r1[7] = r19;
            case 412:
              handler = 960;
              r19 = r1[7];
              r1[4] = r19;
            case 420:
              handler = 960;
              r20 = r1[5];
              r19 = r1[4];
              r20[4] = r19;
              r21 = r20[4];
              r19 = r1[6];
              if (r21) { block = 473; continue; }
              r22 = r19[10];
              r21 = r20[2];
              r25 = r21.name;
              r23 = void 0;
              r27 = void 0;
              r26 = r10;
              r24 = 0;
              r21 = Reflect.construct(r22, [r26, r25, r24]);
              throw r21;
            case 473:
              handler = 960;
              r22 = r19[0];
              r21 = r19[1];
              r21 = r21[5];
              r21 = Reflect.apply(r22, r16, [r21]);
              r22 = r21.base64ByteLength;
              r21 = r20[4];
              r21 = Reflect.apply(r22, r16, [r21]);
              r20[5] = r21;
              r20 = r20[5];
              r21 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r21, r16, [r19]);
              r19 = r19.ATTACHMENT_MAX_FILE_BYTES;
              if (r20 > r19) { block = 755; continue; }
              r20 = r1[5];
              r19 = r1[6];
              r22 = r20[1];
              r21 = r20[5];
              r21 = r22 + r21;
              r20[1] = r21;
              r20 = r20[1];
              r21 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r21, r16, [r19]);
              r19 = r19.ATTACHMENT_MAX_TOTAL_BYTES;
              if (r20 > r19) { block = 715; continue; }
              r19 = r1[5];
              r21 = r19[0];
              r20 = r21.push;
              r19 = r19[2];
              r22 = r19.mediaType;
              r19 = r22.startsWith;
              r19 = Reflect.apply(r19, r22, [r12]);
              r23 = r11;
              if (!r19) { block = 639; continue; }
              r23 = r13;
            case 639:
              handler = 960;
              r19 = {};
              r22 = r1[5];
              H.own(r19, "kind", r23);
              r23 = r22[2];
              r23 = r23.name;
              H.own(r19, "name", r23);
              r23 = r22[2];
              r23 = r23.mediaType;
              H.own(r19, "mime", r23);
              r23 = r22[5];
              H.own(r19, "size", r23);
              r22 = r22[4];
              H.own(r19, "base64", r22);
              r19 = Reflect.apply(r20, r21, [r19]);
              r1[8] = r18;
              block = 258; continue;
            case 715:
              handler = 960;
              r19 = r1[5];
              r20 = r1[6];
              r21 = r20[10];
              r20 = r19[2];
              r25 = r20.name;
              r24 = r19[1];
              r22 = void 0;
              r27 = void 0;
              r26 = r14;
              r19 = Reflect.construct(r21, [r26, r25, r24]);
              throw r19;
            case 755:
              handler = 960;
              r19 = r1[5];
              r20 = r1[6];
              r21 = r20[10];
              r20 = r19[2];
              r25 = r20.name;
              r24 = r19[5];
              r22 = void 0;
              r27 = void 0;
              r26 = r17;
              r19 = Reflect.construct(r21, [r26, r25, r24]);
              throw r19;
            case 795:
              handler = 960;
              r19 = r1[5];
              r20 = r1[6];
              r20 = r20[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.readFile;
              r19 = r19[2];
              r19 = r19.uri;
              r20 = Reflect.apply(r20, r21, [r19, r15]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 865:
              handler = 960;
              r19 = r1[5];
              r20 = r1[6];
              r21 = r20[10];
              r20 = r19[2];
              r25 = r20.name;
              r24 = r19[3];
              r22 = void 0;
              r27 = void 0;
              r26 = r17;
              r19 = Reflect.construct(r21, [r26, r25, r24]);
              throw r19;
            case 905:
              handler = 960;
              r19 = r1[5];
              r20 = r19[0];
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 932:
              handler = 960;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 951:
              handler = 960;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 960:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[9] = r19;
              r19 = r1[8];
              if (r18 === r19) { block = 986; continue; }
              r1[10] = r5;
              block = 85; continue;
            case 986:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 995:
              handler = -1;
              if (r3 === r5) { block = 1027; continue; }
              if (r3 === r4) { block = 1015; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1015:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1027:
              handler = -1;
              throw r0;
            case 1029:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F35511
  function make35511(env) {
    return H.capture(function fn35511() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_resetLiveSteps = value4.resetLiveSteps;
      const value5 = env[0];
      get_resetLiveSteps(value5);
      return void 0;
    }, env);
  }

  // F35512
  function make35512(env) {
    return H.capture(function fn35512() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_writeSending = value4.writeSending;
      const value5 = env[3];
      return get_writeSending(value5, false);
    }, env);
  }

  // F35513
  function make35513(env) {
    return H.capture(function fn35513(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = arg3;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make37951(scope));
    }, env);
  }

  // F35514 · t11
  function make35514(env) {
    return H.capture(function t11(arg1, arg2, arg3) {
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

  // F35515
  function make35515(env) {
    return H.capture(function fn35515() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37952(scope));
    }, env);
  }

  // F35516 · t12
  function make35516(env) {
    return H.capture(function t12() {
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

  // F35517
  function make35517(env) {
    return H.capture(function fn35517() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37953(scope));
    }, env);
  }

  // F35518 · t14
  function make35518(env) {
    return H.capture(function t14() {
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

  // F35519 · ?anon_0_
  function make35519(env) {
    return H.capture(function fn35519() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35520 · ?anon_0_
  function make35520(env) {
    return H.capture(function fn35520() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35521 · ?anon_0_
  function make35521(env) {
    return H.capture(function fn35521() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35522 · ?anon_0_
  function make35522(env) {
    return H.capture(function fn35522() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35523 · ?anon_0_
  function make35523(env) {
    return H.capture(function fn35523() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35524 · ?anon_0_
  function make35524(env) {
    return H.capture(function fn35524() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37951 · ?anon_0_
  function make37951(env) {
    return H.capture(function fn37951(arg1, arg2, arg3) {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1006; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = globalThis;
              r10 = "";
              r9 = null;
              r8 = env.p;
              if (r14 === r7) { block = 972; continue; }
            case 57:
              handler = 937;
              r2 = r4;
              r1[9] = r4;
              r14 = r1[8];
              if (r13 === r14) { block = 623; continue; }
              if (r5 === r14) { block = 500; continue; }
              if (r4 === r14) { block = 197; continue; }
              if (r3 === r5) { block = 188; continue; }
              if (r3 === r4) { block = 165; continue; }
              r14 = r1[4];
              r14[2] = r0;
              r1[7] = r13;
              r15 = r1[5];
              r15 = r15.p;
              r17 = r15[1];
              r16 = r17.send;
              r15 = r14[1];
              r14 = r14[2];
              r15 = Reflect.apply(r16, r17, [r15, r14]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 165:
              handler = 937;
              r1[7] = r13;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 188:
              handler = 937;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 197:
              handler = 937;
              if (r3 === r5) { block = 491; continue; }
              if (r3 === r4) { block = 472; continue; }
              r14 = r1[4];
              r14[4] = r0;
              r15 = r14[4];
              if (r15) { block = 340; continue; }
              r18 = r1[5];
              r17 = r18.p.p;
              r16 = r17[0];
              r15 = r17[1];
              r15 = r15[18];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r15.showToast;
              r15 = {text: null, tone: "warn"};
              r19 = r17[14];
              r18 = r18.p;
              r18 = r18[1];
              r18 = r18.errorCode;
              r20 = r17[0];
              r17 = r17[1];
              r17 = r17[19];
              r17 = Reflect.apply(r20, r12, [r17]);
              r17 = r17.t;
              r17 = Reflect.apply(r19, r12, [r18, r17]);
              r15.text = r17;
              r15 = Reflect.apply(r16, r12, [r15]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 340:
              handler = 937;
              r14 = r14[0];
              if (!(r14 === r12)) { block = 453; continue; }
              r14 = r1[5];
              r15 = r14.p.p;
              r17 = r15[0];
              r16 = r15[1];
              r16 = r16[17];
              r16 = Reflect.apply(r17, r12, [r16]);
              r18 = r16.updateDraft;
              r14 = r14.p;
              r17 = r14[3];
              r16 = r15[31];
              r16 = Reflect.apply(r18, r12, [r17, r16]);
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[14];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r15.writeAttachments;
              r15 = r14[3];
              r14 = [];
              r14 = Reflect.apply(r16, r12, [r15, r14]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 453:
              handler = 937;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 472:
              handler = 937;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 491:
              handler = 937;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 500:
              handler = 937;
              r17 = r1[4];
              r14 = r1[5];
              r15 = r1[6];
              r6 = r15;
              r1[7] = r13;
              r17[3] = r15;
              r16 = r14.p.p;
              r15 = r16[0];
              r14 = r16[1];
              r14 = r14[18];
              r14 = Reflect.apply(r15, r12, [r14]);
              r15 = r14.showToast;
              r14 = {text: null, tone: "warn"};
              r18 = r16[13];
              r17 = r17[3];
              r19 = r16[0];
              r16 = r16[1];
              r16 = r16[19];
              r16 = Reflect.apply(r19, r12, [r16]);
              r16 = r16.t;
              r16 = Reflect.apply(r18, r12, [r17, r16]);
              r14.text = r16;
              r14 = Reflect.apply(r15, r12, [r14]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 623:
              handler = 937;
              if (r3 === r5) { block = 928; continue; }
              if (r3 === r4) { block = 909; continue; }
              r1[5] = r8;
              r14 = H.scope(null);
              r1[4] = r14;
              r15 = r1[0];
              r16 = r1[1];
              r14[0] = r16;
              r14[1] = r12;
              r14[2] = r12;
              r14[3] = r12;
              r14[4] = r12;
              r1[2] = r16;
              if (!(r16 == r9)) { block = 764; continue; }
              r1[3] = r15;
              if (!(r15 == r9)) { block = 699; continue; }
              r1[3] = r10;
            case 699:
              handler = 937;
              r17 = r1[3];
              r15 = r8.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[17];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r15.draftTextOf;
              r15 = r8.p;
              r15 = r15[3];
              r16 = Reflect.apply(r16, r12, [r15]);
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r10, [r17, r16]);
              r1[2] = r15;
            case 764:
              handler = 937;
              r17 = r1[2];
              r14[1] = r17;
              r14 = r8.p.p;
              r16 = r14[0];
              r15 = r14[1];
              r15 = r15[14];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r15.attachmentsOf;
              r15 = r8.p;
              r15 = r15[3];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r17.trim;
              r16 = Reflect.apply(r16, r17, []);
              if (r16) { block = 833; continue; }
              r16 = r15.length;
              if (r16 === r13) { block = 890; continue; }
            case 833:
              handler = 937;
              r17 = r15.some;
              r16 = r14[32];
              r16 = Reflect.apply(r17, r15, [r16]);
              if (r16) { block = 890; continue; }
              r1[7] = r5;
              r14 = r14[11];
              r15 = Reflect.apply(r14, r12, [r15]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 890:
              handler = 937;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 909:
              handler = 937;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 928:
              handler = 937;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 937:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[6] = r14;
              r14 = r1[7];
              if (r13 === r14) { block = 963; continue; }
              r1[8] = r5;
              block = 57; continue;
            case 963:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 972:
              handler = -1;
              if (r3 === r5) { block = 1004; continue; }
              if (r3 === r4) { block = 992; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 992:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1004:
              handler = -1;
              throw r0;
            case 1006:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F37952 · ?anon_0_
  function make37952(env) {
    return H.capture(function fn37952() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 170; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 133; continue; }
              handler = 122;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 113; continue; }
              if (r3 === r4) { block = 94; continue; }
              r5 = env.p;
              r5 = r5.p;
              r7 = r5[1];
              r5 = r7.stop;
              r5 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 94:
              handler = 122;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 113:
              handler = 122;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 122:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 133:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 168; continue; }
              if (r3 === r4) { block = 156; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 156:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 168:
              handler = -1;
              throw r0;
            case 170:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37953 · ?anon_0_
  function make37953(env) {
    return H.capture(function fn37953() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 170; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 133; continue; }
              handler = 122;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 113; continue; }
              if (r3 === r4) { block = 94; continue; }
              r5 = env.p;
              r5 = r5.p;
              r7 = r5[1];
              r5 = r7.reload;
              r5 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 94:
              handler = 122;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 113:
              handler = 122;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 122:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 133:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 168; continue; }
              if (r3 === r4) { block = 156; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 156:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 168:
              handler = -1;
              throw r0;
            case 170:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2940(void 0);
};
