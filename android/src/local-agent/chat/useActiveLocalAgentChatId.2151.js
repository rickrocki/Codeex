// Metro 2151 · useActiveLocalAgentChatId
module.exports = function(H) {
  // F2152
  function make2152(env) {
    return H.capture(function module2151(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make15128(scope);
      scope[8] = make15129(scope);
      scope[9] = make15130(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.closeAllLocalAgentChats = make15134(scope);
      exports.closeLocalAgentChat = make15132(scope);
      exports.closeLocalAgentChats = make15136(scope);
      exports.closeLocalAgentIdentity = make15133(scope);
      exports.consumeLocalAgentChatIntent = make15137(scope);
      exports.focusLocalAgentHome = make15135(scope);
      exports.localChatForIntent = make15127(void 0);
      exports.openLocalAgentChat = make15131(scope);
      exports.useActiveLocalAgentChatId = make15139(scope);
      exports.useLocalAgentChatIntent = make15138(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = null;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[4] = value4;
      scope[5] = null;
      const global_Set2 = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set2, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[6] = value6;
      scope[10] = make15140(scope);
      scope[11] = make15141(scope);
      return void 0;
    }, env);
  }

  // F15127 · localChatForIntent
  function make15127(env) {
    return H.capture(function localChatForIntent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = H.scope(env);
            r2 = arg1;
            r1[0] = r2;
            r3 = arg2;
            r5 = r3.kind;
            r4 = "close-all";
            if (r5 === r4) { block = 252; continue; }
            r5 = r3.kind;
            r4 = "focus-home";
            if (r5 === r4) { block = 252; continue; }
            r5 = r3.kind;
            r4 = "close-many";
            if (r5 === r4) { block = 218; continue; }
            r5 = r3.kind;
            r4 = "open";
            if (r5 === r4) { block = 141; continue; }
            if (!r2) { block = 139; continue; }
            r5 = r2.identityId;
            r4 = r3.identityId;
            if (!(r5 === r4)) { block = 139; continue; }
            r6 = r3.kind;
            r5 = "close-identity";
            r4 = null;
            if (r6 === r5) { block = 137; continue; }
            r6 = r2.chatId;
            r5 = r3.chatId;
            r4 = null;
            if (r6 === r5) { block = 137; continue; }
            r4 = r2;
          case 137:
            return r4;
          case 139:
            return r2;
          case 141:
            r0 = null;
            r0 = r2 == r0;
            r5 = void 0;
            if (r0) { block = 158; continue; }
            r5 = r2.identityId;
          case 158:
            r4 = r3.identityId;
            if (!(r5 === r4)) { block = 187; continue; }
            r6 = r2.chatId;
            r5 = r3.chatId;
            r4 = r2;
            if (r6 === r5) { block = 216; continue; }
          case 187:
            r5 = {identityId: null, chatId: null};
            r6 = r3.identityId;
            r5.identityId = r6;
            r6 = r3.chatId;
            r5.chatId = r6;
            r4 = r5;
          case 216:
            return r4;
          case 218:
            if (!r2) { block = 247; continue; }
            r4 = r3.chats;
            r3 = r4.some;
            r1 = make25701(r1);
            r3 = Reflect.apply(r3, r4, [r1]);
            r1 = null;
            if (r3) { block = 250; continue; }
          case 247:
            r1 = r2;
          case 250:
            return r1;
          case 252:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F15128 · publishActive
  function make15128(env) {
    return H.capture(function publishActive(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r4 = null;
              if (r1 === r4) { block = 68; continue; }
              r2 = r0[5];
              r2 = r2 !== r4;
              if (!r2) { block = 43; continue; }
              r5 = r1.identityId;
              r3 = r0[5];
              r3 = r3.identityId;
              r2 = r5 === r3;
            case 43:
              handler = -1;
              if (!r2) { block = 66; continue; }
              r5 = r1.chatId;
              r3 = r0[5];
              r3 = r3.chatId;
              r2 = r5 === r3;
            case 66:
              handler = -1;
              block = 76; continue;
            case 68:
              handler = -1;
              r3 = r0[5];
              r2 = r3 === r4;
            case 76:
              handler = -1;
              if (r2) { block = 124; continue; }
              r0[5] = r1;
              r0 = r0[6];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 95:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 122; continue; }
              handler = 115;
              r3 = Reflect.apply(r3, r0, []);
              block = 95; continue;
            case 115:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 122:
              handler = -1;
              return r0;
            case 124:
              handler = -1;
              r0 = void 0;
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

  // F15129 · trackActive
  function make15129(env) {
    return H.capture(function trackActive(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r5 = r4.kind;
      r3 = "open";
      if (!(r5 === r3)) {
        r5 = r4.kind;
        r3 = "close-all";
        if (!(r5 === r3)) {
          r5 = r4.kind;
          r3 = "focus-home";
          if (!(r5 === r3)) {
            r5 = r2[5];
            if (!(r5)) {
              r0 = void 0;
              return r0;
            }
            r3 = H.scope(null);
            r3[0] = r5;
            r7 = r4.kind;
            r6 = "close";
            if (!(r7 === r6)) {
              r7 = r4.kind;
              r6 = "close-identity";
              if (!(r7 === r6)) {
                r7 = r4.chats;
                r6 = r7.some;
                r3 = make25702(r3);
                r3 = Reflect.apply(r6, r7, [r3]);
              } else {
                r7 = r4.identityId;
                r6 = r5.identityId;
                r3 = r7 === r6;
              }
            } else {
              r7 = r4.identityId;
              r6 = r5.identityId;
              r0 = r7 === r6;
              if (r0) {
                r6 = r4.chatId;
                r5 = r5.chatId;
                r0 = r6 === r5;
              }
              r3 = r0;
            }
            if (r3) {
              r3 = r2[7];
              r1 = null;
              r0 = void 0;
              r0 = Reflect.apply(r3, r0, [r1]);
            }
            r0 = void 0;
            return r0;
          }
        }
        r3 = r2[7];
        r1 = null;
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        return r0;
      }
      r3 = r2[7];
      r2 = {identityId: null, chatId: null};
      r5 = r4.identityId;
      r2.identityId = r5;
      r4 = r4.chatId;
      r2.chatId = r4;
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F15130 · publish
  function make15130(env) {
    return H.capture(function publish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r2 = arg1;
              r3[3] = r2;
              r1 = r3[8];
              r0 = void 0;
              r1 = Reflect.apply(r1, r0, [r2]);
              r4 = r3[4];
              r1 = r4;
              r2 = H.begin(r1);
            case 31:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 63; continue; }
              handler = 56;
              r4 = r3[3];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 31; continue;
            case 56:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 63:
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

  // F15131 · openLocalAgentChat
  function make15131(env) {
    return H.capture(function openLocalAgentChat(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = null;
      return r0;
    }, env);
  }

  // F15132 · closeLocalAgentChat
  function make15132(env) {
    return H.capture(function closeLocalAgentChat(arg1, arg2) {
      const value = env[9];
      const value2 = {kind: "close", identityId: null, chatId: null};
      value2.identityId = arg1;
      value2.chatId = arg2;
      value(value2);
      return void 0;
    }, env);
  }

  // F15133 · closeLocalAgentIdentity
  function make15133(env) {
    return H.capture(function closeLocalAgentIdentity(arg1) {
      const value = env[9];
      const value2 = {kind: "close-identity", identityId: null};
      value2.identityId = arg1;
      value(value2);
      return void 0;
    }, env);
  }

  // F15134 · closeAllLocalAgentChats
  function make15134(env) {
    return H.capture(function closeAllLocalAgentChats() {
      const value = env[9];
      const value2 = {kind: "close-all"};
      value(value2);
      return void 0;
    }, env);
  }

  // F15135 · focusLocalAgentHome
  function make15135(env) {
    return H.capture(function focusLocalAgentHome() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = null;
      return r0;
    }, env);
  }

  // F15136 · closeLocalAgentChats
  function make15136(env) {
    return H.capture(function closeLocalAgentChats(arg1) {
      const value = env[9];
      const value2 = {kind: "close-many", chats: null};
      value2.chats = arg1;
      value(value2);
      return void 0;
    }, env);
  }

  // F15137 · consumeLocalAgentChatIntent
  function make15137(env) {
    return H.capture(function consumeLocalAgentChatIntent() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r2 = r3[3];
      r1 = null;
      if (!(r2 === r1)) {
        r3 = r3[9];
        r0 = void 0;
        r0 = Reflect.apply(r3, r0, [r1]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F15138 · useLocalAgentChatIntent
  function make15138(env) {
    return H.capture(function useLocalAgentChatIntent() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 2;
      r10 = Reflect.apply(r5, r2, [r0]);
      r5 = r4[2];
      r6 = r5.useState;
      r4 = r4[3];
      r4 = Reflect.apply(r6, r2, [r4]);
      r8 = r4;
      r6 = H.begin(r8);
      r4 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r8 = H.scope(env);
      r8[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = r10[0];
      r6 = globalThis;
      r11 = H.globalValue("Symbol");
      r9 = r11.for;
      r6 = "react.memo_cache_sentinel";
      r6 = Reflect.apply(r9, r11, [r6]);
      if (!(r7 === r6)) {
        r7 = r10[0];
        r6 = r10[1];
      } else {
        r8 = make25703(r8);
        r9 = [];
        r0 = 0;
        r10[r0] = r8;
        r0 = 1;
        r10[r0] = r9;
        r6 = r9;
        r7 = r8;
      }
      r5 = r5.useEffect;
      r5 = Reflect.apply(r5, r2, [r7, r6]);
      return r4;
    }, env);
  }

  // F15139 · useActiveLocalAgentChatId
  function make15139(env) {
    return H.capture(function useActiveLocalAgentChatId() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[10];
      const value3 = env[11];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F15140 · subscribeActive
  function make15140(env) {
    return H.capture(function subscribeActive(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[6];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25704(scope);
    }, env);
  }

  // F15141 · activeChatIdOf
  function make15141(env) {
    return H.capture(function activeChatIdOf() {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[5];
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.chatId;
      }
      if (!(!(r2 == r0))) {
        r2 = null;
      }
      return r2;
    }, env);
  }

  // F25701
  function make25701(env) {
    return H.capture(function fn25701(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r5 = r3.identityId;
      r2 = env;
      r2 = r2[0];
      r4 = r2.identityId;
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.chatId;
        r2 = r2.chatId;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F25702
  function make25702(env) {
    return H.capture(function fn25702(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r5 = r3.identityId;
      r2 = env;
      r2 = r2[0];
      r4 = r2.identityId;
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.chatId;
        r2 = r2.chatId;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F25703 · t0
  function make25703(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[4];
      const get_add = value.add;
      const value2 = env[0];
      Reflect.apply(get_add, value, [value2]);
      const value3 = get_p[3];
      value2(value3);
      return make33355(env);
    }, env);
  }

  // F25704
  function make25704(env) {
    return H.capture(function fn25704() {
      const get_p = env.p;
      const value = get_p[6];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F33355
  function make33355(env) {
    return H.capture(function fn33355() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2152(void 0);
};
