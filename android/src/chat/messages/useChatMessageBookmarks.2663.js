// Metro 2663 · useChatMessageBookmarks
module.exports = function(H) {
  // F2664
  function make2664(env) {
    return H.capture(function module2663(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make17852(void 0);
      scope[5] = make17854(void 0);
      scope[6] = make17855(void 0);
      scope[7] = make17856(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatMessageBookmarks = make17853(scope);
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
      return void 0;
    }, env);
  }

  // F17852 · fileNameOf
  function make17852(env) {
    return H.capture(function fileNameOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r3 = r2.split;
      r1 = new RegExp("[?#]", "u");
      r1 = Reflect.apply(r3, r2, [r1]);
      r4 = r1[0];
      r3 = r4.slice;
      r5 = r4.lastIndexOf;
      r1 = "/";
      r1 = Reflect.apply(r5, r4, [r1]);
      r0 = 1;
      r1 = r1 + r0;
      r1 = Reflect.apply(r3, r4, [r1]);
      if (!(r1)) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F17853 · useChatMessageBookmarks
  function make17853(env) {
    return H.capture(function useChatMessageBookmarks(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r3 = H.scope(env);
            r8 = arg1;
            r7 = r10[0];
            r6 = r10[1];
            r4 = r6[3];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.c;
            r0 = 25;
            r5 = Reflect.apply(r4, r1, [r0]);
            r4 = r8.api;
            r3[0] = r4;
            r12 = r8.sessionId;
            r3[1] = r12;
            r9 = r8.sessionTitle;
            r3[2] = r9;
            r13 = r8.deviceName;
            r3[3] = r13;
            r8 = r6[4];
            r8 = Reflect.apply(r7, r1, [r8]);
            r8 = r8.useBookmarks;
            r11 = Reflect.apply(r8, r1, []);
            r3[4] = r11;
            r14 = r5[0];
            r8 = r4.session;
            if (!(r14 === r8)) { block = 121; continue; }
            r14 = r5[1];
            block = 167; continue;
          case 121:
            r6 = r6[5];
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r6.sessionDeviceId;
            r6 = r4.session;
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r4.session;
            r0 = 0;
            r5[r0] = r7;
            r0 = 1;
            r5[r0] = r6;
            r14 = r6;
          case 167:
            r3[5] = r14;
            r6 = r5[2];
            if (!(r6 === r11)) { block = 204; continue; }
            r6 = r5[3];
            if (!(r6 === r14)) { block = 204; continue; }
            r6 = r5[4];
            if (!(r6 === r12)) { block = 204; continue; }
            r7 = r5[5];
            block = 333; continue;
          case 204:
            r6 = r5[6];
            if (!(r6 === r14)) { block = 226; continue; }
            r6 = r5[7];
            if (!(r6 === r12)) { block = 226; continue; }
            r8 = r5[8];
            block = 255; continue;
          case 226:
            r6 = make28285(r3);
            r0 = 6;
            r5[r0] = r14;
            r0 = 7;
            r5[r0] = r12;
            r0 = 8;
            r5[r0] = r6;
            r8 = r6;
          case 255:
            r6 = globalThis;
            r15 = H.globalValue("Set");
            r6 = r11.filter;
            r16 = Reflect.apply(r6, r11, [r8]);
            r8 = r16.map;
            r6 = r10[7];
            r17 = Reflect.apply(r8, r16, [r6]);
            r8 = void 0;
            r18 = r8;
            r6 = Reflect.construct(r15, [r17]);
            r6 = H.isObject(r6) ? r6 : r8;
            r0 = 2;
            r5[r0] = r11;
            r0 = 3;
            r5[r0] = r14;
            r0 = 4;
            r5[r0] = r12;
            r0 = 5;
            r5[r0] = r6;
            r7 = r6;
          case 333:
            r6 = r5[9];
            if (!(r6 === r14)) { block = 371; continue; }
            r6 = r5[10];
            if (!(r6 === r13)) { block = 371; continue; }
            r6 = r5[11];
            if (!(r6 === r12)) { block = 371; continue; }
            r6 = r5[12];
            if (!(r6 === r9)) { block = 371; continue; }
            r8 = r5[13];
            block = 414; continue;
          case 371:
            r6 = make28286(r3);
            r0 = 9;
            r5[r0] = r14;
            r0 = 10;
            r5[r0] = r13;
            r0 = 11;
            r5[r0] = r12;
            r0 = 12;
            r5[r0] = r9;
            r0 = 13;
            r5[r0] = r6;
            r8 = r6;
          case 414:
            r3[6] = r8;
            r6 = r10[3];
            r6 = r6.useRef;
            r2 = null;
            r6 = Reflect.apply(r6, r1, [r2]);
            r3[7] = r6;
            r6 = r5[14];
            if (!(r6 === r11)) { block = 460; continue; }
            r6 = r5[15];
            if (!(r6 === r8)) { block = 460; continue; }
            r9 = r5[16];
            block = 489; continue;
          case 460:
            r6 = make28287(r3);
            r0 = 14;
            r5[r0] = r11;
            r0 = 15;
            r5[r0] = r8;
            r0 = 16;
            r5[r0] = r6;
            r9 = r6;
          case 489:
            r6 = r5[17];
            if (!(r6 === r4)) { block = 511; continue; }
            r6 = r5[18];
            if (!(r6 === r8)) { block = 511; continue; }
            r6 = r5[19];
            block = 570; continue;
          case 511:
            r3 = H.scope(r3);
            r10 = r10[2];
            r11 = r10.default;
            r10 = make34741(r3);
            r10 = Reflect.apply(r11, r1, [r10]);
            r3[0] = r10;
            r3 = make34742(r3);
            r0 = 17;
            r5[r0] = r4;
            r0 = 18;
            r5[r0] = r8;
            r0 = 19;
            r5[r0] = r3;
            r6 = r3;
          case 570:
            r3 = r5[20];
            if (!(r3 === r9)) { block = 608; continue; }
            r3 = r5[21];
            if (!(r3 === r8)) { block = 608; continue; }
            r3 = r5[22];
            if (!(r3 === r7)) { block = 608; continue; }
            r3 = r5[23];
            if (!(r3 === r6)) { block = 608; continue; }
            r3 = r5[24];
            block = 672; continue;
          case 608:
            r4 = {bookmarkedIds: null, bookmarkIdOfMessage: null, bookmarkSourceOf: null, saveBookmarkMessage: null};
            r4.bookmarkedIds = r7;
            r4.bookmarkIdOfMessage = r9;
            r4.bookmarkSourceOf = r8;
            r4.saveBookmarkMessage = r6;
            r0 = 20;
            r5[r0] = r9;
            r0 = 21;
            r5[r0] = r8;
            r0 = 22;
            r5[r0] = r7;
            r0 = 23;
            r5[r0] = r6;
            r0 = 24;
            r5[r0] = r4;
            r3 = r4;
          case 672:
            return r3;
        }
      }
    }, env);
  }

  // F17854 · _temp3
  function make17854(env) {
    return H.capture(function _temp3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = {attachmentId: null, mediaType: null};
      r2 = r4.attachmentId;
      r1.attachmentId = r2;
      r2 = r4.mediaType;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "image/png";
      }
      r1.mediaType = r2;
      r2 = r4.name;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {name: null};
        r4 = r4.name;
        r3.name = r4;
        r2 = r3;
      }
      r6 = r1;
      r5 = r2;
      r2 = H.spread(r6, r5);
      return r1;
    }, env);
  }

  // F17855 · _temp2
  function make17855(env) {
    return H.capture(function _temp2(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = r2.type;
      r1 = "tool-call";
      if (!(r3 === r1)) {
        r1 = [];
      } else {
        r2 = r2.images;
        r0 = null;
        if (!(!(r2 == r0))) {
          r2 = [];
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F17856 · _temp
  function make17856(env) {
    return H.capture(function _temp(arg1) {
      return arg1.id;
    }, env);
  }

  // F28285 · _t
  function make28285(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r2 = arg1;
      r5 = r2.deviceId;
      r4 = r3[5];
      r0 = r5 === r4;
      if (r0) {
        r4 = r2.sessionId;
        r3 = r3[1];
        r0 = r4 === r3;
      }
      if (r0) {
        r3 = r2.kind;
        r2 = "message";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F28286 · t3
  function make28286(env) {
    return H.capture(function t3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = arg1;
      r0 = {sourceKind: "remote", deviceId: null, sessionId: null, sessionTitle: null, messageId: null, seq: null, role: null};
      r3 = r1[5];
      r0.deviceId = r3;
      r3 = r1[1];
      r0.sessionId = r3;
      r3 = r1[2];
      r0.sessionTitle = r3;
      r3 = r2.id;
      r0.messageId = r3;
      r4 = r2.pending;
      r3 = void 0;
      if (!(r4)) {
        r3 = r2.seq;
      }
      r0.seq = r3;
      r4 = r2.role;
      r2 = "assistant";
      r3 = "user";
      if (!(!(r4 === r3))) {
        r2 = r3;
      }
      r0.role = r2;
      r3 = r1[3];
      if (!(r3)) {
        r1 = {};
      } else {
        r2 = {deviceName: null};
        r2.deviceName = r3;
        r1 = r2;
      }
      r6 = r0;
      r5 = r1;
      r1 = H.spread(r6, r5);
      return r0;
    }, env);
  }

  // F28287 · t4
  function make28287(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r8 = r3[7];
            r5 = r8.current;
            if (!r5) { block = 42; continue; }
            r4 = r5.entries;
            r9 = r3[4];
            if (!(r4 === r9)) { block = 42; continue; }
            r4 = r5.sourceOf;
            r6 = r3[6];
            if (r4 === r6) { block = 110; continue; }
          case 42:
            r7 = {entries: null, sourceOf: null, ids: null};
            r4 = r3[4];
            r7.entries = r4;
            r3 = r3[6];
            r7.sourceOf = r3;
            r10 = globalThis;
            r10 = H.globalValue("WeakMap");
            r11 = void 0;
            r18 = r11;
            r10 = Reflect.construct(r10, []);
            r10 = H.isObject(r10) ? r10 : r11;
            r7.ids = r10;
            r8.current = r7;
            r5 = r7;
            r9 = r4;
            r6 = r3;
          case 110:
            r7 = arg1;
            r4 = r5.ids;
            r3 = r4.get;
            r3 = Reflect.apply(r3, r4, [r7]);
            r0 = void 0;
            if (!(r3 === r0)) { block = 272; continue; }
            r4 = H.scope(null);
            r6 = Reflect.apply(r6, r0, [r7]);
            r4[0] = r6;
            r8 = r9.find;
            r4 = make34740(r4);
            r8 = Reflect.apply(r8, r9, [r4]);
            r1 = null;
            r2 = r8 == r1;
            r4 = void 0;
            if (r2) { block = 184; continue; }
            r4 = r8.id;
          case 184:
            if (!(r4 == r1)) { block = 253; continue; }
            r12 = r6.deviceId;
            r11 = r6.sessionId;
            r10 = r6.seq;
            if (!(r10 == r1)) { block = 213; continue; }
            r10 = r6.messageId;
          case 213:
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r8 = ":";
            r18 = "";
            r17 = r12;
            r16 = r8;
            r15 = r11;
            r14 = r8;
            r13 = r10;
            r4 = Reflect.apply(r9, r18, [r17, r16, r15, r14, r13]);
          case 253:
            r6 = r5.ids;
            r5 = r6.set;
            r5 = Reflect.apply(r5, r6, [r7, r4]);
            return r4;
          case 272:
            return r3;
        }
      }
    }, env);
  }

  // F34740
  function make34740(env) {
    return H.capture(function fn34740(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = env;
      r4 = arg1;
      r6 = r4.kind;
      r5 = "message";
      r0 = r6 === r5;
      if (r0) {
        r6 = r4.deviceId;
        r5 = r3[0];
        r5 = r5.deviceId;
        r0 = r6 === r5;
      }
      if (r0) {
        r6 = r4.sessionId;
        r5 = r3[0];
        r5 = r5.sessionId;
        r0 = r6 === r5;
      }
      if (r0) {
        r3 = r3[0];
        r5 = r3.seq;
        r1 = void 0;
        if (!(!(r5 === r1))) {
          r6 = r4.messageId;
          r5 = r3.messageId;
          r1 = r6 === r5;
        } else {
          r4 = r4.seq;
          r3 = r3.seq;
          r1 = r4 === r3;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F34741
  function make34741(env) {
    return H.capture(function fn34741(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[17] = 0;
      scope[18] = 0;
      scope[16] = 0;
      return H.generator(make37746(scope));
    }, env);
  }

  // F34742 · t5
  function make34742(env) {
    return H.capture(function t5(arg1, arg2) {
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

  // F37746 · ?anon_0_
  function make37746(env) {
    return H.capture(function fn37746(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[18];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1171; continue; }
              r0 = arg2;
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = "plain";
              r15 = "markdown";
              r14 = "user";
              r13 = "";
              r12 = "message";
              r11 = null;
              r10 = env.p;
              r9 = r10.p;
              r8 = globalThis;
              if (r19 === r7) { block = 1137; continue; }
            case 77:
              handler = 1089;
              r2 = r4;
              r1[18] = r4;
              r19 = r1[17];
              if (r18 === r19) { block = 254; continue; }
              if (r5 === r19) { block = 234; continue; }
              if (r4 === r19) { block = 214; continue; }
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r19 = r1[13];
              r20 = r1[14];
              r19[2] = r0;
              r20 = r20.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[8];
              r20 = Reflect.apply(r21, r17, [r20]);
              r21 = r20.addBookmark;
              r20 = r19[2];
              r19 = r19[0];
              r20 = Reflect.apply(r21, r17, [r20, r19]);
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 186:
              handler = 1089;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 205:
              handler = 1089;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 214:
              handler = 1089;
              r19 = r1[15];
              r6 = r19;
              r1[16] = r18;
              r20 = r1[8];
              H.close(r20, true);
              throw r19;
            case 234:
              handler = 1089;
              r19 = r1[15];
              r6 = r19;
              r1[16] = r18;
              r20 = r1[4];
              H.close(r20, true);
              throw r19;
            case 254:
              handler = 1089;
              if (r3 === r5) { block = 1080; continue; }
              if (r3 === r4) { block = 1061; continue; }
              r1[14] = r10;
              r21 = H.scope(null);
              r1[13] = r21;
              r19 = r1[0];
              r22 = r1[1];
              r21[0] = r22;
              r21[1] = r17;
              r21[2] = r17;
              r20 = r9[6];
              r23 = Reflect.apply(r20, r17, [r19]);
              r20 = H.globalValue("Map");
              r24 = void 0;
              r35 = r24;
              r20 = Reflect.construct(r20, []);
              r26 = H.isObject(r20) ? r20 : r24;
              r20 = r19.turn;
              if (typeof r20 === "number") { block = 352; continue; }
              r24 = r19.id;
              block = 389; continue;
            case 352:
              handler = 1089;
              r20 = r10.p.p;
              r25 = r20[0];
              r20 = r20[1];
              r20 = r20[6];
              r20 = Reflect.apply(r25, r17, [r20]);
              r25 = r20.presentationOfTurn;
              r20 = r19.turn;
              r24 = Reflect.apply(r25, r17, [r20]);
            case 389:
              handler = 1089;
              r20 = r19.presentedFiles;
              r1[2] = r20;
              if (!(r20 == r11)) { block = 411; continue; }
              r20 = [];
              r1[2] = r20;
            case 411:
              handler = 1089;
              r20 = r1[2];
              r1[5] = r20;
              r25 = r20;
              r20 = H.begin(r25);
              r1[5] = r25;
              r1[4] = r20;
              r20 = r10.p.p;
            case 437:
              handler = 1089;
              r27 = r1[5];
              r25 = r1[4];
              step = H.next(r25); if (step) { r29 = step.value; } else { r25 = r29 = void 0; };
              r1[4] = r25;
              if (r25 === r17) { block = 524; continue; }
              r1[16] = r5;
              r28 = r26.set;
              r27 = r29.path;
              r25 = {name: null, path: null, presentation: null};
              r31 = r20[4];
              r30 = r29.path;
              r30 = Reflect.apply(r31, r17, [r30]);
              r25.name = r30;
              r29 = r29.path;
              r25.path = r29;
              r25.presentation = r24;
              r25 = Reflect.apply(r28, r26, [r27, r25]);
              r1[16] = r18;
              block = 437; continue;
            case 524:
              handler = 1089;
              r25 = r19.producedFiles;
              r1[3] = r25;
              if (!(r25 == r11)) { block = 546; continue; }
              r25 = [];
              r1[3] = r25;
            case 546:
              handler = 1089;
              r25 = r1[3];
              r1[9] = r25;
              r27 = r25;
              r25 = H.begin(r27);
              r1[9] = r27;
              r1[8] = r25;
            case 568:
              handler = 1089;
              r27 = r1[9];
              r25 = r1[8];
              step = H.next(r25); if (step) { r28 = step.value; } else { r25 = r28 = void 0; };
              r1[8] = r25;
              if (r25 === r17) { block = 653; continue; }
              r1[16] = r4;
              r25 = r26.has;
              r25 = Reflect.apply(r25, r26, [r28]);
              if (r25) { block = 647; continue; }
              r27 = r26.set;
              r25 = {name: null, path: null, presentation: null};
              r29 = r20[4];
              r29 = Reflect.apply(r29, r17, [r28]);
              r25.name = r29;
              r25.path = r28;
              r25.presentation = r24;
              r25 = Reflect.apply(r27, r26, [r28, r25]);
            case 647:
              handler = 1089;
              r1[16] = r18;
              block = 568; continue;
            case 653:
              handler = 1089;
              r1[6] = r18;
              r24 = r19.images;
              r1[7] = r24;
              if (!(r24 == r11)) { block = 679; continue; }
              r24 = [];
              r1[7] = r24;
            case 679:
              handler = 1089;
              r33 = r1[7];
              r25 = [];
              r32 = r1[6];
              r34 = r25;
              r24 = H.append(r34, r33, r32);
              r1[6] = r24;
              r24 = r19.blocks;
              r1[10] = r24;
              if (!(r24 == r11)) { block = 724; continue; }
              r24 = [];
              r1[10] = r24;
            case 724:
              handler = 1089;
              r28 = r1[10];
              r27 = r28.flatMap;
              r24 = r20[6];
              r33 = Reflect.apply(r27, r28, [r24]);
              r32 = r1[6];
              r34 = r25;
              r24 = H.append(r34, r33, r32);
              r1[6] = r24;
              r24 = r19.unavailableImages;
              r1[11] = r24;
              if (!(r24 == r11)) { block = 780; continue; }
              r24 = [];
              r1[11] = r24;
            case 780:
              handler = 1089;
              r28 = r1[11];
              r27 = r28.map;
              r24 = r20[5];
              r33 = Reflect.apply(r27, r28, [r24]);
              r32 = r1[6];
              r34 = r25;
              r24 = H.append(r34, r33, r32);
              r1[6] = r24;
              r21[1] = r25;
              r24 = r25.filter;
              r21 = make38688(r21);
              r25 = Reflect.apply(r24, r25, [r21]);
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[7];
              r20 = Reflect.apply(r21, r17, [r20]);
              r21 = r20.prepareMessageBookmark;
              r20 = {};
              r34 = r20;
              r33 = r23;
              r23 = H.spread(r34, r33);
              H.own(r20, "kind", r12);
              r23 = r19.text;
              if (r23) { block = 884; continue; }
              r23 = r13;
            case 884:
              handler = 1089;
              H.own(r20, "text", r23);
              r23 = r19.role;
              r19 = r15;
              if (!(r23 === r14)) { block = 905; continue; }
              r19 = r16;
            case 905:
              handler = 1089;
              H.own(r20, "format", r19);
              r19 = {api: null};
              r23 = r9[0];
              r19.api = r23;
              r23 = r25.length;
              if (r23) { block = 937; continue; }
              r23 = {};
              block = 950; continue;
            case 937:
              handler = 1089;
              r24 = {images: null};
              r24.images = r25;
              r23 = r24;
            case 950:
              handler = 1089;
              r34 = r19;
              r33 = r23;
              r23 = H.spread(r34, r33);
              r23 = r26.size;
              if (r23) { block = 972; continue; }
              r23 = {};
              block = 1017; continue;
            case 972:
              handler = 1089;
              r24 = {files: null};
              r1[12] = r18;
              r25 = r26.values;
              r33 = Reflect.apply(r25, r26, []);
              r25 = [];
              r32 = r1[12];
              r34 = r25;
              r26 = H.append(r34, r33, r32);
              r1[12] = r26;
              r24.files = r25;
              r23 = r24;
            case 1017:
              handler = 1089;
              r34 = r19;
              r33 = r23;
              r23 = H.spread(r34, r33);
              r20 = Reflect.apply(r21, r17, [r20, r19, r22]);
              r1[17] = r7;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1061:
              handler = 1089;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1080:
              handler = 1089;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 1089:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[15] = r19;
              r19 = r1[16];
              if (r18 === r19) { block = 1128; continue; }
              if (r5 === r19) { block = 1119; continue; }
              r1[17] = r4;
              block = 77; continue;
            case 1119:
              handler = -1;
              r1[17] = r5;
              block = 77; continue;
            case 1128:
              handler = -1;
              r2 = r7;
              r1[18] = r7;
              throw r6;
            case 1137:
              handler = -1;
              if (r3 === r5) { block = 1169; continue; }
              if (r3 === r4) { block = 1157; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1157:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1169:
              handler = -1;
              throw r0;
            case 1171:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[18] = r0;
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

  // F38688
  function make38688(env) {
    return H.capture(function fn38688(arg1, arg2) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[1];
      const get_findIndex = value.findIndex;
      const value2 = make39116(scope);
      const value3 = Reflect.apply(get_findIndex, value, [value2]);
      return value3 === arg2;
    }, env);
  }

  // F39116
  function make39116(env) {
    return H.capture(function fn39116(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = arg1;
      r3 = env;
      r3 = r3[0];
      r4 = r3.attachmentId;
      if (!(r4)) {
        r4 = r3.uri;
        if (!(r4)) {
          r5 = r3.data;
          r4 = r2.data;
          r0 = r5 === r4;
          if (r0) {
            r5 = r3.mediaType;
            r4 = r2.mediaType;
            r0 = r5 === r4;
          }
        } else {
          r5 = r3.uri;
          r4 = r2.uri;
          r0 = r5 === r4;
        }
      } else {
        r3 = r3.attachmentId;
        r2 = r2.attachmentId;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make2664(void 0);
};
