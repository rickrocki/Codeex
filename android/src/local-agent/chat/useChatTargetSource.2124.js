// Metro 2124 · useChatTargetSource
module.exports = function(H) {
  // F2125
  function make2125(env) {
    return H.capture(function module2124(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_resolveChatTarget = make14959(void 0);
      scope[2] = fn_resolveChatTarget;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getResolvedChatTarget = make14962(scope);
      exports.hasUsableChannel = make14958(void 0);
      exports.resolveChatTarget = fn_resolveChatTarget;
      exports.resolveChatTargetSource = make14960(void 0);
      exports.useChatTargetSource = make14961(scope);
      exports.useResolvedChatTarget = make14963(scope);
      return void 0;
    }, env);
  }

  // F14958 · hasUsableChannel
  function make14958(env) {
    return H.capture(function hasUsableChannel(arg1) {
      const get_some = arg1.some;
      const value = make25603(void 0);
      return Reflect.apply(get_some, arg1, [value]);
    }, env);
  }

  // F14959 · resolveChatTarget
  function make14959(env) {
    return H.capture(function resolveChatTarget(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = H.scope(env);
              r6 = arg1;
              r4 = void 0;
              r8 = void 0;
              r3 = void 0;
              r2 = void 0;
              r5 = r6.filter;
              r1 = make25604(r4);
              r5 = Reflect.apply(r5, r6, [r1]);
              r0[0] = r5;
              r1 = make25605(r4);
              r0[1] = r1;
              r7 = make25606(r0);
              r0 = [];
              r1 = arg2;
              r0[0] = r1;
              r1 = arg3;
              r0[1] = r1;
              r6 = r0;
              r1 = H.begin(r6);
              r0 = 0;
            case 73:
              handler = -1;
              r9 = r6;
              step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
              r10 = r1;
              if (r10 === r4) { block = 133; continue; }
              handler = 126;
              r9 = Reflect.apply(r7, r4, [r9]);
              r8 = r9;
              if (r9 === r0) { block = 124; continue; }
              r9 = r8;
              if (r9) { block = 107; continue; }
              block = 73; continue;
            case 107:
              handler = 126;
              r9 = r8;
              r9 = r9.v;
              handler = -1;
              r10 = r1;
              H.close(r10, false);
              return r9;
            case 124:
              handler = 126;
              block = 73; continue;
            case 126:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 133:
              handler = -1;
              r0 = r5;
              r1 = H.begin(r0);
            case 139:
              handler = -1;
              r5 = r0;
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r6 = r1;
              if (r6 === r4) { block = 214; continue; }
              handler = 207;
              r3 = r5;
              r7 = r5.models;
              r6 = r7.find;
              r5 = make25607(r4);
              r5 = Reflect.apply(r6, r7, [r5]);
              r2 = r5;
              if (r5) { block = 185; continue; }
              block = 139; continue;
            case 185:
              handler = 207;
              r0 = {channel: null, model: null};
              r0.channel = r3;
              r0.model = r2;
              handler = -1;
              r2 = r1;
              H.close(r2, false);
              return r0;
            case 207:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 214:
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

  // F14960 · resolveChatTargetSource
  function make14960(env) {
    return H.capture(function resolveChatTargetSource(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arg1;
            r10 = [];
            r8 = arg2;
            r10[0] = r8;
            r8 = arg3;
            r10[1] = r8;
            r8 = r10.length;
            r1 = 0;
            r6 = r1 < r8;
            r4 = 1;
            r7 = null;
            r0 = 0;
            if (!r6) { block = 144; continue; }
          case 42:
            r9 = H.scope(env);
            r8 = r10[r0];
            r9[0] = r8;
            r6 = r8 == r7;
            r2 = r0;
            r3 = r1;
            r12 = void 0;
            if (r6) { block = 73; continue; }
            r12 = r8.model;
          case 73:
            r8 = void 0;
            if (!r12) { block = 125; continue; }
            r12 = r11.some;
            r9 = make33270(r9);
            r9 = Reflect.apply(r12, r11, [r9]);
            r8 = void 0;
            if (!r9) { block = 125; continue; }
            r9 = {v: null};
            r12 = ["chat", "identity"];
            r12 = r12[r2];
            r9.v = r12;
            r8 = r9;
          case 125:
            if (r8) { block = 152; continue; }
            r0 = r3 + r4;
            r9 = r10.length;
            r1 = r0;
            if (r1 < r9) { block = 42; continue; }
          case 144:
            r9 = "automatic";
            return r9;
          case 152:
            r8 = r8.v;
            return r8;
        }
      }
    }, env);
  }

  // F14961 · useChatTargetSource
  function make14961(env) {
    return H.capture(function useChatTargetSource(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r14 = arg1;
            r10 = r9[0];
            r9 = r9[1];
            r11 = r9[0];
            r6 = void 0;
            r11 = Reflect.apply(r10, r6, [r11]);
            r11 = r11.c;
            r4 = 4;
            r11 = Reflect.apply(r11, r6, [r4]);
            r12 = r9[1];
            r12 = Reflect.apply(r10, r6, [r12]);
            r12 = r12.useLocalAgentConfig;
            r13 = Reflect.apply(r12, r6, []);
            r9 = r9[2];
            r9 = Reflect.apply(r10, r6, [r9]);
            r9 = r9.useLocalChatSelection;
            r12 = Reflect.apply(r9, r6, [r14]);
            r9 = r11[0];
            if (!(r9 === r14)) { block = 110; continue; }
            r9 = r11[1];
            if (!(r9 === r13)) { block = 110; continue; }
            r9 = r11[2];
            if (!(r9 === r12)) { block = 110; continue; }
            r9 = r11[3];
            block = 370; continue;
          case 110:
            r18 = r13.channels;
            r10 = H.scope(null);
            r10[0] = r14;
            r16 = r13.identities;
            r15 = r16.find;
            r10 = make25608(r10);
            r15 = Reflect.apply(r15, r16, [r10]);
            r8 = null;
            r7 = r15 == r8;
            r10 = void 0;
            if (r7) { block = 178; continue; }
            r15 = r15.defaultModels;
            r7 = r15 == r8;
            r10 = void 0;
            if (r7) { block = 178; continue; }
            r10 = r15.text;
          case 178:
            r17 = [];
            r17[0] = r12;
            r17[1] = r10;
            r10 = r17.length;
            r5 = 0;
            r7 = r5 < r10;
            r16 = "automatic";
            r4 = 1;
            r0 = 0;
            r1 = 0;
            r10 = r16;
            if (!r7) { block = 345; continue; }
          case 223:
            r19 = H.scope(null);
            r15 = r17[r0];
            r19[0] = r15;
            r7 = r15 == r8;
            r3 = r0;
            r2 = r1;
            r20 = void 0;
            if (r7) { block = 257; continue; }
            r20 = r15.model;
          case 257:
            r15 = void 0;
            if (!r20) { block = 309; continue; }
            r20 = r18.some;
            r19 = make33270(r19);
            r19 = Reflect.apply(r20, r18, [r19]);
            r15 = void 0;
            if (!r19) { block = 309; continue; }
            r19 = {v: null};
            r20 = ["chat", "identity"];
            r20 = r20[r3];
            r19.v = r20;
            r15 = r19;
          case 309:
            if (r15) { block = 339; continue; }
            r2 = r2 + r4;
            r19 = r17.length;
            r7 = r2 < r19;
            r0 = r2;
            r1 = r0;
            r10 = r16;
            if (r7) { block = 223; continue; }
            block = 345; continue;
          case 339:
            r10 = r15.v;
          case 345:
            r11[r5] = r14;
            r11[r4] = r13;
            r4 = 2;
            r11[r4] = r12;
            r4 = 3;
            r11[r4] = r10;
            r9 = r10;
          case 370:
            return r9;
        }
      }
    }, env);
  }

  // F14962 · getResolvedChatTarget
  function make14962(env) {
    return H.capture(function getResolvedChatTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r8 = arg1;
      r4 = r5[0];
      r3 = r5[1];
      r6 = r3[1];
      r0 = void 0;
      r6 = Reflect.apply(r4, r0, [r6]);
      r6 = r6.localAgentConfig;
      r7 = Reflect.apply(r6, r0, []);
      r6 = r5[2];
      r5 = r7.channels;
      r3 = r3[2];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.getLocalChatSelection;
      r4 = Reflect.apply(r3, r0, [r8]);
      r3 = H.scope(null);
      r3[0] = r8;
      r8 = r7.identities;
      r7 = r8.find;
      r3 = make25608(r3);
      r7 = Reflect.apply(r7, r8, [r3]);
      r1 = null;
      r2 = r7 == r1;
      r3 = void 0;
      if (!(r2)) {
        r7 = r7.defaultModels;
        r1 = r7 == r1;
        r3 = void 0;
        if (!(r1)) {
          r3 = r7.text;
        }
      }
      r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F14963 · useResolvedChatTarget
  function make14963(env) {
    return H.capture(function useResolvedChatTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r9 = arg1;
            r7 = r5[0];
            r4 = r5[1];
            r6 = r4[0];
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.c;
            r0 = 4;
            r6 = Reflect.apply(r6, r1, [r0]);
            r8 = r4[1];
            r8 = Reflect.apply(r7, r1, [r8]);
            r8 = r8.useLocalAgentConfig;
            r8 = Reflect.apply(r8, r1, []);
            r4 = r4[2];
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.useLocalChatSelection;
            r7 = Reflect.apply(r4, r1, [r9]);
            r4 = r6[0];
            if (!(r4 === r9)) { block = 107; continue; }
            r4 = r6[1];
            if (!(r4 === r8)) { block = 107; continue; }
            r4 = r6[2];
            if (!(r4 === r7)) { block = 107; continue; }
            r4 = r6[3];
            block = 216; continue;
          case 107:
            r11 = r5[2];
            r10 = r8.channels;
            r5 = H.scope(null);
            r5[0] = r9;
            r13 = r8.identities;
            r12 = r13.find;
            r5 = make25608(r5);
            r12 = Reflect.apply(r12, r13, [r5]);
            r2 = null;
            r3 = r12 == r2;
            r5 = void 0;
            if (r3) { block = 179; continue; }
            r12 = r12.defaultModels;
            r2 = r12 == r2;
            r5 = void 0;
            if (r2) { block = 179; continue; }
            r5 = r12.text;
          case 179:
            r5 = Reflect.apply(r11, r1, [r10, r7, r5]);
            r0 = 0;
            r6[r0] = r9;
            r0 = 1;
            r6[r0] = r8;
            r0 = 2;
            r6[r0] = r7;
            r0 = 3;
            r6[r0] = r5;
            r4 = r5;
          case 216:
            return r4;
        }
      }
    }, env);
  }

  // F25603
  function make25603(env) {
    return H.capture(function fn25603(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.baseUrl;
      r1 = r3.trim;
      r3 = Reflect.apply(r1, r3, []);
      r1 = "";
      r1 = r3 !== r1;
      if (r1) {
        r4 = r2.models;
        r3 = r4.some;
        r0 = void 0;
        r2 = make33268(r0);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F25604
  function make25604(env) {
    return H.capture(function fn25604(arg1) {
      const get_baseUrl = arg1.baseUrl;
      const get_trim = get_baseUrl.trim;
      const value = Reflect.apply(get_trim, get_baseUrl, []);
      return value !== "";
    }, env);
  }

  // F25605 · withEffort
  function make25605(env) {
    return H.capture(function withEffort(arg1, arg2, arg3) {
    }, env);
  }

  // F25606 · _loop
  function make25606(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(null);
            r7 = arg1;
            r5[0] = r7;
            r1 = null;
            r3 = r7 == r1;
            r2 = void 0;
            r4 = void 0;
            if (r3) { block = 32; continue; }
            r4 = r7.channelId;
          case 32:
            if (!r4) { block = 43; continue; }
            r4 = r7.model;
            if (r4) { block = 47; continue; }
          case 43:
            r0 = 0;
            return r0;
          case 47:
            r4 = env;
            r8 = r4[0];
            r6 = r8.find;
            r5 = make33269(r5);
            r6 = Reflect.apply(r6, r8, [r5]);
            r1 = r6 == r1;
            r5 = void 0;
            if (r1) { block = 99; continue; }
            r10 = r6.models;
            r9 = r10.includes;
            r8 = r7.model;
            r5 = Reflect.apply(r9, r10, [r8]);
          case 99:
            if (r5) { block = 104; continue; }
            return r2;
          case 104:
            r5 = r4[1];
            r4 = r7.model;
            if (typeof r5 === "function") { block = 131; continue; }
            r12 = "Trying to call a non-function";
            r5 = H.invalid(r12);
          case 131:
            r5 = {channel: null, model: null};
            r5.channel = r6;
            r5.model = r4;
            r4 = r7.reasoningEffort;
            if (r4) { block = 158; continue; }
            r6 = {};
            block = 177; continue;
          case 158:
            r4 = {reasoningEffort: null};
            r7 = r7.reasoningEffort;
            r4.reasoningEffort = r7;
            r6 = r4;
          case 177:
            r4 = {v: null};
            r12 = r5;
            r11 = r6;
            r6 = H.spread(r12, r11);
            r4.v = r5;
            return r4;
        }
      }
    }, env);
  }

  // F25607
  function make25607(env) {
    return H.capture(function fn25607(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F25608
  function make25608(env) {
    return H.capture(function fn25608(arg1) {
      const get_chats = arg1.chats;
      const get_some = get_chats.some;
      const value = make33271(env);
      return Reflect.apply(get_some, get_chats, [value]);
    }, env);
  }

  // F33268
  function make33268(env) {
    return H.capture(function fn33268(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F33269
  function make33269(env) {
    return H.capture(function fn33269(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_channelId = value.channelId;
      return get_id === get_channelId;
    }, env);
  }

  // F33270
  function make33270(env) {
    return H.capture(function fn33270(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.baseUrl;
      r1 = r4.trim;
      r1 = Reflect.apply(r1, r4, []);
      if (r1) {
        r5 = r3.id;
        r4 = r2[0];
        r4 = r4.channelId;
        r1 = r5 === r4;
      }
      if (r1) {
        r4 = r3.models;
        r3 = r4.includes;
        r2 = r2[0];
        r2 = r2.model;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F33271
  function make33271(env) {
    return H.capture(function fn33271(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  return make2125(void 0);
};
