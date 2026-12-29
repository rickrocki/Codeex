// Metro 2110 · insertMessage
module.exports = function(H) {
  // F2111
  function make2111(env) {
    return H.capture(function module2110(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make14756(void 0);
      scope[4] = make14757(void 0);
      scope[5] = make14758(scope);
      scope[6] = make14759(scope);
      scope[7] = make14760(void 0);
      scope[8] = make14761(void 0);
      scope[9] = make14762(scope);
      scope[10] = make14763(scope);
      scope[11] = make14764(scope);
      scope[12] = make14765(scope);
      scope[13] = make14766(scope);
      scope[14] = make14767(scope);
      const fn_insertMessage = make14768(scope);
      scope[15] = fn_insertMessage;
      scope[16] = make14769(scope);
      scope[17] = make14771(scope);
      scope[18] = make14773(scope);
      scope[19] = make14775(scope);
      scope[20] = make14777(scope);
      scope[21] = make14779(scope);
      scope[22] = make14781(scope);
      const fn_setActiveLeaf = make14782(scope);
      scope[23] = fn_setActiveLeaf;
      scope[24] = make14783(scope);
      scope[25] = make14785(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deleteLocalMessage = make14772(scope);
      exports.deleteMessagesByChat = make14778(scope);
      exports.getActiveLeaf = make14780(scope);
      exports.insertMessage = fn_insertMessage;
      exports.insertSiblingAndActivate = make14784(scope);
      exports.listMessages = make14776(scope);
      exports.recoverInterruptedMessages = make14774(scope);
      exports.setActiveLeaf = fn_setActiveLeaf;
      exports.updateMessage = make14770(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F14756 · readString
  function make14756(env) {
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

  // F14757 · readNumber
  function make14757(env) {
    return H.capture(function readNumber(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r3 = arg2;
      r0 = r3;
      if (!(!(typeof r1 === "number"))) {
        r2 = globalThis;
        r4 = H.globalValue("Number");
        r2 = r4.isFinite;
        r2 = Reflect.apply(r2, r4, [r1]);
        r0 = r3;
        if (r2) {
          r0 = r1;
        }
      }
      return r0;
    }, env);
  }

  // F14758 · chatIdOf
  function make14758(env) {
    return H.capture(function chatIdOf(arg1) {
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

  // F14759 · _chatIdOf
  function make14759(env) {
    return H.capture(function _chatIdOf() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25480(r4);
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

  // F14760 · parseSteps
  function make14760(env) {
    return H.capture(function parseSteps(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r0 = void 0;
              r2 = void 0;
              if (r5) { block = 12; continue; }
              return r0;
            case 12:
              handler = 78;
              r1 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.parse;
              r4 = Reflect.apply(r3, r4, [r5]);
              r2 = r4;
              r3 = H.globalValue("Array");
              r1 = r3.isArray;
              r3 = Reflect.apply(r1, r3, [r4]);
              r1 = void 0;
              if (!r3) { block = 76; continue; }
              r3 = r2;
              r4 = r3.length;
              r3 = 0;
              r3 = r4 > r3;
              r1 = void 0;
              if (!r3) { block = 76; continue; }
              r1 = r2;
            case 76:
              handler = -1;
              return r1;
            case 78:
              handler = -1;
              r1 = caught;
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

  // F14761 · parseCount
  function make14761(env) {
    return H.capture(function parseCount(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg2;
      r2 = arg1;
      r3 = r2[r3];
      r0 = 0;
      r2 = 0;
      if (!(!(typeof r3 === "number"))) {
        r4 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r3]);
        r2 = 0;
        if (r4) {
          r1 = r3 >= r0;
          r2 = 0;
          if (r1) {
            r2 = r3;
          }
        }
      }
      return r2;
    }, env);
  }

  // F14762 · parseUsage
  function make14762(env) {
    return H.capture(function parseUsage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r0 = void 0;
              r1 = void 0;
              if (r5) { block = 12; continue; }
              return r0;
            case 12:
              handler = 149;
              r2 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.parse;
              r3 = Reflect.apply(r3, r4, [r5]);
              r1 = r3;
              if (!r3) { block = 147; continue; }
              r3 = r1;
              if (!(typeof r3 === "object")) { block = 147; continue; }
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r2 = r1;
              r2 = Reflect.apply(r3, r4, [r2]);
              if (r2) { block = 147; continue; }
              r2 = env;
              r4 = r1;
              r1 = {uncachedInputTokens: null, outputTokens: null, cacheReadTokens: null, cacheWriteTokens: null};
              r3 = r2[8];
              r2 = "uncachedInputTokens";
              r2 = Reflect.apply(r3, r0, [r4, r2]);
              r1.uncachedInputTokens = r2;
              r2 = "outputTokens";
              r2 = Reflect.apply(r3, r0, [r4, r2]);
              r1.outputTokens = r2;
              r2 = "cacheReadTokens";
              r2 = Reflect.apply(r3, r0, [r4, r2]);
              r1.cacheReadTokens = r2;
              r2 = "cacheWriteTokens";
              r2 = Reflect.apply(r3, r0, [r4, r2]);
              r1.cacheWriteTokens = r2;
              handler = -1;
              return r1;
            case 147:
              handler = -1;
              return r0;
            case 149:
              handler = -1;
              r1 = caught;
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

  // F14763 · parseTiming
  function make14763(env) {
    return H.capture(function parseTiming(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r0 = void 0;
              r1 = void 0;
              r4 = void 0;
              if (r6) { block = 14; continue; }
              return r0;
            case 14:
              handler = 218;
              r2 = globalThis;
              r5 = H.globalValue("JSON");
              r3 = r5.parse;
              r3 = Reflect.apply(r3, r5, [r6]);
              r1 = r3;
              if (!r3) { block = 216; continue; }
              r3 = r1;
              if (!(typeof r3 === "object")) { block = 216; continue; }
              r6 = H.globalValue("Array");
              r5 = r6.isArray;
              r3 = r1;
              r3 = Reflect.apply(r5, r6, [r3]);
              if (r3) { block = 216; continue; }
              r5 = env;
              r7 = r1;
              r3 = r7.steps;
              r4 = r3;
              r1 = {ttftMs: null, decodeMs: null, outputTokens: null};
              r6 = r5[8];
              r5 = "ttftMs";
              r5 = Reflect.apply(r6, r0, [r7, r5]);
              r1.ttftMs = r5;
              r5 = "decodeMs";
              r5 = Reflect.apply(r6, r0, [r7, r5]);
              r1.decodeMs = r5;
              r5 = "outputTokens";
              r5 = Reflect.apply(r6, r0, [r7, r5]);
              r1.outputTokens = r5;
              if (!(typeof r3 === "number")) { block = 187; continue; }
              r5 = H.globalValue("Number");
              r3 = r5.isFinite;
              r2 = r4;
              r2 = Reflect.apply(r3, r5, [r2]);
              if (!r2) { block = 187; continue; }
              r3 = r4;
              r2 = 0;
              if (r3 > r2) { block = 191; continue; }
            case 187:
              handler = 218;
              r2 = {};
              block = 204; continue;
            case 191:
              handler = 218;
              r3 = {steps: null};
              r3.steps = r4;
              r2 = r3;
            case 204:
              handler = 218;
              r9 = r1;
              r8 = r2;
              r2 = H.spread(r9, r8);
              handler = -1;
              return r1;
            case 216:
              handler = -1;
              return r0;
            case 218:
              handler = -1;
              r1 = caught;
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

  // F14764 · nextSort
  function make14764(env) {
    return H.capture(function nextSort(arg1, arg2) {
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

  // F14765 · _nextSort
  function make14765(env) {
    return H.capture(function _nextSort() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25481(r4);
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

  // F14766 · insertWithSort
  function make14766(env) {
    return H.capture(function insertWithSort(arg1, arg2) {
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

  // F14767 · _insertWithSort
  function make14767(env) {
    return H.capture(function _insertWithSort() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25482(r4);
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

  // F14768 · insertMessage
  function make14768(env) {
    return H.capture(function insertMessage(arg1) {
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

  // F14769 · _insertMessage
  function make14769(env) {
    return H.capture(function _insertMessage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25483(r4);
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

  // F14770 · updateMessage
  function make14770(env) {
    return H.capture(function updateMessage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F14771 · _updateMessage
  function make14771(env) {
    return H.capture(function _updateMessage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25484(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F14772 · deleteLocalMessage
  function make14772(env) {
    return H.capture(function deleteLocalMessage(arg1) {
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

  // F14773 · _deleteLocalMessage
  function make14773(env) {
    return H.capture(function _deleteLocalMessage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25485(r4);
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

  // F14774 · recoverInterruptedMessages
  function make14774(env) {
    return H.capture(function recoverInterruptedMessages(arg1) {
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

  // F14775 · _recoverInterruptedMessages
  function make14775(env) {
    return H.capture(function _recoverInterruptedMessages() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25486(r4);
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

  // F14776 · listMessages
  function make14776(env) {
    return H.capture(function listMessages(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F14777 · _listMessages
  function make14777(env) {
    return H.capture(function _listMessages() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25487(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F14778 · deleteMessagesByChat
  function make14778(env) {
    return H.capture(function deleteMessagesByChat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[21];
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

  // F14779 · _deleteMessagesByChat
  function make14779(env) {
    return H.capture(function _deleteMessagesByChat() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25488(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[21] = r2;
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

  // F14780 · getActiveLeaf
  function make14780(env) {
    return H.capture(function getActiveLeaf(arg1) {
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

  // F14781 · _getActiveLeaf
  function make14781(env) {
    return H.capture(function _getActiveLeaf() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25489(r4);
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

  // F14782 · setActiveLeaf
  function make14782(env) {
    return H.capture(function setActiveLeaf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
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

  // F14783 · _setActiveLeaf
  function make14783(env) {
    return H.capture(function _setActiveLeaf() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25490(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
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

  // F14784 · insertSiblingAndActivate
  function make14784(env) {
    return H.capture(function insertSiblingAndActivate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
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

  // F14785 · _insertSiblingAndActivate
  function make14785(env) {
    return H.capture(function _insertSiblingAndActivate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25491(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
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

  // F25480
  function make25480(env) {
    return H.capture(function fn25480(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33204(scope));
    }, env);
  }

  // F25481
  function make25481(env) {
    return H.capture(function fn25481(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make33205(scope));
    }, env);
  }

  // F25482
  function make25482(env) {
    return H.capture(function fn25482(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[9] = 0;
      scope[10] = 0;
      return H.generator(make33206(scope));
    }, env);
  }

  // F25483
  function make25483(env) {
    return H.capture(function fn25483(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make33207(scope));
    }, env);
  }

  // F25484
  function make25484(env) {
    return H.capture(function fn25484(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make33208(scope));
    }, env);
  }

  // F25485
  function make25485(env) {
    return H.capture(function fn25485(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33209(scope));
    }, env);
  }

  // F25486
  function make25486(env) {
    return H.capture(function fn25486(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make33210(scope));
    }, env);
  }

  // F25487
  function make25487(env) {
    return H.capture(function fn25487(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make33211(scope));
    }, env);
  }

  // F25488
  function make25488(env) {
    return H.capture(function fn25488(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33212(scope));
    }, env);
  }

  // F25489
  function make25489(env) {
    return H.capture(function fn25489(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33213(scope));
    }, env);
  }

  // F25490
  function make25490(env) {
    return H.capture(function fn25490(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33214(scope));
    }, env);
  }

  // F25491
  function make25491(env) {
    return H.capture(function fn25491(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make33215(scope));
    }, env);
  }

  // F33204 · ?anon_0_
  function make33204(env) {
    return H.capture(function fn33204(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 456; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 419; continue; }
              handler = 408;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 280; continue; }
              r5 = 1;
              if (r5 === r7) { block = 175; continue; }
              if (r3 === r5) { block = 166; continue; }
              if (r3 === r4) { block = 147; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[2] = r0;
              r9 = r8[3];
              r7 = r7[2];
              r7 = r7.rows;
              r10 = r7[0];
              r7 = null;
              r11 = r10 == r7;
              r8 = void 0;
              r7 = void 0;
              if (r11) { block = 123; continue; }
              r7 = r10.chat_id;
            case 123:
              handler = 408;
              r8 = Reflect.apply(r9, r8, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 147:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 166:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 175:
              handler = 408;
              if (r3 === r5) { block = 271; continue; }
              if (r3 === r4) { block = 252; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r10 = r7[1];
              r9 = r10.execute;
              r7 = r7[0];
              r8 = [];
              r8[0] = r7;
              r7 = "SELECT chat_id FROM messages WHERE id = ?";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 252:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 271:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 280:
              handler = 408;
              r5 = 1;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 380; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.localAgentDb;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 380:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 399:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 408:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 419:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 454; continue; }
              if (r3 === r4) { block = 442; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 442:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 454:
              handler = -1;
              throw r0;
            case 456:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33205 · ?anon_0_
  function make33205(env) {
    return H.capture(function fn33205(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 475; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 438; continue; }
              handler = 427;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r10 = 0;
              if (r10 === r7) { block = 291; continue; }
              r5 = 1;
              if (r5 === r7) { block = 178; continue; }
              if (r3 === r5) { block = 169; continue; }
              if (r3 === r4) { block = 150; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r7[3] = r0;
              r9 = r8[4];
              r7 = r7[3];
              r7 = r7.rows;
              r11 = r7[0];
              r7 = null;
              r12 = r11 == r7;
              r8 = void 0;
              r7 = void 0;
              if (r12) { block = 125; continue; }
              r7 = r11.next_sort;
            case 125:
              handler = 427;
              r8 = Reflect.apply(r9, r8, [r7, r10]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 150:
              handler = 427;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 169:
              handler = 427;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 178:
              handler = 427;
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 263; continue; }
              r7 = r1[2];
              r7[2] = r0;
              r10 = r7[2];
              r9 = r10.execute;
              r11 = r7[0];
              r8 = [];
              r8[0] = r11;
              r7 = r7[1];
              r8[1] = r7;
              r7 = "SELECT COALESCE(MAX(sort), -1) + 1 AS next_sort FROM messages WHERE chat_id = ? AND parent_id IS ?";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 263:
              handler = 427;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 282:
              handler = 427;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 291:
              handler = 427;
              r5 = 1;
              if (r3 === r5) { block = 418; continue; }
              if (r3 === r4) { block = 399; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r1[1];
              r9[1] = r8;
              r8 = void 0;
              r9[2] = r8;
              r9[3] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.localAgentDb;
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 399:
              handler = 427;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 418:
              handler = 427;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 427:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 438:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 473; continue; }
              if (r3 === r4) { block = 461; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 461:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 473:
              handler = -1;
              throw r0;
            case 475:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33206 · ?anon_0_
  function make33206(env) {
    return H.capture(function fn33206(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1241; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1204; continue; }
              handler = 1193;
              r2 = r4;
              r1[10] = r4;
              r7 = r1[9];
              r5 = 0;
              if (r5 === r7) { block = 1057; continue; }
              r5 = 1;
              if (r5 === r7) { block = 173; continue; }
              if (r3 === r5) { block = 164; continue; }
              if (r3 === r4) { block = 145; continue; }
              r7 = r1[7];
              r8 = r1[8];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.invalidateAgentChatSummaries;
              r8 = r7[3];
              r8 = r8.chatId;
              r8 = Reflect.apply(r9, r10, [r8]);
              r8 = r7[3];
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 145:
              handler = 1193;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 164:
              handler = 1193;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 173:
              handler = 1193;
              if (r3 === r5) { block = 1048; continue; }
              if (r3 === r4) { block = 1029; continue; }
              r7 = r1[7];
              r7[2] = r0;
              r8 = {id: null, chatId: null, role: null, text: null, thinking: null, status: null, errorCode: null, at: null, sort: null, parentId: null};
              r9 = r7[0];
              r9 = r9.id;
              r8.id = r9;
              r9 = r7[0];
              r9 = r9.chatId;
              r8.chatId = r9;
              r9 = r7[0];
              r9 = r9.role;
              r8.role = r9;
              r7 = r7[0];
              r9 = r7.text;
              r1[2] = r9;
              r7 = null;
              if (!(r9 == r7)) { block = 272; continue; }
              r9 = "";
              r1[2] = r9;
            case 272:
              handler = 1193;
              r9 = r1[7];
              r10 = r1[2];
              r8.text = r10;
              r9 = r9[0];
              r9 = r9.thinking;
              r1[3] = r9;
              if (!(r9 == r7)) { block = 310; continue; }
              r9 = "";
              r1[3] = r9;
            case 310:
              handler = 1193;
              r9 = r1[7];
              r10 = r1[3];
              r8.thinking = r10;
              r9 = r9[0];
              r9 = r9.status;
              r1[4] = r9;
              if (!(r9 == r7)) { block = 347; continue; }
              r9 = "done";
              r1[4] = r9;
            case 347:
              handler = 1193;
              r9 = r1[7];
              r10 = r1[4];
              r8.status = r10;
              r9 = r9[0];
              r9 = r9.errorCode;
              r1[5] = r9;
              if (!(r9 == r7)) { block = 385; continue; }
              r9 = "";
              r1[5] = r9;
            case 385:
              handler = 1193;
              r9 = r1[7];
              r10 = r1[5];
              r8.errorCode = r10;
              r10 = r9[0];
              r10 = r10.at;
              r8.at = r10;
              r10 = r9[1];
              r8.sort = r10;
              r9 = r9[0];
              r9 = r9.parentId;
              r1[6] = r9;
              if (!(r9 == r7)) { block = 440; continue; }
              r1[6] = r7;
            case 440:
              handler = 1193;
              r7 = r1[7];
              r9 = r1[6];
              r8.parentId = r9;
              r7 = r7[0];
              r7 = r7.steps;
              if (!r7) { block = 487; continue; }
              r7 = r1[7];
              r7 = r7[0];
              r7 = r7.steps;
              r7 = r7.length;
              if (r7) { block = 491; continue; }
            case 487:
              handler = 1193;
              r9 = {};
              block = 518; continue;
            case 491:
              handler = 1193;
              r10 = r1[7];
              r7 = {steps: null};
              r10 = r10[0];
              r10 = r10.steps;
              r7.steps = r10;
              r9 = r7;
            case 518:
              handler = 1193;
              r7 = r1[7];
              r16 = r8;
              r15 = r9;
              r9 = H.spread(r16, r15);
              r7 = r7[0];
              r7 = r7.usage;
              if (r7) { block = 549; continue; }
              r9 = {};
              block = 576; continue;
            case 549:
              handler = 1193;
              r10 = r1[7];
              r7 = {usage: null};
              r10 = r10[0];
              r10 = r10.usage;
              r7.usage = r10;
              r9 = r7;
            case 576:
              handler = 1193;
              r7 = r1[7];
              r16 = r8;
              r15 = r9;
              r9 = H.spread(r16, r15);
              r7 = r7[0];
              r7 = r7.timing;
              if (r7) { block = 607; continue; }
              r9 = {};
              block = 634; continue;
            case 607:
              handler = 1193;
              r10 = r1[7];
              r7 = {timing: null};
              r10 = r10[0];
              r10 = r10.timing;
              r7.timing = r10;
              r9 = r7;
            case 634:
              handler = 1193;
              r7 = r1[7];
              r16 = r8;
              r15 = r9;
              r9 = H.spread(r16, r15);
              r7[3] = r8;
              r10 = r7[2];
              r9 = r10.execute;
              r8 = r7[3];
              r11 = r8.id;
              r8 = [];
              r8[0] = r11;
              r11 = r7[3];
              r11 = r11.chatId;
              r8[1] = r11;
              r11 = r7[3];
              r11 = r11.role;
              r8[2] = r11;
              r11 = r7[3];
              r11 = r11.text;
              r8[3] = r11;
              r11 = r7[3];
              r11 = r11.thinking;
              r8[4] = r11;
              r11 = r7[3];
              r11 = r11.status;
              r8[5] = r11;
              r11 = r7[3];
              r11 = r11.errorCode;
              r8[6] = r11;
              r11 = r7[3];
              r11 = r11.at;
              r8[7] = r11;
              r11 = r7[3];
              r11 = r11.sort;
              r8[8] = r11;
              r11 = r7[3];
              r11 = r11.parentId;
              r8[9] = r11;
              r7 = r7[3];
              r11 = r7.steps;
              r7 = "";
              r12 = r7;
              if (!r11) { block = 877; continue; }
              r11 = r1[7];
              r11 = r11[3];
              r11 = r11.steps;
              r11 = r11.length;
              r12 = r7;
              if (!r11) { block = 877; continue; }
              r11 = r1[7];
              r13 = globalThis;
              r14 = H.globalValue("JSON");
              r13 = r14.stringify;
              r11 = r11[3];
              r11 = r11.steps;
              r12 = Reflect.apply(r13, r14, [r11]);
            case 877:
              handler = 1193;
              r11 = r1[7];
              r8[10] = r12;
              r11 = r11[3];
              r11 = r11.usage;
              r12 = r7;
              if (!r11) { block = 933; continue; }
              r11 = r1[7];
              r13 = globalThis;
              r14 = H.globalValue("JSON");
              r13 = r14.stringify;
              r11 = r11[3];
              r11 = r11.usage;
              r12 = Reflect.apply(r13, r14, [r11]);
            case 933:
              handler = 1193;
              r11 = r1[7];
              r8[11] = r12;
              r11 = r11[3];
              r11 = r11.timing;
              if (!r11) { block = 986; continue; }
              r11 = r1[7];
              r12 = globalThis;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[3];
              r11 = r11.timing;
              r7 = Reflect.apply(r12, r13, [r11]);
            case 986:
              handler = 1193;
              r8[12] = r7;
              r7 = "INSERT INTO messages (id, chat_id, role, text, thinking, status, error_code, at, sort, parent_id, steps, usage, timing)\n     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1029:
              handler = 1193;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1048:
              handler = 1193;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 1057:
              handler = 1193;
              r5 = 1;
              if (r3 === r5) { block = 1184; continue; }
              if (r3 === r4) { block = 1165; continue; }
              r7 = env.p;
              r1[8] = r7;
              r9 = H.scope(null);
              r1[7] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r1[1];
              r9[1] = r8;
              r8 = void 0;
              r9[2] = r8;
              r9[3] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.localAgentDb;
              r7 = Reflect.apply(r7, r8, []);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1165:
              handler = 1193;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1184:
              handler = 1193;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 1193:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[10] = r6;
              throw r5;
            case 1204:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1239; continue; }
              if (r3 === r4) { block = 1227; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1227:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1239:
              handler = -1;
              throw r0;
            case 1241:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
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

  // F33207 · ?anon_0_
  function make33207(env) {
    return H.capture(function fn33207(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 360; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 323; continue; }
              handler = 312;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 101; continue; }
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r1[1] = r0;
              block = 164; continue;
            case 73:
              handler = 312;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 312;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 101:
              handler = 312;
              r5 = 1;
              if (r3 === r5) { block = 303; continue; }
              if (r3 === r4) { block = 284; continue; }
              r8 = env.p;
              r1[4] = r8;
              r7 = H.scope(null);
              r1[3] = r7;
              r11 = r1[0];
              r7[0] = r11;
              r10 = void 0;
              r7[1] = r10;
              r9 = r11.sort;
              r1[1] = r9;
              r7 = null;
              if (r9 == r7) { block = 219; continue; }
            case 164:
              handler = 312;
              r9 = r1[3];
              r12 = r1[4];
              r13 = r1[1];
              r9[1] = r13;
              r14 = r12[13];
              r13 = r9[0];
              r12 = r9[1];
              r9 = void 0;
              r12 = Reflect.apply(r14, r9, [r13, r12]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r9 = {value: null, done: true};
              r9.value = r12;
              return r9;
            case 219:
              handler = 312;
              r9 = r8[11];
              r8 = r11.chatId;
              r11 = r11.parentId;
              r1[2] = r11;
              if (!(r11 == r7)) { block = 247; continue; }
              r1[2] = r7;
            case 247:
              handler = 312;
              r7 = r1[2];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 284:
              handler = 312;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 303:
              handler = 312;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 312:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 323:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 358; continue; }
              if (r3 === r4) { block = 346; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 346:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 358:
              handler = -1;
              throw r0;
            case 360:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F33208 · ?anon_0_
  function make33208(env) {
    return H.capture(function fn33208(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 1009; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 972; continue; }
              handler = 961;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r13 = 0;
              if (r13 === r7) { block = 440; continue; }
              r5 = 1;
              if (r5 === r7) { block = 252; continue; }
              if (r4 === r7) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 111; continue; }
              r8 = r1[3];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r0]);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 111:
              handler = 961;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 130:
              handler = 961;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 139:
              handler = 961;
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 224; continue; }
              r7 = r1[4];
              r8 = r1[5];
              r11 = r8[0];
              r9 = r8[1];
              r10 = r9[3];
              r9 = void 0;
              r10 = Reflect.apply(r11, r9, [r10]);
              r10 = r10.invalidateAgentChatSummaries;
              r1[3] = r10;
              r8 = r8[5];
              r7 = r7[0];
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[6] = r6;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 224:
              handler = 961;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 243:
              handler = 961;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 252:
              handler = 961;
              if (r3 === r5) { block = 431; continue; }
              if (r3 === r4) { block = 412; continue; }
              r11 = r1[4];
              r11[3] = r0;
              r10 = r11[3];
              r9 = r10.execute;
              r12 = r11[1];
              r8 = r12.join;
              r7 = ", ";
              r14 = Reflect.apply(r8, r12, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r12 = r7.concat;
              r8 = " WHERE id = ?";
              r7 = "UPDATE messages SET ";
              r8 = Reflect.apply(r12, r7, [r14, r8]);
              r1[2] = r13;
              r17 = r11[2];
              r7 = [];
              r18 = r7;
              r16 = 0;
              r12 = H.append(r18, r17, r16);
              r1[2] = r12;
              r11 = r11[0];
              H.own(r7, r12, r11, true);
              r11 = r1[2];
              r11 = r11 + r5;
              r1[2] = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 412:
              handler = 961;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 431:
              handler = 961;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 440:
              handler = 961;
              r5 = 1;
              if (r3 === r5) { block = 952; continue; }
              if (r3 === r4) { block = 933; continue; }
              r7 = env.p;
              r1[5] = r7;
              r11 = H.scope(null);
              r1[4] = r11;
              r8 = r1[0];
              r11[0] = r8;
              r10 = r1[1];
              r8 = void 0;
              r11[3] = r8;
              r9 = [];
              r11[1] = r9;
              r12 = [];
              r11[2] = r12;
              r11 = r10.text;
              if (r11 === r8) { block = 548; continue; }
              r13 = r9.push;
              r11 = "text = ?";
              r11 = Reflect.apply(r13, r9, [r11]);
              r13 = r12.push;
              r11 = r10.text;
              r11 = Reflect.apply(r13, r12, [r11]);
            case 548:
              handler = 961;
              r11 = r10.thinking;
              if (r11 === r8) { block = 590; continue; }
              r13 = r9.push;
              r11 = "thinking = ?";
              r11 = Reflect.apply(r13, r9, [r11]);
              r13 = r12.push;
              r11 = r10.thinking;
              r11 = Reflect.apply(r13, r12, [r11]);
            case 590:
              handler = 961;
              r11 = r10.status;
              if (r11 === r8) { block = 630; continue; }
              r13 = r9.push;
              r11 = "status = ?";
              r11 = Reflect.apply(r13, r9, [r11]);
              r13 = r12.push;
              r11 = r10.status;
              r11 = Reflect.apply(r13, r12, [r11]);
            case 630:
              handler = 961;
              r11 = r10.errorCode;
              if (r11 === r8) { block = 672; continue; }
              r13 = r9.push;
              r11 = "error_code = ?";
              r11 = Reflect.apply(r13, r9, [r11]);
              r13 = r12.push;
              r11 = r10.errorCode;
              r11 = Reflect.apply(r13, r12, [r11]);
            case 672:
              handler = 961;
              r11 = r10.steps;
              if (r11 === r8) { block = 732; continue; }
              r13 = r9.push;
              r11 = "steps = ?";
              r11 = Reflect.apply(r13, r9, [r11]);
              r13 = r12.push;
              r11 = globalThis;
              r15 = H.globalValue("JSON");
              r14 = r15.stringify;
              r11 = r10.steps;
              r11 = Reflect.apply(r14, r15, [r11]);
              r11 = Reflect.apply(r13, r12, [r11]);
            case 732:
              handler = 961;
              r11 = r10.usage;
              if (r11 === r8) { block = 792; continue; }
              r13 = r9.push;
              r11 = "usage = ?";
              r11 = Reflect.apply(r13, r9, [r11]);
              r13 = r12.push;
              r11 = globalThis;
              r15 = H.globalValue("JSON");
              r14 = r15.stringify;
              r11 = r10.usage;
              r11 = Reflect.apply(r14, r15, [r11]);
              r11 = Reflect.apply(r13, r12, [r11]);
            case 792:
              handler = 961;
              r11 = r10.timing;
              if (r11 === r8) { block = 852; continue; }
              r13 = r9.push;
              r11 = "timing = ?";
              r11 = Reflect.apply(r13, r9, [r11]);
              r11 = r12.push;
              r13 = globalThis;
              r14 = H.globalValue("JSON");
              r13 = r14.stringify;
              r10 = r10.timing;
              r10 = Reflect.apply(r13, r14, [r10]);
              r10 = Reflect.apply(r11, r12, [r10]);
            case 852:
              handler = 961;
              r9 = r9.length;
              if (r9) { block = 879; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 879:
              handler = 961;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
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
            case 933:
              handler = 961;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 952:
              handler = 961;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 961:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 972:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1007; continue; }
              if (r3 === r4) { block = 995; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 995:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1007:
              handler = -1;
              throw r0;
            case 1009:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F33209 · ?anon_0_
  function make33209(env) {
    return H.capture(function fn33209(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 648; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 611; continue; }
              handler = 600;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 490; continue; }
              r5 = 1;
              if (r5 === r7) { block = 381; continue; }
              if (r4 === r7) { block = 285; continue; }
              if (r6 === r7) { block = 177; continue; }
              if (r3 === r5) { block = 168; continue; }
              if (r3 === r4) { block = 149; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.invalidateAgentChatSummaries;
              r7 = r7[1];
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 149:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 168:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 177:
              handler = 600;
              if (r3 === r5) { block = 276; continue; }
              if (r3 === r4) { block = 257; continue; }
              r7 = r1[1];
              r7[2] = r0;
              r10 = r7[2];
              r9 = r10.execute;
              r7 = r7[0];
              r8 = [];
              r8[0] = r7;
              r7 = "DELETE FROM messages WHERE id = ?";
              r8 = Reflect.apply(r9, r10, [r7, r8]);
              r7 = 4;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 257:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 276:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 285:
              handler = 600;
              if (r3 === r5) { block = 372; continue; }
              if (r3 === r4) { block = 353; continue; }
              r7 = r1[2];
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.localAgentDb;
              r8 = Reflect.apply(r7, r8, []);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 353:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 372:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 381:
              handler = 600;
              if (r3 === r5) { block = 481; continue; }
              if (r3 === r4) { block = 462; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[1] = r0;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.deleteAttachments;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 462:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 481:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 490:
              handler = 600;
              r5 = 1;
              if (r3 === r5) { block = 591; continue; }
              if (r3 === r4) { block = 572; continue; }
              r7 = env.p;
              r1[2] = r7;
              r10 = H.scope(null);
              r1[1] = r10;
              r9 = r1[0];
              r10[0] = r9;
              r8 = void 0;
              r10[1] = r8;
              r10[2] = r8;
              r7 = r7[5];
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 572:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 591:
              handler = 600;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 600:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 611:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 646; continue; }
              if (r3 === r4) { block = 634; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 634:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 646:
              handler = -1;
              throw r0;
            case 648:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F33210 · ?anon_0_
  function make33210(env) {
    return H.capture(function fn33210(arg1) {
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
              if (r0 === r4) { block = 394; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 357; continue; }
              handler = 346;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 226; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 346;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 346;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 346;
              if (r3 === r5) { block = 217; continue; }
              if (r3 === r4) { block = 198; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r10 = r7[1];
              r9 = r10.execute;
              r7 = r7[0];
              r8 = [];
              r8[0] = r7;
              r7 = "UPDATE messages SET status = 'failed', error_code = 'interrupted' WHERE chat_id = ? AND status = 'streaming'";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 198:
              handler = 346;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 217:
              handler = 346;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 226:
              handler = 346;
              r5 = 1;
              if (r3 === r5) { block = 337; continue; }
              if (r3 === r4) { block = 318; continue; }
              r7 = env.p;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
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
            case 318:
              handler = 346;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 337:
              handler = 346;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 346:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 357:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 392; continue; }
              if (r3 === r4) { block = 380; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 380:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 392:
              handler = -1;
              throw r0;
            case 394:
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

  // F33211 · ?anon_0_
  function make33211(env) {
    return H.capture(function fn33211(arg1) {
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
              if (r0 === r4) { block = 437; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 400; continue; }
              handler = 389;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 264; continue; }
              r5 = 1;
              if (r5 === r7) { block = 159; continue; }
              if (r3 === r5) { block = 150; continue; }
              if (r3 === r4) { block = 131; continue; }
              r7 = r1[1];
              r7[2] = r0;
              r8 = r7[2];
              r9 = r8.rows;
              r8 = r9.flatMap;
              r7 = r7.p;
              r7 = make37126(r7);
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 131:
              handler = 389;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 150:
              handler = 389;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 159:
              handler = 389;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 236; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r10 = r7[1];
              r9 = r10.execute;
              r7 = r7[0];
              r8 = [];
              r8[0] = r7;
              r7 = "SELECT * FROM messages WHERE chat_id = ? ORDER BY sort ASC, at ASC";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 236:
              handler = 389;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 255:
              handler = 389;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 264:
              handler = 389;
              r5 = 1;
              if (r3 === r5) { block = 380; continue; }
              if (r3 === r4) { block = 361; continue; }
              r7 = env.p;
              r9 = H.scope(r7);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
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
            case 361:
              handler = 389;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 380:
              handler = 389;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 389:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 400:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 435; continue; }
              if (r3 === r4) { block = 423; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 423:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 435:
              handler = -1;
              throw r0;
            case 437:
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

  // F33212 · ?anon_0_
  function make33212(env) {
    return H.capture(function fn33212(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 1057; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1020; continue; }
              handler = 1009;
              r2 = r4;
              r1[4] = r4;
              r8 = r1[3];
              r5 = 0;
              if (r5 === r8) { block = 876; continue; }
              r5 = 1;
              if (r5 === r8) { block = 771; continue; }
              if (r4 === r8) { block = 631; continue; }
              if (r6 === r8) { block = 527; continue; }
              r7 = 4;
              if (r7 === r8) { block = 423; continue; }
              r7 = 5;
              if (r7 === r8) { block = 315; continue; }
              r7 = 6;
              if (r7 === r8) { block = 207; continue; }
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 179; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.invalidateAgentChatSummaries;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 179:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 198:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 207:
              handler = 1009;
              if (r3 === r5) { block = 306; continue; }
              if (r3 === r4) { block = 287; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.removeAttachmentDirectory;
              r7 = r7[0];
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 7;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 287:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 306:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 315:
              handler = 1009;
              if (r3 === r5) { block = 414; continue; }
              if (r3 === r4) { block = 395; continue; }
              r7 = r1[1];
              r8 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r11 = r7[3];
              r10 = r11.map;
              r7 = make37128(r7);
              r7 = Reflect.apply(r10, r11, [r7]);
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 6;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 395:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 414:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 423:
              handler = 1009;
              if (r3 === r5) { block = 518; continue; }
              if (r3 === r4) { block = 499; continue; }
              r7 = r1[1];
              r10 = r7[1];
              r9 = r10.execute;
              r7 = r7[0];
              r8 = [];
              r8[0] = r7;
              r7 = "DELETE FROM chat_state WHERE chat_id = ?";
              r8 = Reflect.apply(r9, r10, [r7, r8]);
              r7 = 5;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 499:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 518:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 527:
              handler = 1009;
              if (r3 === r5) { block = 622; continue; }
              if (r3 === r4) { block = 603; continue; }
              r7 = r1[1];
              r10 = r7[1];
              r9 = r10.execute;
              r7 = r7[0];
              r8 = [];
              r8[0] = r7;
              r7 = "DELETE FROM messages WHERE chat_id = ?";
              r8 = Reflect.apply(r9, r10, [r7, r8]);
              r7 = 4;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 603:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 622:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 631:
              handler = 1009;
              if (r3 === r5) { block = 762; continue; }
              if (r3 === r4) { block = 743; continue; }
              r7 = r1[1];
              r7[2] = r0;
              r8 = r7[2];
              r10 = r8.rows;
              r9 = r10.flatMap;
              r8 = void 0;
              r8 = make37127(r8);
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[3] = r8;
              r10 = r7[1];
              r9 = r10.execute;
              r7 = r7[0];
              r8 = [];
              r8[0] = r7;
              r7 = "DELETE FROM attachments WHERE message_id IN (SELECT id FROM messages WHERE chat_id = ?)";
              r8 = Reflect.apply(r9, r10, [r7, r8]);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 743:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 762:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 771:
              handler = 1009;
              if (r3 === r5) { block = 867; continue; }
              if (r3 === r4) { block = 848; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r10 = r7[1];
              r9 = r10.execute;
              r7 = r7[0];
              r8 = [];
              r8[0] = r7;
              r7 = "SELECT DISTINCT message_id AS message_id FROM attachments WHERE message_id IN (SELECT id FROM messages WHERE chat_id = ?)";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 848:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 867:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 876:
              handler = 1009;
              r5 = 1;
              if (r3 === r5) { block = 1000; continue; }
              if (r3 === r4) { block = 981; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(r7);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.localAgentDb;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 981:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1000:
              handler = 1009;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 1009:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 1020:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1055; continue; }
              if (r3 === r4) { block = 1043; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1043:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1055:
              handler = -1;
              throw r0;
            case 1057:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33213 · ?anon_0_
  function make33213(env) {
    return H.capture(function fn33213(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 463; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 426; continue; }
              handler = 415;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 287; continue; }
              r5 = 1;
              if (r5 === r7) { block = 182; continue; }
              if (r3 === r5) { block = 173; continue; }
              if (r3 === r4) { block = 154; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[2] = r0;
              r10 = r8[3];
              r7 = r7[2];
              r7 = r7.rows;
              r11 = r7[0];
              r7 = null;
              r12 = r11 == r7;
              r9 = void 0;
              r8 = void 0;
              if (r12) { block = 125; continue; }
              r8 = r11.active_leaf_id;
            case 125:
              handler = 415;
              r8 = Reflect.apply(r10, r9, [r8]);
              if (r8) { block = 135; continue; }
              r8 = null;
            case 135:
              handler = 415;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 154:
              handler = 415;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 173:
              handler = 415;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 182:
              handler = 415;
              if (r3 === r5) { block = 278; continue; }
              if (r3 === r4) { block = 259; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r10 = r7[1];
              r9 = r10.execute;
              r7 = r7[0];
              r8 = [];
              r8[0] = r7;
              r7 = "SELECT active_leaf_id FROM chat_state WHERE chat_id = ?";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 259:
              handler = 415;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 278:
              handler = 415;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 287:
              handler = 415;
              r5 = 1;
              if (r3 === r5) { block = 406; continue; }
              if (r3 === r4) { block = 387; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.localAgentDb;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 387:
              handler = 415;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 406:
              handler = 415;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 415:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 426:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 461; continue; }
              if (r3 === r4) { block = 449; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 449:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 461:
              handler = -1;
              throw r0;
            case 463:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33214 · ?anon_0_
  function make33214(env) {
    return H.capture(function fn33214(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 410; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 373; continue; }
              handler = 362;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 234; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 362;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 362;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 362;
              if (r3 === r5) { block = 225; continue; }
              if (r3 === r4) { block = 206; continue; }
              r7 = r1[2];
              r7[2] = r0;
              r10 = r7[2];
              r9 = r10.execute;
              r11 = r7[0];
              r8 = [];
              r8[0] = r11;
              r7 = r7[1];
              r8[1] = r7;
              r7 = "INSERT INTO chat_state (chat_id, active_leaf_id) VALUES (?, ?)\n     ON CONFLICT(chat_id) DO UPDATE SET active_leaf_id = excluded.active_leaf_id";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 206:
              handler = 362;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 225:
              handler = 362;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 234:
              handler = 362;
              r5 = 1;
              if (r3 === r5) { block = 353; continue; }
              if (r3 === r4) { block = 334; continue; }
              r7 = env.p;
              r9 = H.scope(null);
              r1[2] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r1[1];
              r9[1] = r8;
              r8 = void 0;
              r9[2] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.localAgentDb;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 334:
              handler = 362;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 353:
              handler = 362;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 362:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 373:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 408; continue; }
              if (r3 === r4) { block = 396; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 396:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 408:
              handler = -1;
              throw r0;
            case 410:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33215 · ?anon_0_
  function make33215(env) {
    return H.capture(function fn33215(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 547; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 510; continue; }
              handler = 499;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 284; continue; }
              r5 = 1;
              if (r5 === r7) { block = 242; continue; }
              if (r4 === r7) { block = 136; continue; }
              if (r3 === r5) { block = 127; continue; }
              if (r3 === r4) { block = 108; continue; }
              r7 = r1[5];
              r8 = r7[0];
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 108:
              handler = 499;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 127:
              handler = 499;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 136:
              handler = 499;
              if (r3 === r5) { block = 233; continue; }
              if (r3 === r4) { block = 214; continue; }
              r7 = r1[5];
              r8 = r1[4];
              r7[0] = r0;
              r10 = r8[23];
              r8 = r7[0];
              r9 = r8.chatId;
              r7 = r7[0];
              r8 = r7.id;
              r7 = void 0;
              r8 = Reflect.apply(r10, r7, [r9, r8]);
              r1[6] = r6;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 214:
              handler = 499;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 233:
              handler = 499;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 242:
              handler = 499;
              if (r3 === r5) { block = 275; continue; }
              if (r3 === r4) { block = 256; continue; }
              r1[1] = r0;
              block = 367; continue;
            case 256:
              handler = 499;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 275:
              handler = 499;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 284:
              handler = 499;
              r5 = 1;
              if (r3 === r5) { block = 490; continue; }
              if (r3 === r4) { block = 471; continue; }
              r8 = env.p;
              r1[4] = r8;
              r9 = H.scope(null);
              r1[5] = r9;
              r7 = r1[0];
              r10 = void 0;
              r9[0] = r10;
              r9 = r8[15];
              r1[3] = r9;
              r9 = {};
              r1[2] = r9;
              r14 = r9;
              r13 = r7;
              r9 = H.spread(r14, r13);
              r11 = r7.sort;
              r1[1] = r11;
              r9 = null;
              if (r11 == r9) { block = 422; continue; }
            case 367:
              handler = 499;
              r12 = r1[2];
              r11 = r1[3];
              r9 = r1[1];
              H.own(r12, "sort", r9);
              r9 = void 0;
              r11 = Reflect.apply(r11, r9, [r12]);
              r1[6] = r4;
              r9 = 1;
              r2 = r9;
              r1[7] = r9;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r11;
              return r9;
            case 422:
              handler = 499;
              r9 = r8[11];
              r8 = r7.chatId;
              r7 = r7.parentId;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 471:
              handler = 499;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 490:
              handler = 499;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 499:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 510:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 545; continue; }
              if (r3 === r4) { block = 533; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 533:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 545:
              handler = -1;
              throw r0;
            case 547:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37126
  function make37126(env) {
    return H.capture(function fn37126(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r3 = r6.id;
            r11 = "";
            r14 = r11;
            if (!(typeof r3 === "string")) { block = 26; continue; }
            r14 = r3;
          case 26:
            r3 = r6.chat_id;
            r13 = r11;
            if (!(typeof r3 === "string")) { block = 46; continue; }
            r13 = r3;
          case 46:
            r12 = r6.role;
            r10 = r6.status;
            r5 = null;
            if (!r14) { block = 554; continue; }
            r5 = null;
            if (!r13) { block = 554; continue; }
            r3 = "user";
            if (r12 === r3) { block = 93; continue; }
            r3 = "assistant";
            r5 = null;
            if (!(r12 === r3)) { block = 554; continue; }
          case 93:
            r3 = "streaming";
            if (r10 === r3) { block = 122; continue; }
            r3 = "done";
            if (r10 === r3) { block = 122; continue; }
            r3 = "failed";
            r5 = null;
            if (!(r10 === r3)) { block = 554; continue; }
          case 122:
            r3 = r6.parent_id;
            r4 = r11;
            if (!(typeof r3 === "string")) { block = 144; continue; }
            r4 = r3;
          case 144:
            r3 = env;
            r8 = r3[7];
            r9 = r6.steps;
            r7 = r11;
            if (!(typeof r9 === "string")) { block = 171; continue; }
            r7 = r9;
          case 171:
            r2 = void 0;
            r9 = Reflect.apply(r8, r2, [r7]);
            r8 = r3[9];
            r15 = r6.usage;
            r7 = r11;
            if (!(typeof r15 === "string")) { block = 202; continue; }
            r7 = r15;
          case 202:
            r8 = Reflect.apply(r8, r2, [r7]);
            r7 = r3[10];
            r15 = r6.timing;
            r3 = r11;
            if (!(typeof r15 === "string")) { block = 231; continue; }
            r3 = r15;
          case 231:
            r7 = Reflect.apply(r7, r2, [r3]);
            r3 = {id: null, chatId: null, role: null, text: null, thinking: null, status: null, errorCode: null, stopped: null, at: null, sort: null, parentId: null};
            r3.id = r14;
            r3.chatId = r13;
            r3.role = r12;
            r13 = r6.text;
            r12 = r11;
            if (!(typeof r13 === "string")) { block = 277; continue; }
            r12 = r13;
          case 277:
            r3.text = r12;
            r13 = r6.thinking;
            r12 = r11;
            if (!(typeof r13 === "string")) { block = 301; continue; }
            r12 = r13;
          case 301:
            r3.thinking = r12;
            r3.status = r10;
            r12 = r6.error_code;
            r10 = r11;
            if (!(typeof r12 === "string")) { block = 329; continue; }
            r10 = r12;
          case 329:
            r3.errorCode = r10;
            r10 = r6.error_code;
            if (!(typeof r10 === "string")) { block = 350; continue; }
            r11 = r10;
          case 350:
            r10 = "stopped";
            r2 = r11 === r10;
            r3.stopped = r2;
            r11 = r6.at;
            r10 = 0;
            if (!(typeof r11 === "number")) { block = 403; continue; }
            r12 = globalThis;
            r13 = H.globalValue("Number");
            r12 = r13.isFinite;
            r12 = Reflect.apply(r12, r13, [r11]);
            r10 = 0;
            if (!r12) { block = 403; continue; }
            r10 = r11;
          case 403:
            r3.at = r10;
            r10 = r6.sort;
            r6 = 0;
            if (!(typeof r10 === "number")) { block = 448; continue; }
            r11 = globalThis;
            r12 = H.globalValue("Number");
            r11 = r12.isFinite;
            r11 = Reflect.apply(r11, r12, [r10]);
            r6 = 0;
            if (!r11) { block = 448; continue; }
            r6 = r10;
          case 448:
            r3.sort = r6;
            if (r4) { block = 457; continue; }
            r4 = null;
          case 457:
            r3.parentId = r4;
            if (r9) { block = 468; continue; }
            r4 = {};
            block = 481; continue;
          case 468:
            r6 = {steps: null};
            r6.steps = r9;
            r4 = r6;
          case 481:
            r17 = r3;
            r16 = r4;
            r4 = H.spread(r17, r16);
            if (r8) { block = 498; continue; }
            r4 = {};
            block = 511; continue;
          case 498:
            r6 = {usage: null};
            r6.usage = r8;
            r4 = r6;
          case 511:
            r17 = r3;
            r16 = r4;
            r4 = H.spread(r17, r16);
            if (r7) { block = 528; continue; }
            r4 = {};
            block = 541; continue;
          case 528:
            r6 = {timing: null};
            r6.timing = r7;
            r4 = r6;
          case 541:
            r17 = r3;
            r16 = r4;
            r4 = H.spread(r17, r16);
            r5 = r3;
          case 554:
            if (r5) { block = 563; continue; }
            r3 = [];
            block = 574; continue;
          case 563:
            r4 = [];
            r4[0] = r5;
            r3 = r4;
          case 574:
            return r3;
        }
      }
    }, env);
  }

  // F37127
  function make37127(env) {
    return H.capture(function fn37127(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r0 = r0.message_id;
      r2 = "";
      if (!(!(typeof r0 === "string"))) {
        r2 = r0;
      }
      if (!(r2)) {
        r0 = [];
      } else {
        r1 = [];
        r1[0] = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F37128
  function make37128(env) {
    return H.capture(function fn37128(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_removeAttachmentDirectory = value4.removeAttachmentDirectory;
      const value5 = env[0];
      const value6 = get_removeAttachmentDirectory(value5, arg1);
      const get_catch = value6.catch;
      const value7 = make38482(void 0);
      return Reflect.apply(get_catch, value6, [value7]);
    }, env);
  }

  // F38482
  function make38482(env) {
    return H.capture(function fn38482() {
      return void 0;
    }, env);
  }

  return make2111(void 0);
};
