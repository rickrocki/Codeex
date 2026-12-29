// Metro 1473 · applyToolResultPatches
module.exports = function(H) {
  // F1474
  function make1474(env) {
    return H.capture(function module1473(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make10517(void 0);
      scope[3] = make10518(scope);
      const fn_applyToolResultPatches = make10520(scope);
      scope[4] = fn_applyToolResultPatches;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyToolResultPatches = fn_applyToolResultPatches;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make10524(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "bySeq", value2]);
      exports.mergeAuthoritativeHistory = make10522(scope);
      exports.messageFromEvent = make10515(scope);
      exports.patchToolResultState = make10519(scope);
      exports.toolResultStateFromEvent = make10516(scope);
      exports.upsertMessages = make10521(scope);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make10525(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "upsertMessagesMany", value3]);
      exports.wakeMessageFromEvent = make10523(scope);
      scope[5] = "mobile:";
      return void 0;
    }, env);
  }

  // F10515 · messageFromEvent
  function make10515(env) {
    return H.capture(function messageFromEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r5 = r4.type;
            r3 = "user/message";
            if (r5 === r3) { block = 72; continue; }
            r6 = r4.type;
            r3 = "assistant/message";
            r5 = null;
            if (!(r6 === r3)) { block = 77; continue; }
            r3 = r4.data;
            r5 = null;
            if (!r3) { block = 77; continue; }
            r3 = r4.data;
            r3 = r3.message;
            r5 = null;
            if (!r3) { block = 77; continue; }
            r3 = r4.data;
            r5 = r3.message;
            block = 77; continue;
          case 72:
            r5 = r4.data;
          case 77:
            if (r5) { block = 84; continue; }
            r2 = null;
            return r2;
          case 84:
            r14 = env;
            r12 = r14[0];
            r7 = r14[1];
            r3 = r7[1];
            r1 = void 0;
            r3 = Reflect.apply(r12, r1, [r3]);
            r6 = r3.asBlocks;
            r3 = r5.content;
            r11 = Reflect.apply(r6, r1, [r3]);
            r3 = r7[1];
            r3 = Reflect.apply(r12, r1, [r3]);
            r3 = r3.extractText;
            r8 = Reflect.apply(r3, r1, [r11]);
            r3 = r5.role;
            r6 = "user";
            r13 = r8;
            if (!(r3 === r6)) { block = 178; continue; }
            r3 = r7[2];
            r3 = Reflect.apply(r12, r1, [r3]);
            r3 = r3.stripPhotoCaptionLines;
            r13 = Reflect.apply(r3, r1, [r8]);
          case 178:
            r3 = r7[1];
            r3 = Reflect.apply(r12, r1, [r3]);
            r3 = r3.extractImages;
            r9 = Reflect.apply(r3, r1, [r11]);
            r3 = r7[1];
            r3 = Reflect.apply(r12, r1, [r3]);
            r3 = r3.extractUnavailableImages;
            r10 = Reflect.apply(r3, r1, [r11]);
            r8 = r11.some;
            r3 = make22675(r1);
            r3 = Reflect.apply(r8, r11, [r3]);
            if (r13) { block = 263; continue; }
            r8 = r9.length;
            r0 = 0;
            if (!(r8 === r0)) { block = 263; continue; }
            r8 = r10.length;
            if (!(r8 === r0)) { block = 263; continue; }
            if (r3) { block = 263; continue; }
            r2 = null;
            return r2;
          case 263:
            r3 = r4.data;
            r16 = void 0;
            if (!r3) { block = 303; continue; }
            r3 = r4.data;
            r3 = r3.turn;
            r16 = void 0;
            if (!(typeof r3 === "number")) { block = 303; continue; }
            r3 = r4.data;
            r16 = r3.turn;
          case 303:
            r3 = r5.role;
            r17 = void 0;
            if (!(r3 === r6)) { block = 452; continue; }
            r15 = r5.source;
            if (!r5) { block = 350; continue; }
            if (!(typeof r5 === "object")) { block = 350; continue; }
            r3 = r5.clientMessageId;
            if (!(typeof r3 === "string")) { block = 350; continue; }
            if (r3) { block = 449; continue; }
          case 350:
            r3 = void 0;
            if (!r15) { block = 449; continue; }
            r3 = void 0;
            if (!(typeof r15 === "object")) { block = 449; continue; }
            r8 = r15.kind;
            r3 = void 0;
            if (!(r8 === r6)) { block = 449; continue; }
            r8 = r15.rpcId;
            r3 = void 0;
            if (!(typeof r8 === "string")) { block = 449; continue; }
            r18 = r15.rpcId;
            r8 = r18.startsWith;
            r14 = r14[5];
            r18 = Reflect.apply(r8, r18, [r14]);
            r8 = void 0;
            if (!r18) { block = 446; continue; }
            r18 = r15.rpcId;
            r15 = r18.slice;
            r14 = r14.length;
            r14 = Reflect.apply(r15, r18, [r14]);
            if (r14) { block = 443; continue; }
            r14 = void 0;
          case 443:
            r8 = r14;
          case 446:
            r3 = r8;
          case 449:
            r17 = r3;
          case 452:
            r3 = {id: null, role: null};
            r8 = globalThis;
            r15 = H.globalValue("String");
            r14 = r5.id;
            r14 = Reflect.apply(r15, r1, [r14]);
            r3.id = r14;
            r15 = r5.role;
            r14 = "assistant";
            if (!(r15 === r6)) { block = 496; continue; }
            r14 = r6;
          case 496:
            r3.role = r14;
            if (r17) { block = 507; continue; }
            r14 = {};
            block = 520; continue;
          case 507:
            r15 = {clientMessageId: null};
            r15.clientMessageId = r17;
            r14 = r15;
          case 520:
            r20 = r3;
            r19 = r14;
            r14 = H.spread(r20, r19);
            r14 = r7[3];
            r14 = Reflect.apply(r12, r1, [r14]);
            r14 = r14.turnFactsOf;
            r19 = Reflect.apply(r14, r1, [r5]);
            r20 = r3;
            r14 = H.spread(r20, r19);
            r14 = r5.turn;
            if (typeof r14 === "number") { block = 593; continue; }
            if (!(r16 === r1)) { block = 578; continue; }
            r14 = {};
            block = 591; continue;
          case 578:
            r15 = {turn: null};
            r15.turn = r16;
            r14 = r15;
          case 591:
            block = 611; continue;
          case 593:
            r15 = {turn: null};
            r16 = r5.turn;
            r15.turn = r16;
            r14 = r15;
          case 611:
            r20 = r3;
            r19 = r14;
            r14 = H.spread(r20, r19);
            H.own(r3, "text", r13);
            r7 = r7[1];
            r7 = Reflect.apply(r12, r1, [r7]);
            r7 = r7.parseChatBlocks;
            r7 = Reflect.apply(r7, r1, [r11]);
            H.own(r3, "blocks", r7);
            r7 = r9.length;
            r0 = 0;
            r2 = r7 > r0;
            r7 = void 0;
            if (!r2) { block = 672; continue; }
            r7 = r9;
          case 672:
            H.own(r3, "images", r7);
            r7 = r10.length;
            if (r7 > r0) { block = 691; continue; }
            r7 = {};
            block = 704; continue;
          case 691:
            r9 = {unavailableImages: null};
            r9.unavailableImages = r10;
            r7 = r9;
          case 704:
            r20 = r3;
            r19 = r7;
            r7 = H.spread(r20, r19);
            r7 = r4.seq;
            H.own(r3, "seq", r7);
            r7 = r4.time;
            H.own(r3, "time", r7);
            r5 = r5.role;
            if (r5 === r6) { block = 1060; continue; }
            r5 = r4.data;
            r4 = null;
            if (!r5) { block = 793; continue; }
            r6 = r5.usage;
            r4 = null;
            if (!(typeof r6 === "object")) { block = 793; continue; }
            r6 = r5.usage;
            r4 = null;
            if (r6 === r4) { block = 793; continue; }
            r4 = r5.usage;
          case 793:
            r6 = void 0;
            if (!r4) { block = 1038; continue; }
            r5 = r4.inputTokens;
            r7 = 0;
            if (!(typeof r5 === "number")) { block = 841; continue; }
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r5]);
            r7 = 0;
            if (!r9) { block = 841; continue; }
            r7 = r5;
          case 841:
            r5 = {uncachedInputTokens: null, outputTokens: null, cacheReadTokens: null, cacheWriteTokens: null};
            r5.uncachedInputTokens = r7;
            r9 = r4.outputTokens;
            r7 = 0;
            if (!(typeof r9 === "number")) { block = 895; continue; }
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r9]);
            r7 = 0;
            if (!r10) { block = 895; continue; }
            r7 = r9;
          case 895:
            r5.outputTokens = r7;
            r9 = r4.cacheReadTokens;
            r7 = 0;
            if (!(typeof r9 === "number")) { block = 939; continue; }
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r9]);
            r7 = 0;
            if (!r10) { block = 939; continue; }
            r7 = r9;
          case 939:
            r5.cacheReadTokens = r7;
            r7 = r4.cacheWriteTokens;
            r4 = 0;
            if (!(typeof r7 === "number")) { block = 983; continue; }
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r7]);
            r4 = 0;
            if (!r8) { block = 983; continue; }
            r4 = r7;
          case 983:
            r5.cacheWriteTokens = r4;
            r4 = r5.uncachedInputTokens;
            if (r4 > r0) { block = 1032; continue; }
            r4 = r5.outputTokens;
            if (r4 > r0) { block = 1032; continue; }
            r4 = r5.cacheReadTokens;
            if (r4 > r0) { block = 1032; continue; }
            r4 = r5.cacheWriteTokens;
            r2 = r4 > r0;
            r4 = void 0;
            if (!r2) { block = 1035; continue; }
          case 1032:
            r4 = r5;
          case 1035:
            r6 = r4;
          case 1038:
            if (r6) { block = 1045; continue; }
            r4 = {};
            block = 1058; continue;
          case 1045:
            r5 = {usage: null};
            r5.usage = r6;
            r4 = r5;
          case 1058:
            block = 1062; continue;
          case 1060:
            r4 = {};
          case 1062:
            r20 = r3;
            r19 = r4;
            r4 = H.spread(r20, r19);
            return r3;
        }
      }
    }, env);
  }

  // F10516 · toolResultStateFromEvent
  function make10516(env) {
    return H.capture(function toolResultStateFromEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r6 = r5.data;
            if (!r6) { block = 544; continue; }
            r5 = r6.message;
            if (!r5) { block = 544; continue; }
            r5 = r6.message;
            r5 = r5.source;
            if (!r5) { block = 544; continue; }
            r5 = r6.message;
            r5 = r5.source;
            r5 = r5.callId;
            if (!(typeof r5 === "string")) { block = 544; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r5 = r6.message;
            r5 = r5.content;
            r5 = Reflect.apply(r8, r9, [r5]);
            if (r5) { block = 102; continue; }
            r10 = [];
            block = 112; continue;
          case 102:
            r5 = r6.message;
            r10 = r5.content;
          case 112:
            r8 = r10[0];
            r9 = r10.length;
            r3 = null;
            r0 = 1;
            r5 = null;
            if (!(r9 === r0)) { block = 165; continue; }
            r5 = null;
            if (!r8) { block = 165; continue; }
            r5 = null;
            if (!(typeof r8 === "object")) { block = 165; continue; }
            r9 = r8.type;
            r5 = null;
            if (typeof r9 === "string") { block = 165; continue; }
            r5 = r8;
          case 165:
            if (!r5) { block = 192; continue; }
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r7 = r5.content;
            r7 = Reflect.apply(r8, r9, [r7]);
            if (r7) { block = 201; continue; }
          case 192:
            if (!r5) { block = 199; continue; }
            r10 = [];
          case 199:
            block = 206; continue;
          case 201:
            r10 = r5.content;
          case 206:
            if (r5) { block = 228; continue; }
            r7 = r6.message;
            r7 = r7.isError;
            r1 = true;
            r2 = r7 === r1;
            block = 261; continue;
          case 228:
            r5 = r5.isError;
            r4 = true;
            r1 = r5 === r4;
            if (r1) { block = 258; continue; }
            r5 = r6.message;
            r5 = r5.isError;
            r1 = r5 === r4;
          case 258:
            r2 = r1;
          case 261:
            r5 = env;
            r8 = r10.filter;
            r1 = void 0;
            r7 = make22676(r1);
            r9 = Reflect.apply(r8, r10, [r7]);
            r8 = r9.map;
            r7 = make22677(r1);
            r9 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.join;
            r7 = "";
            r9 = Reflect.apply(r8, r9, [r7]);
            r11 = r5[0];
            r7 = r5[1];
            r5 = r7[1];
            r5 = Reflect.apply(r11, r1, [r5]);
            r8 = r5.extractImages;
            r5 = r7[1];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.asBlocks;
            r5 = Reflect.apply(r5, r1, [r10]);
            r8 = Reflect.apply(r8, r1, [r5]);
            r5 = r6.error;
            r10 = void 0;
            if (!r5) { block = 398; continue; }
            r5 = r6.error;
            r5 = r5.code;
            r10 = void 0;
            if (!(typeof r5 === "string")) { block = 398; continue; }
            r5 = r6.error;
            r10 = r5.code;
          case 398:
            r5 = {callId: null, state: null};
            r12 = r6.message;
            r12 = r12.source;
            r12 = r12.callId;
            r5.callId = r12;
            r7 = r7[4];
            r7 = Reflect.apply(r11, r1, [r7]);
            r7 = r7.toolResultState;
            if (r2) { block = 451; continue; }
            r6 = r6.error;
            r2 = r6 != r3;
          case 451:
            r6 = {isError: null, code: null};
            r6.isError = r2;
            r6.code = r10;
            r6 = Reflect.apply(r7, r1, [r6]);
            r5.state = r6;
            if (r9) { block = 481; continue; }
            r6 = {};
            block = 494; continue;
          case 481:
            r7 = {output: null};
            r7.output = r9;
            r6 = r7;
          case 494:
            r14 = r5;
            r13 = r6;
            r6 = H.spread(r14, r13);
            r6 = r8.length;
            r0 = 0;
            if (r6 > r0) { block = 519; continue; }
            r6 = {};
            block = 532; continue;
          case 519:
            r7 = {images: null};
            r7.images = r8;
            r6 = r7;
          case 532:
            r14 = r5;
            r13 = r6;
            r6 = H.spread(r14, r13);
            return r5;
          case 544:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F10517 · changedPathsOf
  function make10517(env) {
    return H.capture(function changedPathsOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg2;
              r7 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              if (r0) { block = 22; continue; }
              r1 = [];
              return r1;
            case 22:
              handler = -1;
              r2 = arg1;
              r1 = "write";
              if (r2 === r1) { block = 416; continue; }
              r1 = "edit";
              if (r2 === r1) { block = 416; continue; }
              r1 = "apply_patch";
              if (!(r2 === r1)) { block = 410; continue; }
              r1 = r0.input;
              if (typeof r1 === "string") { block = 100; continue; }
              r1 = r0.patch;
              r3 = "";
              if (!(typeof r1 === "string")) { block = 98; continue; }
              r3 = r0.patch;
            case 98:
              handler = -1;
              block = 106; continue;
            case 100:
              handler = -1;
              r3 = r0.input;
            case 106:
              handler = -1;
              r5 = [];
              if (r3) { block = 115; continue; }
              return r5;
            case 115:
              handler = -1;
              r11 = false;
              r2 = r3.split;
              r1 = new RegExp("\\r?\\n", "");
              r1 = Reflect.apply(r2, r3, [r1]);
              r4 = r1;
              r2 = H.begin(r4);
              r1 = "*** Update";
              r3 = 0;
            case 155:
              handler = -1;
              r12 = r4;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r12 = r2;
              if (r12 === r7) { block = 356; continue; }
              handler = 349;
              r12 = r13.trim;
              r14 = Reflect.apply(r12, r13, []);
              r10 = r14;
              r13 = new RegExp("^\\*\\*\\* (?:Add|Update) File:\\s*(.+)$", "");
              r12 = r13.exec;
              r12 = Reflect.apply(r12, r13, [r14]);
              r9 = r12;
              if (r12) { block = 305; continue; }
              r14 = new RegExp("^\\*\\*\\* Move to:\\s*(.+)$", "");
              r13 = r14.exec;
              r12 = r10;
              r12 = Reflect.apply(r13, r14, [r12]);
              r8 = r12;
              if (!r12) { block = 300; continue; }
              r12 = r11;
              if (!r12) { block = 272; continue; }
              r12 = r5.length;
              if (!(r12 > r3)) { block = 272; continue; }
              r12 = r5.pop;
              r12 = Reflect.apply(r12, r5, []);
            case 272:
              handler = 349;
              r13 = r5.push;
              r12 = r8;
              r14 = r12[1];
              r12 = r14.trim;
              r12 = Reflect.apply(r12, r14, []);
              r12 = Reflect.apply(r13, r5, [r12]);
              r11 = false;
            case 300:
              handler = 349;
              block = 155; continue;
            case 305:
              handler = 349;
              r13 = r5.push;
              r12 = r9;
              r14 = r12[1];
              r12 = r14.trim;
              r12 = Reflect.apply(r12, r14, []);
              r12 = Reflect.apply(r13, r5, [r12]);
              r13 = r10;
              r12 = r13.startsWith;
              r11 = Reflect.apply(r12, r13, [r1]);
              block = 155; continue;
            case 349:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 356:
              handler = -1;
              r1 = globalThis;
              r2 = H.globalValue("Set");
              r4 = r5.filter;
              r1 = H.globalValue("Boolean");
              r17 = Reflect.apply(r4, r5, [r1]);
              r4 = void 0;
              r18 = r4;
              r2 = Reflect.construct(r2, [r17]);
              r1 = [];
              r16 = H.isObject(r2) ? r2 : r4;
              r17 = r1;
              r15 = 0;
              r2 = H.append(r17, r16, r15);
              return r1;
            case 410:
              handler = -1;
              r1 = [];
              return r1;
            case 416:
              handler = -1;
              r1 = r0.file_path;
              if (typeof r1 === "string") { block = 454; continue; }
              r1 = r0.path;
              r2 = "";
              if (!(typeof r1 === "string")) { block = 452; continue; }
              r2 = r0.path;
            case 452:
              handler = -1;
              block = 460; continue;
            case 454:
              handler = -1;
              r2 = r0.file_path;
            case 460:
              handler = -1;
              if (r2) { block = 469; continue; }
              r0 = [];
              block = 480; continue;
            case 469:
              handler = -1;
              r1 = [];
              r1[0] = r2;
              r0 = r1;
            case 480:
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

  // F10518 · applyPatchToMessage
  function make10518(env) {
    return H.capture(function applyPatchToMessage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = H.scope(null);
              r0 = arg1;
              r1 = arg2;
              r8 = void 0;
              r9 = void 0;
              r3 = r1.callId;
              r2[0] = r3;
              r5 = r1.state;
              r2[1] = r5;
              r11 = r1.output;
              r2[2] = r11;
              r4 = r1.images;
              r2[3] = r4;
              r10 = r0.blocks;
              r1 = null;
              r3 = r10 == r1;
              r7 = void 0;
              if (r3) { block = 88; continue; }
              r6 = r10.findIndex;
              r3 = make22678(r2);
              r7 = Reflect.apply(r6, r10, [r3]);
            case 88:
              handler = -1;
              if (!(r7 == r1)) { block = 98; continue; }
              r7 = -1;
            case 98:
              handler = -1;
              r6 = 0;
              if (r7 < r6) { block = 494; continue; }
              r3 = r0.blocks;
              r7 = r3[r7];
              r2[4] = r7;
              r10 = r7.type;
              r3 = "tool-call";
              if (!(r10 === r3)) { block = 492; continue; }
              r3 = r7.argsRaw;
              r13 = null;
              if (!r3) { block = 159; continue; }
              r3 = make22679(r2);
              r13 = Reflect.apply(r3, r8, []);
            case 159:
              handler = -1;
              r3 = "ok";
              if (r5 === r3) { block = 173; continue; }
              r10 = [];
              block = 191; continue;
            case 173:
              handler = -1;
              r3 = env;
              r12 = r3[2];
              r3 = r7.name;
              r10 = Reflect.apply(r12, r8, [r3, r13]);
            case 191:
              handler = -1;
              r3 = r7.state;
              r3 = r3 !== r5;
              if (r3) { block = 223; continue; }
              r5 = r11 !== r8;
              if (!r5) { block = 220; continue; }
              r7 = r7.output;
              r5 = r7 !== r11;
            case 220:
              handler = -1;
              r3 = r5;
            case 223:
              handler = -1;
              if (r3) { block = 230; continue; }
              r3 = r4 !== r8;
            case 230:
              handler = -1;
              if (r3) { block = 242; continue; }
              r4 = r10.length;
              r3 = r4 > r6;
            case 242:
              handler = -1;
              if (r3) { block = 247; continue; }
              return r0;
            case 247:
              handler = -1;
              r3 = globalThis;
              r5 = H.globalValue("Set");
              r3 = r0.producedFiles;
              if (!(r3 == r1)) { block = 269; continue; }
              r3 = [];
            case 269:
              handler = -1;
              r4 = void 0;
              r17 = r4;
              r16 = r3;
              r3 = Reflect.construct(r5, [r16]);
              r7 = H.isObject(r3) ? r3 : r4;
              r4 = [];
              r3 = r10;
              r5 = H.begin(r3);
            case 297:
              handler = -1;
              r10 = r3;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r10 = r5;
              if (r10 === r8) { block = 361; continue; }
              handler = 354;
              r9 = r11;
              r10 = r7.has;
              r10 = Reflect.apply(r10, r7, [r11]);
              if (r10) { block = 352; continue; }
              r10 = r7.add;
              r11 = r9;
              r10 = Reflect.apply(r10, r7, [r11]);
              r10 = r4.push;
              r10 = Reflect.apply(r10, r4, [r11]);
              block = 297; continue;
            case 352:
              handler = 354;
              block = 297; continue;
            case 354:
              handler = -1;
              r3 = caught;
              H.close(r5, true);
              throw r3;
            case 361:
              handler = -1;
              r3 = r4.length;
              if (r3 > r6) { block = 378; continue; }
              r5 = r0.producedFiles;
              block = 421; continue;
            case 378:
              handler = -1;
              r3 = r0.producedFiles;
              if (!(r3 == r1)) { block = 392; continue; }
              r3 = [];
            case 392:
              handler = -1;
              r1 = [];
              r16 = r1;
              r15 = r3;
              r14 = 0;
              r14 = H.append(r16, r15, r14);
              r16 = r1;
              r15 = r4;
              r3 = H.append(r16, r15, r14);
              r5 = r1;
            case 421:
              handler = -1;
              r1 = {};
              r16 = r1;
              r15 = r0;
              r3 = H.spread(r16, r15);
              if (r5) { block = 440; continue; }
              r3 = {};
              block = 453; continue;
            case 440:
              handler = -1;
              r4 = {producedFiles: null};
              r4.producedFiles = r5;
              r3 = r4;
            case 453:
              handler = -1;
              r16 = r1;
              r15 = r3;
              r3 = H.spread(r16, r15);
              r4 = r0.blocks;
              r3 = r4.map;
              r2 = make22680(r2);
              r2 = Reflect.apply(r3, r4, [r2]);
              H.own(r1, "blocks", r2);
              return r1;
            case 492:
              handler = -1;
              return r0;
            case 494:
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

  // F10519 · patchToolResultState
  function make10519(env) {
    return H.capture(function patchToolResultState(arg1, arg2, arg3, arg4, arg5) {
      const value = env[4];
      const value2 = {callId: null, state: null, output: null, images: null};
      value2.callId = arg2;
      value2.state = arg3;
      value2.output = arg4;
      value2.images = arg5;
      const value3 = [];
      value3[0] = value2;
      return value(arg1, value3);
    }, env);
  }

  // F10520 · applyToolResultPatches
  function make10520(env) {
    return H.capture(function applyToolResultPatches(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r0 = arg1;
              r8 = arg2;
              r1[0] = r8;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              if (!r8) { block = 215; continue; }
              r3 = r8.length;
              r2 = 0;
              if (r3 === r2) { block = 215; continue; }
              r2 = globalThis;
              r2 = H.globalValue("Map");
              r3 = void 0;
              r14 = r3;
              r2 = Reflect.construct(r2, []);
              r4 = H.isObject(r2) ? r2 : r3;
              r1[1] = r4;
              r2 = r8;
              r3 = H.begin(r2);
            case 72:
              handler = -1;
              r8 = r2;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r9 = r3;
              if (r9 === r5) { block = 166; continue; }
              handler = 159;
              r7 = r8;
              r9 = r4.get;
              r8 = r8.callId;
              r8 = Reflect.apply(r9, r4, [r8]);
              r6 = r8;
              if (r8) { block = 141; continue; }
              r10 = r4.set;
              r11 = r7;
              r9 = r11.callId;
              r8 = [];
              r8[0] = r11;
              r8 = Reflect.apply(r10, r4, [r9, r8]);
              block = 157; continue;
            case 141:
              handler = 159;
              r10 = r6;
              r9 = r10.push;
              r8 = r7;
              r8 = Reflect.apply(r9, r10, [r8]);
            case 157:
              handler = 159;
              block = 72; continue;
            case 159:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 166:
              handler = -1;
              r2 = false;
              r1[2] = r2;
              r2 = null;
              r4 = r0;
              if (!(r0 == r2)) { block = 185; continue; }
              r4 = [];
            case 185:
              handler = -1;
              r3 = r4.map;
              r2 = make22681(r1);
              r2 = Reflect.apply(r3, r4, [r2]);
              r3 = r1[2];
              r1 = r0;
              if (!r3) { block = 213; continue; }
              r1 = r2;
            case 213:
              handler = -1;
              return r1;
            case 215:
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

  // F10521 · upsertMessages
  function make10521(env) {
    return H.capture(function upsertMessages(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_mergeOne = value4.mergeOne;
      return get_mergeOne(arg1, arg2);
    }, env);
  }

  // F10522 · mergeAuthoritativeHistory
  function make10522(env) {
    return H.capture(function mergeAuthoritativeHistory(arg1, arg2, arg3, arg4) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_mergeAuthoritative = value4.mergeAuthoritative;
      return get_mergeAuthoritative(arg1, arg2, arg3, arg4);
    }, env);
  }

  // F10523 · wakeMessageFromEvent
  function make10523(env) {
    return H.capture(function wakeMessageFromEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r4 = r3.type;
      r2 = "user/message";
      if (!(!(r4 === r2))) {
        r2 = r3.data;
        if (r2) {
          r2 = r3.data;
          if (!(!(typeof r2 === "object"))) {
            r4 = r3.data;
            r5 = r4.source;
            r1 = null;
            r2 = null;
            if (r5) {
              r5 = r4.source;
              r2 = null;
              if (!(!(typeof r5 === "object"))) {
                r2 = r4.source;
              }
            }
            if (!(r2 === r1)) {
              r5 = r2.kind;
              r2 = "schedule";
              if (!(!(r5 === r2))) {
                r5 = r4.id;
                r2 = "";
                r0 = void 0;
                r6 = r2;
                if (!(r5 === r0)) {
                  r5 = r4.id;
                  r6 = r2;
                  if (!(r5 === r1)) {
                    r5 = globalThis;
                    r7 = H.globalValue("String");
                    r5 = r4.id;
                    r6 = Reflect.apply(r7, r0, [r5]);
                  }
                }
                if (!(r6 === r2)) {
                  r5 = env;
                  r2 = {id: null, kind: "wake", wakeSource: "schedule", text: null, seq: null, time: null};
                  r2.id = r6;
                  r7 = r5[0];
                  r6 = r5[1];
                  r5 = r6[1];
                  r5 = Reflect.apply(r7, r0, [r5]);
                  r5 = r5.extractText;
                  r6 = r6[1];
                  r6 = Reflect.apply(r7, r0, [r6]);
                  r6 = r6.asBlocks;
                  r4 = r4.content;
                  r4 = Reflect.apply(r6, r0, [r4]);
                  r4 = Reflect.apply(r5, r0, [r4]);
                  r2.text = r4;
                  r4 = r3.seq;
                  r2.seq = r4;
                  r3 = r3.time;
                  r2.time = r3;
                  return r2;
                }
                return r1;
              }
            }
            return r1;
          }
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F10524 · get
  function make10524(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.bySeq;
    }, env);
  }

  // F10525 · get
  function make10525(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.mergeMany;
    }, env);
  }

  // F22675
  function make22675(env) {
    return H.capture(function fn22675(arg1) {
      const get_type = arg1.type;
      return get_type === "tool-call";
    }, env);
  }

  // F22676
  function make22676(env) {
    return H.capture(function fn22676(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = !r2;
      r0 = !r0;
      if (r0) {
        r0 = typeof r2 === "object";
      }
      if (r0) {
        r2 = r2.text;
        r0 = typeof r2 === "string";
      }
      return r0;
    }, env);
  }

  // F22677
  function make22677(env) {
    return H.capture(function fn22677(arg1) {
      return arg1.text;
    }, env);
  }

  // F22678
  function make22678(env) {
    return H.capture(function fn22678(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.type;
      r2 = "tool-call";
      r0 = r4 === r2;
      if (r0) {
        r2 = env;
        r3 = r3.callId;
        r2 = r2[0];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F22679
  function make22679(env) {
    return H.capture(function fn22679() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 33;
              r0 = env;
              r1 = globalThis;
              r2 = H.globalValue("JSON");
              r1 = r2.parse;
              r0 = r0[4];
              r0 = r0.argsRaw;
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              return r0;
            case 33:
              handler = -1;
              r0 = caught;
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

  // F22680
  function make22680(env) {
    return H.capture(function fn22680(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r3 = r4.type;
      r2 = "tool-call";
      r1 = r4;
      if (!(!(r3 === r2))) {
        r3 = env;
        r5 = r4.callId;
        r2 = r3[0];
        r1 = r4;
        if (!(!(r5 === r2))) {
          r2 = {};
          r8 = r2;
          r7 = r4;
          r4 = H.spread(r8, r7);
          r4 = r3[1];
          H.own(r2, "state", r4);
          r6 = r3[2];
          r0 = void 0;
          if (!(!(r6 === r0))) {
            r4 = {};
          } else {
            r5 = {output: null};
            r5.output = r6;
            r4 = r5;
          }
          r8 = r2;
          r7 = r4;
          r4 = H.spread(r8, r7);
          r5 = r3[3];
          if (!(!(r5 === r0))) {
            r3 = {};
          } else {
            r4 = {images: null};
            r4.images = r5;
            r3 = r4;
          }
          r8 = r2;
          r7 = r3;
          r3 = H.spread(r8, r7);
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F22681
  function make22681(env) {
    return H.capture(function fn22681(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = arg1;
              r7 = r0.blocks;
              r3 = null;
              r4 = r7 == r3;
              r6 = void 0;
              r1 = void 0;
              if (r4) { block = 40; continue; }
              r5 = r7.filter;
              r4 = make31743(r2);
              r1 = Reflect.apply(r5, r7, [r4]);
            case 40:
              handler = -1;
              if (!(r1 == r3)) { block = 48; continue; }
              r1 = [];
            case 48:
              handler = -1;
              r1 = r1.length;
              r5 = 0;
              if (r1 === r5) { block = 121; continue; }
              r1 = H.scope(env);
              r1[0] = r0;
              r4 = make31744(r1);
              r7 = r2[0];
              r2 = r7;
              r3 = H.begin(r2);
            case 81:
              handler = -1;
              r7 = r2;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r6) { block = 115; continue; }
              handler = 108;
              r7 = Reflect.apply(r4, r6, [r7]);
              if (r7 === r5) { block = 106; continue; }
              block = 81; continue;
            case 106:
              handler = 108;
              block = 81; continue;
            case 108:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 115:
              handler = -1;
              r1 = r1[0];
              return r1;
            case 121:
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

  // F31743
  function make31743(env) {
    return H.capture(function fn31743(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.type;
      r1 = "tool-call";
      r1 = r3 === r1;
      if (r1) {
        r3 = r2.callId;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r3 = env;
        r4 = r3[1];
        r3 = r4.has;
        r2 = r2.callId;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F31744 · _loop
  function make31744(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = H.scope(null);
      r7 = arg1;
      r6[0] = r7;
      r3 = env.p;
      r8 = r3[1];
      r5 = r8.has;
      r4 = r7.callId;
      r4 = Reflect.apply(r5, r8, [r4]);
      if (!(r4)) {
        r0 = 0;
        return r0;
      }
      r5 = env;
      r4 = r5[0];
      r9 = r4.blocks;
      r1 = null;
      r2 = r9 == r1;
      r1 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r8 = r9.some;
        r6 = make36542(r6);
        r4 = Reflect.apply(r8, r9, [r6]);
      }
      if (!(r4)) {
        r0 = 0;
        return r0;
      }
      r4 = env.p.p;
      r6 = r4[3];
      r4 = r5[0];
      r4 = Reflect.apply(r6, r1, [r4, r7]);
      r6 = r5[0];
      if (!(r4 === r6)) {
        r5[0] = r4;
        r2 = true;
        r3[2] = r2;
      }
      return r1;
    }, env);
  }

  // F36542
  function make36542(env) {
    return H.capture(function fn36542(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.type;
      r2 = "tool-call";
      r0 = r4 === r2;
      if (r0) {
        r2 = env;
        r3 = r3.callId;
        r2 = r2[0];
        r2 = r2.callId;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make1474(void 0);
};
