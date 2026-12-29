// Metro 2115 · clearChatDraft
module.exports = function(H) {
  // F2116
  function make2116(env) {
    return H.capture(function module2115(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make14835(scope);
      scope[8] = make14837(scope);
      scope[9] = make14839(scope);
      scope[10] = make14841(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearChatDraft = make14840(scope);
      exports.getChatAttachmentDrafts = make14833(scope);
      exports.loadChatDraft = make14836(scope);
      exports.saveChatAttachmentDrafts = make14834(scope);
      exports.saveChatDraft = make14838(scope);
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
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[4] = value9;
      const global_Map2 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[5] = value11;
      scope[6] = "dsh-local-agent-draft:";
      return void 0;
    }, env);
  }

  // F14833 · getChatAttachmentDrafts
  function make14833(env) {
    return H.capture(function getChatAttachmentDrafts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[5];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = [];
      }
      return r1;
    }, env);
  }

  // F14834 · saveChatAttachmentDrafts
  function make14834(env) {
    return H.capture(function saveChatAttachmentDrafts(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arg1;
      r5 = r2[0];
      r3 = r2[1];
      r3 = r3[3];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.isLocalChatDeleted;
      r3 = Reflect.apply(r3, r1, [r4]);
      if (!(r3)) {
        r6 = arg2;
        r3 = r6.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r5 = r2[5];
          r3 = r5.set;
          r3 = Reflect.apply(r3, r5, [r4, r6]);
        } else {
          r3 = r2[5];
          r2 = r3.delete;
          r2 = Reflect.apply(r2, r3, [r4]);
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F14835 · draftKey
  function make14835(env) {
    return H.capture(function draftKey(arg1) {
      const value = env[6];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, arg1]);
    }, env);
  }

  // F14836 · loadChatDraft
  function make14836(env) {
    return H.capture(function loadChatDraft(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F14837 · _loadChatDraft
  function make14837(env) {
    return H.capture(function _loadChatDraft() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25521(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F14838 · saveChatDraft
  function make14838(env) {
    return H.capture(function saveChatDraft(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F14839 · _saveChatDraft
  function make14839(env) {
    return H.capture(function _saveChatDraft() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25522(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F14840 · clearChatDraft
  function make14840(env) {
    return H.capture(function clearChatDraft(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F14841 · _clearChatDraft
  function make14841(env) {
    return H.capture(function _clearChatDraft() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25523(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F25521
  function make25521(env) {
    return H.capture(function fn25521(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make33233(scope));
    }, env);
  }

  // F25522
  function make25522(env) {
    return H.capture(function fn25522(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make33234(scope));
    }, env);
  }

  // F25523
  function make25523(env) {
    return H.capture(function fn25523(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33235(scope));
    }, env);
  }

  // F33233 · ?anon_0_
  function make33233(env) {
    return H.capture(function fn33233(arg1) {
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
              if (r0 === r4) { block = 555; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = env.p;
              r9 = null;
              r8 = "";
              if (r6 === r7) { block = 521; continue; }
            case 55:
              handler = 493;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r12 === r6) { block = 366; continue; }
              if (r5 === r6) { block = 343; continue; }
              if (r4 === r6) { block = 163; continue; }
              if (r3 === r5) { block = 154; continue; }
              if (r3 === r4) { block = 131; continue; }
              r1[1] = r0;
              if (!(r0 == r9)) { block = 104; continue; }
              r1[1] = r8;
            case 104:
              handler = 493;
              r13 = r1[1];
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 131:
              handler = 493;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 154:
              handler = 493;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 163:
              handler = 493;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 311; continue; }
              r6 = r1[2];
              r13 = r1[3];
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r11, [r13]);
              r13 = r13.isLocalChatDeleted;
              r6 = r6[0];
              r6 = Reflect.apply(r13, r11, [r6]);
              if (r6) { block = 288; continue; }
              r6 = r1[2];
              r15 = r1[3];
              r13 = r15[3];
              r14 = r13.default;
              r13 = r14.getItem;
              r15 = r15[7];
              r6 = r6[0];
              r6 = Reflect.apply(r15, r11, [r6]);
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 288:
              handler = 493;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: "", done: true};
              return r6;
            case 311:
              handler = 493;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 334:
              handler = 493;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 343:
              handler = 493;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: "", done: true};
              return r6;
            case 366:
              handler = 493;
              if (r3 === r5) { block = 484; continue; }
              if (r3 === r4) { block = 465; continue; }
              r1[3] = r10;
              r6 = H.scope(null);
              r1[2] = r6;
              r14 = r1[0];
              r6[0] = r14;
              r1[4] = r5;
              r13 = r10[4];
              r6 = r13.get;
              r15 = Reflect.apply(r6, r13, [r14]);
              r6 = r15 == r9;
              r13 = void 0;
              if (r6) { block = 438; continue; }
              r14 = r15.catch;
              r6 = make37139(r11);
              r13 = Reflect.apply(r14, r15, [r6]);
            case 438:
              handler = 493;
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 465:
              handler = 493;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 484:
              handler = 493;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 493:
              handler = -1;
              r6 = caught;
              r13 = r1[4];
              if (r12 === r13) { block = 512; continue; }
              r1[5] = r5;
              block = 55; continue;
            case 512:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 521:
              handler = -1;
              if (r3 === r5) { block = 553; continue; }
              if (r3 === r4) { block = 541; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 541:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 553:
              handler = -1;
              throw r0;
            case 555:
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

  // F33234 · ?anon_0_
  function make33234(env) {
    return H.capture(function fn33234(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 699; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = globalThis;
              r9 = null;
              r8 = env.p;
              if (r13 === r7) { block = 665; continue; }
            case 53:
              handler = 617;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 348; continue; }
              if (r5 === r13) { block = 275; continue; }
              if (r4 === r13) { block = 188; continue; }
              if (r3 === r5) { block = 179; continue; }
              if (r3 === r4) { block = 96; continue; }
              r1[6] = r5;
              block = 192; continue;
            case 96:
              handler = 617;
              r1[6] = r12;
              r13 = r1[3];
              r14 = r1[4];
              r16 = r14[4];
              r15 = r16.get;
              r14 = r13[0];
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = r13[2];
              if (!(r14 === r13)) { block = 160; continue; }
              r13 = r1[3];
              r14 = r1[4];
              r15 = r14[4];
              r14 = r15.delete;
              r13 = r13[0];
              r13 = Reflect.apply(r14, r15, [r13]);
            case 160:
              handler = 617;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 179:
              handler = 617;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 188:
              handler = 617;
              r1[6] = r5;
            case 192:
              handler = 617;
              r1[6] = r12;
              r13 = r1[3];
              r14 = r1[4];
              r16 = r14[4];
              r15 = r16.get;
              r14 = r13[0];
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = r13[2];
              if (!(r14 === r13)) { block = 256; continue; }
              r13 = r1[3];
              r14 = r1[4];
              r15 = r14[4];
              r14 = r15.delete;
              r13 = r13[0];
              r13 = Reflect.apply(r14, r15, [r13]);
            case 256:
              handler = 617;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 275:
              handler = 617;
              r14 = r1[3];
              r15 = r1[4];
              r13 = r1[5];
              r6 = r13;
              r1[6] = r12;
              r17 = r15[4];
              r16 = r17.get;
              r15 = r14[0];
              r15 = Reflect.apply(r16, r17, [r15]);
              r14 = r14[2];
              if (!(r15 === r14)) { block = 346; continue; }
              r14 = r1[3];
              r15 = r1[4];
              r16 = r15[4];
              r15 = r16.delete;
              r14 = r14[0];
              r14 = Reflect.apply(r15, r16, [r14]);
            case 346:
              handler = 617;
              throw r13;
            case 348:
              handler = 617;
              if (r3 === r5) { block = 608; continue; }
              if (r3 === r4) { block = 589; continue; }
              r1[4] = r8;
              r13 = H.scope(r8);
              r1[3] = r13;
              r16 = r1[0];
              r13[0] = r16;
              r14 = r1[1];
              r13[1] = r14;
              r13[2] = r11;
              r15 = r8[0];
              r14 = r8[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r11, [r14]);
              r14 = r14.isLocalChatDeleted;
              r14 = Reflect.apply(r14, r11, [r16]);
              if (r14) { block = 570; continue; }
              r15 = r8[4];
              r14 = r15.get;
              r14 = Reflect.apply(r14, r15, [r16]);
              r1[2] = r14;
              if (!(r14 == r9)) { block = 472; continue; }
              r15 = H.globalValue("Promise");
              r14 = r15.resolve;
              r14 = Reflect.apply(r14, r15, []);
              r1[2] = r14;
            case 472:
              handler = 617;
              r17 = r1[2];
              r15 = r17.catch;
              r14 = make37140(r11);
              r17 = Reflect.apply(r15, r17, [r14]);
              r15 = r17.then;
              r14 = r8[2];
              r18 = r14.default;
              r14 = make37141(r13);
              r14 = Reflect.apply(r18, r11, [r14]);
              r14 = Reflect.apply(r15, r17, [r14]);
              r13[2] = r14;
              r15 = r8[4];
              r13 = r15.set;
              r13 = Reflect.apply(r13, r15, [r16, r14]);
              r1[6] = r4;
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 570:
              handler = 617;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 589:
              handler = 617;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 608:
              handler = 617;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 617:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 656; continue; }
              if (r5 === r13) { block = 647; continue; }
              r1[7] = r4;
              block = 53; continue;
            case 647:
              handler = -1;
              r1[7] = r5;
              block = 53; continue;
            case 656:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 665:
              handler = -1;
              if (r3 === r5) { block = 697; continue; }
              if (r3 === r4) { block = 685; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 685:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 697:
              handler = -1;
              throw r0;
            case 699:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33235 · ?anon_0_
  function make33235(env) {
    return H.capture(function fn33235(arg1) {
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
              if (r0 === r4) { block = 451; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 414; continue; }
              handler = 403;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 253; continue; }
              r5 = 1;
              if (r5 === r7) { block = 147; continue; }
              if (r3 === r5) { block = 138; continue; }
              if (r3 === r4) { block = 119; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[4];
              r8 = r9.delete;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 119:
              handler = 403;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 138:
              handler = 403;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 147:
              handler = 403;
              if (r3 === r5) { block = 244; continue; }
              if (r3 === r4) { block = 225; continue; }
              r7 = r1[1];
              r10 = r1[2];
              r8 = r10[3];
              r9 = r8.default;
              r8 = r9.removeItem;
              r11 = r10[7];
              r10 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r11, r7, [r10]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 225:
              handler = 403;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 244:
              handler = 403;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 253:
              handler = 403;
              r5 = 1;
              if (r3 === r5) { block = 394; continue; }
              if (r3 === r4) { block = 375; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r10 = r7[5];
              r8 = r10.delete;
              r8 = Reflect.apply(r8, r10, [r9]);
              r8 = r7[4];
              r7 = r8.get;
              r10 = Reflect.apply(r7, r8, [r9]);
              r7 = null;
              r9 = r10 == r7;
              r8 = void 0;
              r7 = void 0;
              if (r9) { block = 348; continue; }
              r9 = r10.catch;
              r8 = make37142(r8);
              r7 = Reflect.apply(r9, r10, [r8]);
            case 348:
              handler = 403;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 375:
              handler = 403;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 394:
              handler = 403;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 403:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 414:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 449; continue; }
              if (r3 === r4) { block = 437; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 437:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 449:
              handler = -1;
              throw r0;
            case 451:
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

  // F37139
  function make37139(env) {
    return H.capture(function fn37139() {
      return void 0;
    }, env);
  }

  // F37140
  function make37140(env) {
    return H.capture(function fn37140() {
      return void 0;
    }, env);
  }

  // F37141
  function make37141(env) {
    return H.capture(function fn37141() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make38487(scope));
    }, env);
  }

  // F37142
  function make37142(env) {
    return H.capture(function fn37142() {
      return void 0;
    }, env);
  }

  // F38487 · ?anon_0_
  function make38487(env) {
    return H.capture(function fn38487() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 421; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 384; continue; }
              handler = 373;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 154; continue; }
              r5 = 1;
              if (r5 === r7) { block = 99; continue; }
              if (r3 === r5) { block = 90; continue; }
              if (!(r3 === r4)) { block = 107; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 90:
              handler = 373;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 99:
              handler = 373;
              if (r3 === r5) { block = 145; continue; }
              if (r3 === r4) { block = 126; continue; }
            case 107:
              handler = 373;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 126:
              handler = 373;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 145:
              handler = 373;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 154:
              handler = 373;
              r5 = 1;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 345; continue; }
              r8 = env.p;
              r7 = r8.p;
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[3];
              r12 = void 0;
              r9 = Reflect.apply(r10, r12, [r9]);
              r9 = r9.isLocalChatDeleted;
              r11 = r8[0];
              r9 = Reflect.apply(r9, r12, [r11]);
              if (r9) { block = 326; continue; }
              r10 = r8[1];
              r8 = r7[3];
              r9 = r8.default;
              if (r10) { block = 278; continue; }
              r13 = r9.removeItem;
              r8 = r7[7];
              r8 = Reflect.apply(r8, r12, [r11]);
              r13 = Reflect.apply(r13, r9, [r8]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r13;
              return r8;
            case 278:
              handler = 373;
              r8 = r9.setItem;
              r7 = r7[7];
              r7 = Reflect.apply(r7, r12, [r11]);
              r7 = Reflect.apply(r8, r9, [r7, r10]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 326:
              handler = 373;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 345:
              handler = 373;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 364:
              handler = 373;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 373:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 384:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 419; continue; }
              if (r3 === r4) { block = 407; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 407:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 419:
              handler = -1;
              throw r0;
            case 421:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  return make2116(void 0);
};
