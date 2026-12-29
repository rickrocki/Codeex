// Metro 2114 · deleteLocalAgentChat
module.exports = function(H) {
  // F2115
  function make2115(env) {
    return H.capture(function module2114(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make14830(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deleteLocalAgentChat = make14831(scope);
      exports.deleteLocalAgentIdentity = make14832(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[3] = value6;
      const global_Map2 = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map2, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[4] = value8;
      const global_Map3 = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map3, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[5] = value10;
      return void 0;
    }, env);
  }

  // F14830 · clearChat
  function make14830(env) {
    return H.capture(function clearChat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = H.scope(env);
      r6 = arg1;
      r3[0] = r6;
      r5 = r2[5];
      r1 = r5.get;
      r1 = Reflect.apply(r1, r5, [r6]);
      if (!(r1)) {
        r2 = r2[2];
        r4 = r2.default;
        r0 = void 0;
        r2 = make25512(r3);
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        r4 = r5.set;
        r4 = Reflect.apply(r4, r5, [r6, r2]);
        r5 = r2.then;
        r4 = make25514(r3);
        r3 = make25513(r3);
        r3 = Reflect.apply(r5, r2, [r3, r4]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F14831 · deleteLocalAgentChat
  function make14831(env) {
    return H.capture(function deleteLocalAgentChat(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = H.scope(env);
      r1 = arg1;
      r3[0] = r1;
      r6 = arg2;
      r3[1] = r6;
      r5 = r2[3];
      r1 = r5.get;
      r1 = Reflect.apply(r1, r5, [r6]);
      if (!(r1)) {
        r2 = r2[2];
        r4 = r2.default;
        r0 = void 0;
        r2 = make25515(r3);
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        r4 = r5.set;
        r4 = Reflect.apply(r4, r5, [r6, r2]);
        r5 = r2.then;
        r4 = make25517(r3);
        r3 = make25516(r3);
        r3 = Reflect.apply(r5, r2, [r3, r4]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F14832 · deleteLocalAgentIdentity
  function make14832(env) {
    return H.capture(function deleteLocalAgentIdentity(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = H.scope(env);
      r6 = arg1;
      r3[0] = r6;
      r5 = r2[4];
      r1 = r5.get;
      r1 = Reflect.apply(r1, r5, [r6]);
      if (!(r1)) {
        r2 = r2[2];
        r4 = r2.default;
        r0 = void 0;
        r2 = make25518(r3);
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        r4 = r5.set;
        r4 = Reflect.apply(r4, r5, [r6, r2]);
        r5 = r2.then;
        r4 = make25520(r3);
        r3 = make25519(r3);
        r3 = Reflect.apply(r5, r2, [r3, r4]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F25512
  function make25512(env) {
    return H.capture(function fn25512() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make33230(scope));
    }, env);
  }

  // F25513
  function make25513(env) {
    return H.capture(function fn25513() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  // F25514
  function make25514(env) {
    return H.capture(function fn25514() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  // F25515
  function make25515(env) {
    return H.capture(function fn25515() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make33231(scope));
    }, env);
  }

  // F25516
  function make25516(env) {
    return H.capture(function fn25516() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[1];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  // F25517
  function make25517(env) {
    return H.capture(function fn25517() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[1];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  // F25518
  function make25518(env) {
    return H.capture(function fn25518() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33232(scope));
    }, env);
  }

  // F25519
  function make25519(env) {
    return H.capture(function fn25519() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  // F25520
  function make25520(env) {
    return H.capture(function fn25520() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  // F33230 · ?anon_0_
  function make33230(env) {
    return H.capture(function fn33230() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 759; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 722; continue; }
              handler = 711;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 600; continue; }
              r5 = 1;
              if (r5 === r7) { block = 495; continue; }
              if (r4 === r7) { block = 390; continue; }
              if (r6 === r7) { block = 177; continue; }
              if (r3 === r5) { block = 168; continue; }
              if (r3 === r4) { block = 149; continue; }
              r7 = r1[0];
              r8 = r7.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[8];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.disposeLocalChat;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 149:
              handler = 711;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 168:
              handler = 711;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 177:
              handler = 711;
              if (r3 === r5) { block = 381; continue; }
              if (r3 === r4) { block = 362; continue; }
              r10 = r1[0];
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r11 = r10.p;
              r13 = r11[0];
              r7 = r11[1];
              r7 = r7[5];
              r12 = void 0;
              r7 = Reflect.apply(r13, r12, [r7]);
              r13 = r7.clearChatDraft;
              r7 = r10[0];
              r13 = Reflect.apply(r13, r12, [r7]);
              r7 = [];
              r7[0] = r13;
              r14 = r11[0];
              r13 = r11[1];
              r13 = r13[6];
              r13 = Reflect.apply(r14, r12, [r13]);
              r14 = r13.clearLocalChatSelection;
              r13 = r10[0];
              r13 = Reflect.apply(r14, r12, [r13]);
              r7[1] = r13;
              r13 = r11[0];
              r11 = r11[1];
              r11 = r11[7];
              r11 = Reflect.apply(r13, r12, [r11]);
              r11 = r11.clearLocalChatReading;
              r10 = r10[0];
              r10 = Reflect.apply(r11, r12, [r10]);
              r7[2] = r10;
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 4;
              r1[1] = r7;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 362:
              handler = 711;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 381:
              handler = 711;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 390:
              handler = 711;
              if (r3 === r5) { block = 486; continue; }
              if (r3 === r4) { block = 467; continue; }
              r7 = r1[0];
              r8 = r7.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.removeAttachmentDirectory;
              r7 = r7[0];
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r6;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 467:
              handler = 711;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 486:
              handler = 711;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 495:
              handler = 711;
              if (r3 === r5) { block = 591; continue; }
              if (r3 === r4) { block = 572; continue; }
              r7 = r1[0];
              r8 = r7.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.deleteMessagesByChat;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 572:
              handler = 711;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 591:
              handler = 711;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 600:
              handler = 711;
              r5 = 1;
              if (r3 === r5) { block = 702; continue; }
              if (r3 === r4) { block = 683; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.drainDeletedLocalChat;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 683:
              handler = 711;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 702:
              handler = 711;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 711:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 722:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 757; continue; }
              if (r3 === r4) { block = 745; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 745:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 757:
              handler = -1;
              throw r0;
            case 759:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33231 · ?anon_0_
  function make33231(env) {
    return H.capture(function fn33231() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 633; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 596; continue; }
              handler = 585;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 464; continue; }
              r5 = 1;
              if (r5 === r7) { block = 238; continue; }
              if (r4 === r7) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 100:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 119:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 128:
              handler = 585;
              if (r3 === r5) { block = 229; continue; }
              if (r3 === r4) { block = 210; continue; }
              r7 = r1[1];
              r8 = r7.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[9];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.deleteAgentChat;
              r8 = r7[0];
              r7 = r7[1];
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 210:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 229:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 238:
              handler = 585;
              if (r3 === r5) { block = 455; continue; }
              if (r3 === r4) { block = 436; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[9];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.localAgentConfig;
              r8 = Reflect.apply(r8, r9, []);
              r11 = r8.identities;
              r10 = r11.find;
              r8 = r7.p;
              r8 = make37134(r8);
              r8 = Reflect.apply(r10, r11, [r8]);
              r7[0] = r8;
              r10 = r7[0];
              r7 = null;
              r8 = r10 == r7;
              r7 = void 0;
              if (r8) { block = 366; continue; }
              r8 = r1[0];
              r11 = r10.chats;
              r10 = r11.some;
              r8 = r8.p;
              r8 = make37135(r8);
              r7 = Reflect.apply(r10, r11, [r8]);
            case 366:
              handler = 585;
              if (r7) { block = 388; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 388:
              handler = 585;
              r7 = r1[1];
              r8 = r7.p;
              r8 = r8[6];
              r7 = r7[1];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 436:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 455:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 464:
              handler = 585;
              r5 = 1;
              if (r3 === r5) { block = 576; continue; }
              if (r3 === r4) { block = 557; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(r7);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[9];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.ensureLocalAgentConfigLoaded;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 557:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 576:
              handler = 585;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 585:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 596:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 631; continue; }
              if (r3 === r4) { block = 619; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 619:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 631:
              handler = -1;
              throw r0;
            case 633:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F33232 · ?anon_0_
  function make33232(env) {
    return H.capture(function fn33232() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 987; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r17 = 0;
              r16 = env.p;
              r15 = void 0;
              r14 = r16.p;
              r5 = 1;
              r13 = true;
              r12 = globalThis;
              r11 = false;
              r10 = 4;
              r9 = "rejected";
              r8 = null;
              if (r18 === r7) { block = 953; continue; }
            case 68:
              handler = 918;
              r2 = r4;
              r1[5] = r4;
              r18 = r1[4];
              if (r17 === r18) { block = 797; continue; }
              if (r5 === r18) { block = 531; continue; }
              if (r4 === r18) { block = 477; continue; }
              if (r7 === r18) { block = 255; continue; }
              if (r3 === r5) { block = 246; continue; }
              if (r3 === r4) { block = 182; continue; }
              r1[3] = r17;
              r18 = r1[1];
              r19 = r18.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.markLocalAgentIdentityDeleting;
              r18 = r18[0];
              r18 = Reflect.apply(r19, r15, [r18, r11]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 182:
              handler = 918;
              r1[3] = r17;
              r18 = r1[1];
              r19 = r18.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.markLocalAgentIdentityDeleting;
              r18 = r18[0];
              r18 = Reflect.apply(r19, r15, [r18, r11]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 246:
              handler = 918;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 255:
              handler = 918;
              if (r3 === r5) { block = 468; continue; }
              if (r3 === r4) { block = 404; continue; }
              r18 = r1[0];
              r18[2] = r0;
              r21 = r18[2];
              r20 = r21.find;
              r19 = make37138(r15);
              r19 = Reflect.apply(r20, r21, [r19]);
              r18[3] = r19;
              r19 = r18[3];
              r20 = r19 == r8;
              r18 = void 0;
              if (r20) { block = 318; continue; }
              r18 = r19.status;
            case 318:
              handler = 918;
              if (r18 === r9) { block = 389; continue; }
              r18 = r1[1];
              r19 = r18.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[9];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.deleteAgentIdentity;
              r18 = r18[0];
              r19 = Reflect.apply(r19, r15, [r18]);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 389:
              handler = 918;
              r18 = r1[0];
              r18 = r18[3];
              r18 = r18.reason;
              throw r18;
            case 404:
              handler = 918;
              r1[3] = r17;
              r18 = r1[1];
              r19 = r18.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.markLocalAgentIdentityDeleting;
              r18 = r18[0];
              r18 = Reflect.apply(r19, r15, [r18, r11]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 468:
              handler = 918;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 477:
              handler = 918;
              r19 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r17;
              r20 = r19.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[2];
              r20 = Reflect.apply(r21, r15, [r20]);
              r20 = r20.markLocalAgentIdentityDeleting;
              r19 = r19[0];
              r19 = Reflect.apply(r20, r15, [r19, r11]);
              throw r18;
            case 531:
              handler = 918;
              if (r3 === r5) { block = 788; continue; }
              if (r3 === r4) { block = 769; continue; }
              r18 = r1[0];
              r19 = r1[1];
              r19 = r19.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[9];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.localAgentConfig;
              r19 = Reflect.apply(r19, r15, []);
              r21 = r19.identities;
              r20 = r21.find;
              r19 = r18.p;
              r19 = make37136(r19);
              r19 = Reflect.apply(r20, r21, [r19]);
              r18[0] = r19;
              r18 = r18[0];
              if (r18) { block = 639; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 639:
              handler = 918;
              r18 = r1[1];
              r19 = r18.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.markLocalAgentIdentityDeleting;
              r18 = r18[0];
              r18 = Reflect.apply(r19, r15, [r18, r13]);
              r18 = r1[0];
              r1[3] = r5;
              r19 = r18[0];
              r21 = r19.chats;
              r20 = r21.map;
              r19 = r18.p.p;
              r19 = make37137(r19);
              r19 = Reflect.apply(r20, r21, [r19]);
              r18[1] = r19;
              r20 = H.globalValue("Promise");
              r19 = r20.allSettled;
              r18 = r18[1];
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 769:
              handler = 918;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 788:
              handler = 918;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 797:
              handler = 918;
              if (r3 === r5) { block = 909; continue; }
              if (r3 === r4) { block = 890; continue; }
              r1[1] = r16;
              r18 = H.scope(r16);
              r1[0] = r18;
              r18[0] = r15;
              r18[1] = r15;
              r18[2] = r15;
              r18[3] = r15;
              r19 = r14[0];
              r18 = r14[1];
              r18 = r18[9];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.ensureLocalAgentConfigLoaded;
              r19 = Reflect.apply(r18, r15, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 890:
              handler = 918;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 909:
              handler = 918;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 918:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[2] = r18;
              r18 = r1[3];
              if (r17 === r18) { block = 944; continue; }
              r1[4] = r4;
              block = 68; continue;
            case 944:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 953:
              handler = -1;
              if (r3 === r5) { block = 985; continue; }
              if (r3 === r4) { block = 973; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 973:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 985:
              handler = -1;
              throw r0;
            case 987:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37134
  function make37134(env) {
    return H.capture(function fn37134(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F37135
  function make37135(env) {
    return H.capture(function fn37135(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F37136
  function make37136(env) {
    return H.capture(function fn37136(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F37137
  function make37137(env) {
    return H.capture(function fn37137(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = arg1;
      r6 = r1.id;
      r3 = H.scope(env);
      r3[0] = r6;
      r5 = r2[5];
      r1 = r5.get;
      r1 = Reflect.apply(r1, r5, [r6]);
      if (!(r1)) {
        r2 = r2[2];
        r4 = r2.default;
        r0 = void 0;
        r2 = make25512(r3);
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        r4 = r5.set;
        r4 = Reflect.apply(r4, r5, [r6, r2]);
        r5 = r2.then;
        r4 = make25514(r3);
        r3 = make25513(r3);
        r3 = Reflect.apply(r5, r2, [r3, r4]);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F37138
  function make37138(env) {
    return H.capture(function fn37138(arg1) {
      const get_status = arg1.status;
      return get_status === "rejected";
    }, env);
  }

  return make2115(void 0);
};
