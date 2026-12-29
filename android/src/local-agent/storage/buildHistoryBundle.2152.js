// Metro 2152 · buildHistoryBundle
module.exports = function(H) {
  // F2153
  function make2153(env) {
    return H.capture(function module2152(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_buildHistoryBundle = make15142(scope);
      scope[4] = fn_buildHistoryBundle;
      scope[5] = make15143(scope);
      scope[6] = make15145(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.buildHistoryBundle = fn_buildHistoryBundle;
      exports.exportHistory = make15144(scope);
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
      return void 0;
    }, env);
  }

  // F15142 · buildHistoryBundle
  function make15142(env) {
    return H.capture(function buildHistoryBundle(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F15143 · _buildHistoryBundle
  function make15143(env) {
    return H.capture(function _buildHistoryBundle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25705(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F15144 · exportHistory
  function make15144(env) {
    return H.capture(function exportHistory(arg1, arg2) {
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

  // F15145 · _exportHistory
  function make15145(env) {
    return H.capture(function _exportHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25706(r4);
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

  // F25705
  function make25705(env) {
    return H.capture(function fn25705(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[14] = 0;
      scope[15] = 0;
      scope[12] = 0;
      return H.generator(make33356(scope));
    }, env);
  }

  // F25706
  function make25706(env) {
    return H.capture(function fn25706(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make33357(scope));
    }, env);
  }

  // F33356 · ?anon_0_
  function make33356(env) {
    return H.capture(function fn33356(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[15];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1763; continue; }
              r0 = arg2;
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r22 = 5;
              r5 = 1;
              r21 = 0;
              r20 = env.p;
              r19 = void 0;
              r18 = globalThis;
              r17 = "no-identity";
              r16 = "no-chat";
              r15 = 4;
              r14 = "iterator.next() did not return an object";
              r13 = Symbol;
              r12 = "iterator is not an object";
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r23 === r7) { block = 1729; continue; }
            case 104:
              handler = 1668;
              r2 = r4;
              r1[15] = r4;
              r23 = r1[14];
              if (r21 === r23) { block = 1449; continue; }
              if (r5 === r23) { block = 496; continue; }
              if (r4 === r23) { block = 476; continue; }
              if (r7 === r23) { block = 456; continue; }
              if (r15 === r23) { block = 262; continue; }
              r31 = r1[9];
              r25 = r1[13];
              r6 = r25;
              r1[12] = r4;
              r30 = r8;
              r24 = H.method(r31, r30);
              if (r24 === r19) { block = 222; continue; }
              r23 = r1[9];
              r23 = Reflect.apply(r24, r23, [r25]);
              r31 = r23;
              r30 = r9;
              r24 = H.verify(r31, r30);
              r24 = r23.done;
              if (r24) { block = 213; continue; }
              r1[14] = r15;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r23;
            case 213:
              handler = 1668;
              r1[7] = r23;
              block = 980; continue;
            case 222:
              handler = 1668;
              r31 = r1[9];
              r30 = r10;
              r24 = H.method(r31, r30);
              if (r24 === r19) { block = 252; continue; }
              r23 = r1[9];
              r31 = Reflect.apply(r24, r23, []);
              r30 = r11;
              r23 = H.verify(r31, r30);
            case 252:
              handler = 1668;
              r31 = "yield* delegate must have a .throw() method";
              r23 = H.invalid(r31);
            case 262:
              handler = 1668;
              r1[12] = r7;
              if (r3 === r5) { block = 447; continue; }
              r1[6] = r0;
              if (r3 === r4) { block = 293; continue; }
              r1[12] = r4;
              r25 = r0;
              block = 932; continue;
            case 293:
              handler = 1668;
              r1[6] = r0;
              r1[12] = r4;
              r31 = r1[9];
              r30 = r10;
              r26 = H.method(r31, r30);
              if (r26 === r19) { block = 406; continue; }
              r24 = r1[9];
              r23 = r1[6];
              r23 = Reflect.apply(r26, r24, [r23]);
              r31 = r23;
              r30 = r11;
              r24 = H.verify(r31, r30);
              r24 = r23.done;
              if (r24) { block = 360; continue; }
              r1[14] = r15;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r23;
            case 360:
              handler = 1668;
              r24 = r23.value;
              r1[12] = r5;
              r23 = r1[4];
              H.close(r23, false);
              r1[12] = r21;
              r23 = r1[2];
              H.close(r23, false);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 406:
              handler = 1668;
              r1[12] = r5;
              r23 = r1[4];
              H.close(r23, false);
              r1[12] = r21;
              r23 = r1[2];
              H.close(r23, false);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 447:
              handler = 1668;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 456:
              handler = 1668;
              r23 = r1[13];
              r6 = r23;
              r1[12] = r5;
              r24 = r1[4];
              H.close(r24, true);
              throw r23;
            case 476:
              handler = 1668;
              r23 = r1[13];
              r6 = r23;
              r1[12] = r21;
              r24 = r1[2];
              H.close(r24, true);
              throw r23;
            case 496:
              handler = 1668;
              if (r3 === r5) { block = 1440; continue; }
              if (r3 === r4) { block = 1421; continue; }
              r23 = r1[10];
              r24 = r1[11];
              r28 = H.globalValue("Set");
              r27 = r24[0];
              r26 = r24[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r19, [r26]);
              r26 = r26.getLibraryArchives;
              r31 = Reflect.apply(r26, r19, []);
              r27 = void 0;
              r32 = r27;
              r26 = Reflect.construct(r28, [r31]);
              r26 = H.isObject(r26) ? r26 : r27;
              r23[2] = r26;
              r26 = r24[0];
              r24 = r24[1];
              r24 = r24[3];
              r24 = Reflect.apply(r26, r19, [r24]);
              r24 = r24.localAgentConfig;
              r24 = Reflect.apply(r24, r19, []);
              r23[3] = r24;
              r24 = r23[0];
              r23 = r1[10];
              r26 = r23[3];
              r27 = r26.identities;
              if (r24) { block = 627; continue; }
              r24 = r27;
              block = 642; continue;
            case 627:
              handler = 1668;
              r26 = r27.filter;
              r23 = make37212(r23);
              r24 = Reflect.apply(r26, r27, [r23]);
            case 642:
              handler = 1668;
              r23 = r1[10];
              r23[4] = r24;
              r23 = r23[4];
              r23 = r23.length;
              if (r23 === r21) { block = 1395; continue; }
              r23 = r1[10];
              r24 = [];
              r23[5] = r24;
              r23 = r23[4];
              r1[3] = r23;
              r24 = r23;
              r23 = H.begin(r24);
              r1[3] = r24;
              r1[2] = r23;
            case 700:
              handler = 1668;
              r24 = r1[3];
              r23 = r1[2];
              step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
              r1[2] = r23;
              if (r23 === r19) { block = 1277; continue; }
              r23 = r1[10];
              r1[12] = r5;
              r23[6] = r24;
              r24 = [];
              r23[7] = r24;
              r24 = r23[1];
              r26 = r23[6];
              r27 = r26.chats;
              if (r24) { block = 765; continue; }
              r24 = r27;
              block = 780; continue;
            case 765:
              handler = 1668;
              r26 = r27.filter;
              r23 = make37213(r23);
              r24 = Reflect.apply(r26, r27, [r23]);
            case 780:
              handler = 1668;
              r23 = r1[10];
              r23[8] = r24;
              r24 = r23[1];
              if (!r24) { block = 811; continue; }
              r23 = r23[8];
              r23 = r23.length;
              if (r23 === r21) { block = 1251; continue; }
            case 811:
              handler = 1668;
              r23 = r1[10];
              r24 = make37214(r23);
              r23[9] = r24;
              r23 = r23[8];
              r1[5] = r23;
              r24 = r23;
              r23 = H.begin(r24);
              r1[5] = r24;
              r1[4] = r23;
            case 846:
              handler = 1668;
              r24 = r1[5];
              r23 = r1[4];
              step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
              r1[4] = r23;
              if (r23 === r19) { block = 998; continue; }
              r23 = r1[10];
              r1[12] = r4;
              r23[10] = r24;
              r23 = r23[9];
              r24 = Reflect.apply(r23, r19, []);
              r23 = r13.iterator;
              r23 = r24[r23];
              r23 = Reflect.apply(r23, r24, []);
              r1[9] = r23;
              r31 = r23;
              r30 = r12;
              r24 = H.verify(r31, r30);
              r23 = r23.next;
              r1[8] = r23;
              r1[6] = r19;
              r25 = void 0;
            case 932:
              handler = 1668;
              r24 = r1[8];
              r23 = r1[9];
              r23 = Reflect.apply(r24, r23, [r25]);
              r31 = r23;
              r30 = r14;
              r24 = H.verify(r31, r30);
              r1[7] = r23;
              r24 = r23.done;
              if (r24) { block = 980; continue; }
              r1[14] = r15;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              return r23;
            case 980:
              handler = 1668;
              r23 = r1[7];
              r23 = r23.value;
              r1[12] = r5;
              block = 846; continue;
            case 998:
              handler = 1668;
              r26 = r1[10];
              r25 = r26[5];
              r24 = r25.push;
              r23 = {id: null, defaultModels: null, chats: null};
              r27 = r26[6];
              r27 = r27.id;
              r23.id = r27;
              r27 = {text: null, image: null, video: null};
              r28 = {channelId: null, model: null};
              r29 = r26[6];
              r29 = r29.defaultModels;
              r29 = r29.text;
              r29 = r29.channelId;
              r28.channelId = r29;
              r29 = r26[6];
              r29 = r29.defaultModels;
              r29 = r29.text;
              r29 = r29.model;
              r28.model = r29;
              r27.text = r28;
              r28 = {channelId: null, model: null};
              r29 = r26[6];
              r29 = r29.defaultModels;
              r29 = r29.image;
              r29 = r29.channelId;
              r28.channelId = r29;
              r29 = r26[6];
              r29 = r29.defaultModels;
              r29 = r29.image;
              r29 = r29.model;
              r28.model = r29;
              r27.image = r28;
              r28 = {channelId: null, model: null};
              r29 = r26[6];
              r29 = r29.defaultModels;
              r29 = r29.video;
              r29 = r29.channelId;
              r28.channelId = r29;
              r29 = r26[6];
              r29 = r29.defaultModels;
              r29 = r29.video;
              r29 = r29.model;
              r28.model = r29;
              r27.video = r28;
              r23.defaultModels = r27;
              r26 = r26[7];
              r23.chats = r26;
              r23 = Reflect.apply(r24, r25, [r23]);
              r1[12] = r21;
              block = 700; continue;
            case 1251:
              handler = 1668;
              r23 = H.globalValue("Error");
              r24 = void 0;
              r32 = r24;
              r31 = r16;
              r23 = Reflect.construct(r23, [r31]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 1277:
              handler = 1668;
              r23 = r1[10];
              r25 = r1[11];
              r24 = {format: null, version: null, exportedAt: null, identities: null};
              r27 = r25[0];
              r26 = r25[1];
              r26 = r26[7];
              r26 = Reflect.apply(r27, r19, [r26]);
              r26 = r26.HISTORY_FORMAT;
              r24.format = r26;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[7];
              r25 = Reflect.apply(r26, r19, [r25]);
              r25 = r25.HISTORY_VERSION;
              r24.version = r25;
              r26 = H.globalValue("Date");
              r25 = r26.now;
              r25 = Reflect.apply(r25, r26, []);
              r24.exportedAt = r25;
              r23 = r23[5];
              r24.identities = r23;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 1395:
              handler = 1668;
              r23 = H.globalValue("Error");
              r24 = void 0;
              r32 = r24;
              r31 = r17;
              r23 = Reflect.construct(r23, [r31]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 1421:
              handler = 1668;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1440:
              handler = 1668;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1449:
              handler = 1668;
              if (r3 === r5) { block = 1659; continue; }
              if (r3 === r4) { block = 1640; continue; }
              r1[11] = r20;
              r23 = H.scope(r20);
              r1[10] = r23;
              r24 = r1[0];
              r23[0] = r24;
              r24 = r1[1];
              r23[1] = r24;
              r23[2] = r19;
              r23[3] = r19;
              r23[4] = r19;
              r23[5] = r19;
              r23[6] = r19;
              r23[7] = r19;
              r23[8] = r19;
              r23[9] = r19;
              r23[10] = r19;
              r25 = H.globalValue("Promise");
              r24 = r25.all;
              r26 = r20[0];
              r23 = r20[1];
              r23 = r23[3];
              r23 = Reflect.apply(r26, r19, [r23]);
              r23 = r23.ensureLocalAgentConfigLoaded;
              r26 = Reflect.apply(r23, r19, []);
              r23 = [];
              r23[0] = r26;
              r27 = r20[0];
              r26 = r20[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r19, [r26]);
              r26 = r26.ensureLibraryLoaded;
              r26 = Reflect.apply(r26, r19, []);
              r23[1] = r26;
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[14] = r5;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1640:
              handler = 1668;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1659:
              handler = 1668;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1668:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[13] = r23;
              r23 = r1[12];
              if (r21 === r23) { block = 1720; continue; }
              if (r5 === r23) { block = 1711; continue; }
              if (r4 === r23) { block = 1702; continue; }
              r1[14] = r22;
              block = 104; continue;
            case 1702:
              handler = -1;
              r1[14] = r7;
              block = 104; continue;
            case 1711:
              handler = -1;
              r1[14] = r4;
              block = 104; continue;
            case 1720:
              handler = -1;
              r2 = r7;
              r1[15] = r7;
              throw r6;
            case 1729:
              handler = -1;
              if (r3 === r5) { block = 1761; continue; }
              if (r3 === r4) { block = 1749; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1749:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1761:
              handler = -1;
              throw r0;
            case 1763:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[15] = r0;
              r31 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r31);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33357 · ?anon_0_
  function make33357(env) {
    return H.capture(function fn33357(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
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
              if (r0 === r4) { block = 1633; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r24 = 0;
              r23 = env.p;
              r22 = void 0;
              r5 = 1;
              r21 = "base64";
              r20 = 4;
              r19 = globalThis;
              r18 = 36;
              r17 = 8;
              r16 = ".zip";
              r15 = "-";
              r14 = "dsh-local-agent-history-";
              r13 = "/exports";
              r12 = "";
              r11 = "/";
              r10 = 5;
              r9 = true;
              r8 = "attachments/";
              if (r6 === r7) { block = 1599; continue; }
            case 105:
              handler = 1571;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r24 === r6) { block = 1417; continue; }
              if (r5 === r6) { block = 655; continue; }
              if (r4 === r6) { block = 457; continue; }
              if (r7 === r6) { block = 434; continue; }
              if (r20 === r6) { block = 276; continue; }
              if (r3 === r5) { block = 267; continue; }
              if (r3 === r4) { block = 248; continue; }
              r6 = r1[3];
              r26 = r1[4];
              r25 = {status: "ok", path: null, fileName: null, summary: null};
              r27 = r6[13];
              r25.path = r27;
              r27 = r6[11];
              r25.fileName = r27;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[7];
              r26 = Reflect.apply(r27, r22, [r26]);
              r26 = r26.summarize;
              r6 = r6[0];
              r6 = Reflect.apply(r26, r22, [r6]);
              r25.summary = r6;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r25;
              return r6;
            case 248:
              handler = 1571;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 267:
              handler = 1571;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 276:
              handler = 1571;
              if (r3 === r5) { block = 425; continue; }
              if (r3 === r4) { block = 402; continue; }
              r25 = r1[2];
              r6 = r1[3];
              r25 = Reflect.apply(r25, r22, [r0]);
              r6[9] = r25;
              r35 = r6[2];
              r33 = r6[4];
              r31 = r6[6];
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r36 = r8;
              r34 = r11;
              r32 = r11;
              r25 = Reflect.apply(r25, r36, [r35, r34, r33, r32, r31]);
              r6[10] = r25;
              r27 = r6[1];
              r26 = r6[10];
              r25 = r6[9];
              r27[r26] = r25;
              r26 = r6[7];
              r25 = r6[10];
              r26.archivePath = r25;
              r25 = r6[7];
              r6 = r6[9];
              r6 = r6.length;
              r25.size = r6;
              r1[5] = r24;
              block = 881; continue;
            case 402:
              handler = 1571;
              r1[5] = r24;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 425:
              handler = 1571;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 434:
              handler = 1571;
              r6 = r1[3];
              r1[5] = r24;
              r6 = r6[7];
              r6.missingFile = r9;
              block = 881; continue;
            case 457:
              handler = 1571;
              if (r3 === r5) { block = 646; continue; }
              if (r3 === r4) { block = 627; continue; }
              r6 = r1[3];
              r29 = r1[4];
              r27 = r6[12];
              r26 = r6[11];
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r25 = Reflect.apply(r25, r12, [r27, r11, r26]);
              r6[13] = r25;
              r25 = r29[3];
              r25 = r25.default;
              r27 = r25.fs;
              r26 = r27.writeFile;
              r25 = r6[13];
              r30 = r29[0];
              r28 = r29[1];
              r28 = r28[11];
              r28 = Reflect.apply(r30, r22, [r28]);
              r28 = r28.bytesToBase64;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[9];
              r29 = Reflect.apply(r30, r22, [r29]);
              r29 = r29.zipSync;
              r6 = r6[1];
              r6 = Reflect.apply(r29, r22, [r6]);
              r6 = Reflect.apply(r28, r22, [r6]);
              r25 = Reflect.apply(r26, r27, [r25, r6, r21]);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r25;
              return r6;
            case 627:
              handler = 1571;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 646:
              handler = 1571;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 655:
              handler = 1571;
              if (r3 === r5) { block = 1408; continue; }
              if (r3 === r4) { block = 1389; continue; }
              r6 = r1[3];
              r6[0] = r0;
              r25 = {};
              r6[1] = r25;
              r6[2] = r24;
              r25 = r6[2];
              r6 = r6[0];
              r6 = r6.identities;
              r6 = r6.length;
              if (!(r25 < r6)) { block = 1004; continue; }
            case 713:
              handler = 1571;
              r6 = r1[3];
              r25 = r6[0];
              r26 = r25.identities;
              r25 = r6[2];
              r25 = r26[r25];
              r6[3] = r25;
              r6[4] = r24;
              r25 = r6[4];
              r6 = r6[3];
              r6 = r6.chats;
              r6 = r6.length;
              if (!(r25 < r6)) { block = 962; continue; }
            case 769:
              handler = 1571;
              r6 = r1[3];
              r25 = r6[3];
              r26 = r25.chats;
              r25 = r6[4];
              r25 = r26[r25];
              r6[5] = r25;
              r6[6] = r24;
              r25 = r6[6];
              r6 = r6[5];
              r6 = r6.attachments;
              r6 = r6.length;
              if (!(r25 < r6)) { block = 920; continue; }
            case 822:
              handler = 1571;
              r6 = r1[3];
              r25 = r6[5];
              r26 = r25.attachments;
              r25 = r6[6];
              r25 = r26[r25];
              r6[7] = r25;
              r25 = r6[7];
              r25 = r25.path;
              r6[8] = r25;
              r25 = r6[7];
              r25.path = r12;
              r6 = r6[8];
              if (r6) { block = 1293; continue; }
            case 881:
              handler = 1571;
              r6 = r1[3];
              r25 = r6[6];
              r25 = r25 + r5;
              r6[6] = r25;
              r25 = r6[6];
              r6 = r6[5];
              r6 = r6.attachments;
              r6 = r6.length;
              if (r25 < r6) { block = 822; continue; }
            case 920:
              handler = 1571;
              r6 = r1[3];
              r25 = r6[4];
              r25 = r25 + r5;
              r6[4] = r25;
              r25 = r6[4];
              r6 = r6[3];
              r6 = r6.chats;
              r6 = r6.length;
              if (r25 < r6) { block = 769; continue; }
            case 962:
              handler = 1571;
              r6 = r1[3];
              r25 = r6[2];
              r25 = r25 + r5;
              r6[2] = r25;
              r25 = r6[2];
              r6 = r6[0];
              r6 = r6.identities;
              r6 = r6.length;
              if (r25 < r6) { block = 713; continue; }
            case 1004:
              handler = 1571;
              r6 = r1[3];
              r25 = r1[4];
              r28 = r6[1];
              r27 = r25[0];
              r26 = r25[1];
              r26 = r26[7];
              r26 = Reflect.apply(r27, r22, [r26]);
              r27 = r26.HISTORY_ENTRY;
              r29 = r25[0];
              r26 = r25[1];
              r26 = r26[9];
              r26 = Reflect.apply(r29, r22, [r26]);
              r29 = r26.strToU8;
              r30 = r25[0];
              r26 = r25[1];
              r26 = r26[7];
              r26 = Reflect.apply(r30, r22, [r26]);
              r30 = r26.serializeHistory;
              r26 = r6[0];
              r26 = Reflect.apply(r30, r22, [r26]);
              r26 = Reflect.apply(r29, r22, [r26]);
              r28[r27] = r26;
              r27 = H.globalValue("Date");
              r26 = r27.now;
              r28 = Reflect.apply(r26, r27, []);
              r27 = H.globalValue("Math");
              r26 = r27.random;
              r27 = Reflect.apply(r26, r27, []);
              r26 = r27.toString;
              r27 = Reflect.apply(r26, r27, [r18]);
              r26 = r27.slice;
              r33 = Reflect.apply(r26, r27, [r4, r17]);
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r36 = r14;
              r35 = r28;
              r34 = r15;
              r32 = r16;
              r26 = Reflect.apply(r26, r36, [r35, r34, r33, r32]);
              r6[11] = r26;
              r27 = r25[0];
              r26 = r25[1];
              r26 = r26[10];
              r26 = Reflect.apply(r27, r22, [r26]);
              r26 = r26.localAgentDirectory;
              r27 = Reflect.apply(r26, r22, []);
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r26 = Reflect.apply(r26, r12, [r27, r13]);
              r6[12] = r26;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[10];
              r25 = Reflect.apply(r26, r22, [r25]);
              r25 = r25.ensureLocalAgentDirectory;
              r6 = r6[12];
              r25 = Reflect.apply(r25, r22, [r6]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r25;
              return r6;
            case 1293:
              handler = 1571;
              r6 = r1[3];
              r25 = r1[4];
              r1[5] = r5;
              r27 = r25[0];
              r26 = r25[1];
              r26 = r26[8];
              r26 = Reflect.apply(r27, r22, [r26]);
              r26 = r26.base64ToBytes;
              r1[2] = r26;
              r25 = r25[3];
              r25 = r25.default;
              r26 = r25.fs;
              r25 = r26.readFile;
              r6 = r6[8];
              r25 = Reflect.apply(r25, r26, [r6, r21]);
              r1[6] = r20;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r25;
              return r6;
            case 1389:
              handler = 1571;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1408:
              handler = 1571;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1417:
              handler = 1571;
              if (r3 === r5) { block = 1562; continue; }
              if (r3 === r4) { block = 1543; continue; }
              r1[4] = r23;
              r6 = H.scope(null);
              r1[3] = r6;
              r26 = r1[0];
              r25 = r1[1];
              r6[0] = r22;
              r6[1] = r22;
              r6[2] = r22;
              r6[3] = r22;
              r6[4] = r22;
              r6[5] = r22;
              r6[6] = r22;
              r6[7] = r22;
              r6[8] = r22;
              r6[9] = r22;
              r6[10] = r22;
              r6[11] = r22;
              r6[12] = r22;
              r6[13] = r22;
              r6 = r23[4];
              r25 = Reflect.apply(r6, r22, [r26, r25]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r25;
              return r6;
            case 1543:
              handler = 1571;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1562:
              handler = 1571;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1571:
              handler = -1;
              r6 = caught;
              r25 = r1[5];
              if (r24 === r25) { block = 1590; continue; }
              r1[6] = r7;
              block = 105; continue;
            case 1590:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1599:
              handler = -1;
              if (r3 === r5) { block = 1631; continue; }
              if (r3 === r4) { block = 1619; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1619:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1631:
              handler = -1;
              throw r0;
            case 1633:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r35 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r35);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37212
  function make37212(env) {
    return H.capture(function fn37212(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F37213
  function make37213(env) {
    return H.capture(function fn37213(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F37214 · _loop
  function make37214(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make38506(scope));
    }, env);
  }

  // F38506 · _loop
  function make38506(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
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
              if (r0 === r4) { block = 1159; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r14 = 5;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = r12.p;
              r9 = 4;
              if (r15 === r7) { block = 1125; continue; }
            case 59:
              handler = 1077;
              r2 = r4;
              r1[9] = r4;
              r15 = r1[8];
              if (r13 === r15) { block = 936; continue; }
              if (r5 === r15) { block = 680; continue; }
              if (r4 === r15) { block = 660; continue; }
              if (r7 === r15) { block = 399; continue; }
              if (r9 === r15) { block = 122; continue; }
              r15 = r1[6];
              r6 = r15;
              r1[7] = r5;
              r16 = r1[2];
              H.close(r16, true);
              throw r15;
            case 122:
              handler = 1077;
              if (r3 === r5) { block = 390; continue; }
              if (r3 === r4) { block = 360; continue; }
              r1[3] = r0;
              r16 = r0;
              r15 = H.begin(r16);
              r1[3] = r16;
              r1[2] = r15;
            case 154:
              handler = 1077;
              r15 = r1[3];
              r16 = r1[2];
              step = H.next(r16); if (step) { r15 = step.value; } else { r16 = r15 = void 0; };
              r1[2] = r16;
              if (r16 === r11) { block = 351; continue; }
              r18 = r1[4];
              r1[7] = r4;
              r18[3] = r15;
              r17 = r18[1];
              r16 = r17.push;
              r15 = {id: null, messageId: null, kind: null, name: null, size: null, path: null, remoteUrl: null, archivePath: "", missingFile: null};
              r19 = r18[3];
              r19 = r19.id;
              r15.id = r19;
              r19 = r18[3];
              r19 = r19.messageId;
              r15.messageId = r19;
              r19 = r18[3];
              r19 = r19.kind;
              r15.kind = r19;
              r19 = r18[3];
              r19 = r19.name;
              r15.name = r19;
              r19 = r18[3];
              r19 = r19.size;
              r15.size = r19;
              r19 = r18[3];
              r19 = r19.path;
              r15.path = r19;
              r19 = r18[3];
              r19 = r19.remoteUrl;
              r15.remoteUrl = r19;
              r18 = r18[3];
              r19 = r18.path;
              r18 = !r19;
              if (r19) { block = 333; continue; }
              r19 = r1[4];
              r19 = r19[3];
              r19 = r19.remoteUrl;
              r18 = !r19;
            case 333:
              handler = 1077;
              r15.missingFile = r18;
              r15 = Reflect.apply(r16, r17, [r15]);
              r1[7] = r5;
              block = 154; continue;
            case 351:
              handler = 1077;
              r1[7] = r13;
              block = 732; continue;
            case 360:
              handler = 1077;
              r1[7] = r13;
              r15 = r1[0];
              H.close(r15, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 390:
              handler = 1077;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 399:
              handler = 1077;
              if (r3 === r5) { block = 651; continue; }
              if (r3 === r4) { block = 632; continue; }
              r16 = r1[4];
              r16[4] = r0;
              r17 = r16[4];
              r15 = null;
              if (!r17) { block = 462; continue; }
              r18 = r16[0];
              r17 = r18.some;
              r16 = make39011(r16);
              r16 = Reflect.apply(r17, r18, [r16]);
              r15 = null;
              if (!r16) { block = 462; continue; }
              r16 = r1[4];
              r15 = r16[4];
            case 462:
              handler = 1077;
              r18 = r1[4];
              r19 = r1[5];
              r18[5] = r15;
              r17 = r19[7];
              r16 = r17.push;
              r15 = {id: null, title: null, at: null, pinned: null, archived: null, activeLeafId: null, messages: null, attachments: null};
              r20 = r19[10];
              r20 = r20.id;
              r15.id = r20;
              r20 = r19[10];
              r20 = r20.title;
              r15.title = r20;
              r20 = r19[10];
              r20 = r20.at;
              r15.at = r20;
              r20 = r19[10];
              r20 = r20.pinned;
              r15.pinned = r20;
              r21 = r19[2];
              r20 = r21.has;
              r19 = r19[10];
              r19 = r19.id;
              r19 = Reflect.apply(r20, r21, [r19]);
              r15.archived = r19;
              r19 = r18[5];
              r15.activeLeafId = r19;
              r21 = r18[0];
              r20 = r21.map;
              r19 = make39012(r11);
              r19 = Reflect.apply(r20, r21, [r19]);
              r15.messages = r19;
              r18 = r18[1];
              r15.attachments = r18;
              r15 = Reflect.apply(r16, r17, [r15]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 632:
              handler = 1077;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 651:
              handler = 1077;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 660:
              handler = 1077;
              r15 = r1[6];
              r6 = r15;
              r1[7] = r13;
              r16 = r1[0];
              H.close(r16, true);
              throw r15;
            case 680:
              handler = 1077;
              if (r3 === r5) { block = 927; continue; }
              if (r3 === r4) { block = 908; continue; }
              r15 = r1[4];
              r15[0] = r0;
              r16 = [];
              r15[1] = r16;
              r15 = r15[0];
              r1[1] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[1] = r16;
              r1[0] = r15;
            case 732:
              handler = 1077;
              r16 = r1[1];
              r15 = r1[0];
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r1[0] = r15;
              if (r15 === r11) { block = 836; continue; }
              r15 = r1[4];
              r16 = r1[5];
              r1[7] = r5;
              r15[2] = r17;
              r16 = r16.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[6];
              r16 = Reflect.apply(r17, r11, [r16]);
              r16 = r16.listAttachments;
              r15 = r15[2];
              r15 = r15.id;
              r16 = Reflect.apply(r16, r11, [r15]);
              r1[8] = r9;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 836:
              handler = 1077;
              r15 = r1[5];
              r16 = r15.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[5];
              r16 = Reflect.apply(r17, r11, [r16]);
              r16 = r16.getActiveLeaf;
              r15 = r15[10];
              r15 = r15.id;
              r16 = Reflect.apply(r16, r11, [r15]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 908:
              handler = 1077;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 927:
              handler = 1077;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 936:
              handler = 1077;
              if (r3 === r5) { block = 1068; continue; }
              if (r3 === r4) { block = 1049; continue; }
              r1[5] = r12;
              r15 = H.scope(null);
              r1[4] = r15;
              r15[0] = r11;
              r15[1] = r11;
              r15[2] = r11;
              r15[3] = r11;
              r15[4] = r11;
              r15[5] = r11;
              r16 = r10[0];
              r15 = r10[1];
              r15 = r15[5];
              r15 = Reflect.apply(r16, r11, [r15]);
              r16 = r15.listMessages;
              r15 = r12[10];
              r15 = r15.id;
              r16 = Reflect.apply(r16, r11, [r15]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 1049:
              handler = 1077;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1068:
              handler = 1077;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1077:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[6] = r15;
              r15 = r1[7];
              if (r13 === r15) { block = 1116; continue; }
              if (r5 === r15) { block = 1107; continue; }
              r1[8] = r14;
              block = 59; continue;
            case 1107:
              handler = -1;
              r1[8] = r4;
              block = 59; continue;
            case 1116:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1125:
              handler = -1;
              if (r3 === r5) { block = 1157; continue; }
              if (r3 === r4) { block = 1145; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1145:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1157:
              handler = -1;
              throw r0;
            case 1159:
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

  // F39011
  function make39011(env) {
    return H.capture(function fn39011(arg1) {
      const get_id = arg1.id;
      const value = env[4];
      return get_id === value;
    }, env);
  }

  // F39012
  function make39012(env) {
    return H.capture(function fn39012(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = {id: null, role: null, text: null, thinking: null, status: null, errorCode: null, at: null, sort: null, parentId: null};
      r1 = r3.id;
      r0.id = r1;
      r1 = r3.role;
      r0.role = r1;
      r1 = r3.text;
      r0.text = r1;
      r1 = r3.thinking;
      r0.thinking = r1;
      r1 = r3.status;
      r0.status = r1;
      r1 = r3.errorCode;
      r0.errorCode = r1;
      r1 = r3.at;
      r0.at = r1;
      r1 = r3.sort;
      r0.sort = r1;
      r1 = r3.parentId;
      r0.parentId = r1;
      r1 = r3.steps;
      if (!(r1)) {
        r1 = {};
      } else {
        r2 = {steps: null};
        r3 = r3.steps;
        r2.steps = r3;
        r1 = r2;
      }
      r5 = r0;
      r4 = r1;
      r1 = H.spread(r5, r4);
      return r0;
    }, env);
  }

  return make2153(void 0);
};
