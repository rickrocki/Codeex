// Metro 2229 · getChatFollowReplies
module.exports = function(H) {
  // F2230
  function make2230(env) {
    return H.capture(function module2229(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[5] = make15721(scope);
      scope[6] = make15725(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CHAT_FOLLOW_REPLIES_DEFAULT = void 0;
      exports.CHAT_FOLLOW_REPLIES_KEY = void 0;
      exports.getChatFollowReplies = make15722(scope);
      exports.parseChatFollowReplies = make15726(void 0);
      exports.setChatFollowReplies = make15724(scope);
      exports.subscribeChatFollowReplies = make15723(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      exports.CHAT_FOLLOW_REPLIES_KEY = "dsh.ui.chat-follow-replies.v1";
      scope[2] = "dsh.ui.chat-follow-replies.v1";
      exports.CHAT_FOLLOW_REPLIES_DEFAULT = true;
      scope[3] = true;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[4] = value9;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value10 = Reflect.apply(get_resolve, global_Promise, []);
      const get_then = value10.then;
      const value11 = make15727(scope);
      const value12 = Reflect.apply(get_then, value10, [value11]);
      const get_then2 = value12.then;
      const value13 = make15728(scope);
      const value14 = Reflect.apply(get_then2, value12, [value13]);
      const get_catch = value14.catch;
      const value15 = make15729(void 0);
      Reflect.apply(get_catch, value14, [value15]);
      return void 0;
    }, env);
  }

  // F15721 · emit
  function make15721(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r0 = env;
              r0 = r0[4];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 33:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 60; continue; }
              handler = 53;
              r3 = Reflect.apply(r3, r0, []);
              block = 33; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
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

  // F15722 · getChatFollowReplies
  function make15722(env) {
    return H.capture(function getChatFollowReplies() {
      return env[3];
    }, env);
  }

  // F15723 · subscribeChatFollowReplies
  function make15723(env) {
    return H.capture(function subscribeChatFollowReplies(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26134(scope);
    }, env);
  }

  // F15724 · setChatFollowReplies
  function make15724(env) {
    return H.capture(function setChatFollowReplies(arg1) {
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

  // F15725 · _setChatFollowReplies
  function make15725(env) {
    return H.capture(function _setChatFollowReplies() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26135(r4);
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

  // F15726 · parseChatFollowReplies
  function make15726(env) {
    return H.capture(function parseChatFollowReplies(arg1) {
      return arg1 !== "false";
    }, env);
  }

  // F15727
  function make15727(env) {
    return H.capture(function fn15727() {
      const value = env[1];
      const get_default = value.default;
      const get_getItem = get_default.getItem;
      const value2 = env[2];
      return Reflect.apply(get_getItem, get_default, [value2]);
    }, env);
  }

  // F15728
  function make15728(env) {
    return H.capture(function fn15728(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r4 = "false";
      r3 = arg1;
      r0 = r3 !== r4;
      r3 = r2[3];
      if (!(r0 === r3)) {
        r2[3] = r0;
        r2 = r2[5];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15729
  function make15729(env) {
    return H.capture(function fn15729() {
      return void 0;
    }, env);
  }

  // F26134
  function make26134(env) {
    return H.capture(function fn26134() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F26135
  function make26135(env) {
    return H.capture(function fn26135(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make33594(scope));
    }, env);
  }

  // F33594 · ?anon_0_
  function make33594(env) {
    return H.capture(function fn33594(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 320; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 286; continue; }
            case 51:
              handler = 258;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[3] = r11;
              block = 120; continue;
            case 84:
              handler = 258;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 258;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 116:
              handler = 258;
              r1[3] = r11;
            case 120:
              handler = 258;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 258;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r15 = r1[0];
              r10[3] = r15;
              r6 = r10[5];
              r6 = Reflect.apply(r6, r9, []);
              r1[3] = r5;
              r6 = r10[1];
              r14 = r6.default;
              r13 = r14.setItem;
              r12 = r10[2];
              r6 = H.globalValue("String");
              r6 = Reflect.apply(r6, r9, [r15]);
              r12 = Reflect.apply(r13, r14, [r12, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 230:
              handler = 258;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 249:
              handler = 258;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 258:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 277; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 277:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 286:
              handler = -1;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 306; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 306:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 318:
              handler = -1;
              throw r0;
            case 320:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2230(void 0);
};
