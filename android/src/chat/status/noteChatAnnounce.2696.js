// Metro 2696 · noteChatAnnounce
module.exports = function(H) {
  // F2697
  function make2697(env) {
    return H.capture(function module2696(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ANNOUNCE_MIN_GAP_MS = void 0;
      exports.CHAT_ANNOUNCE_KEYS = void 0;
      exports.noteChatAnnounce = make17963(scope);
      exports.resetChatAnnounce = make17964(scope);
      const value2 = {started: "chat.deepDiving.announce.started", stalled: "chat.deepDiving.announce.stalled", resumed: "chat.deepDiving.announce.resumed", unconfirmed: "chat.deepDiving.unconfirmed"};
      exports.CHAT_ANNOUNCE_KEYS = value2;
      scope[0] = value2;
      exports.ANNOUNCE_MIN_GAP_MS = 2000;
      scope[1] = 2000;
      const value3 = {running: false, stalled: false, unconfirmed: false, linkDown: false};
      scope[2] = value3;
      const global_Map = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[3] = value5;
      return void 0;
    }, env);
  }

  // F17963 · noteChatAnnounce
  function make17963(env) {
    return H.capture(function noteChatAnnounce(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arguments[4];
            r2 = void 0;
            if (!(r7 === r2)) { block = 26; continue; }
            r4 = globalThis;
            r5 = H.globalValue("Date");
            r4 = r5.now;
            r7 = Reflect.apply(r4, r5, []);
          case 26:
            r12 = arg1;
            if (r12) { block = 36; continue; }
            r12 = "";
          case 36:
            r5 = env;
            r11 = arg2;
            r6 = arg3;
            r9 = arg4;
            r13 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r10 = r4.concat;
            r8 = ":";
            r4 = "";
            r11 = Reflect.apply(r10, r4, [r12, r8, r11]);
            r10 = r5[3];
            r4 = r10.get;
            r8 = Reflect.apply(r4, r10, [r11]);
            if (!r8) { block = 130; continue; }
            r4 = r9.running;
            if (!r4) { block = 130; continue; }
            r4 = r8.round;
            r3 = null;
            r0 = false;
            if (r4 === r3) { block = 124; continue; }
            r0 = false;
            if (r6 === r3) { block = 124; continue; }
            r0 = r4 !== r6;
          case 124:
            r4 = r8;
            if (!r0) { block = 197; continue; }
          case 130:
            if (r8) { block = 137; continue; }
            r12 = {};
            block = 143; continue;
          case 137:
            r12 = r8.lastAt;
          case 143:
            r8 = {round: null, prev: null, seen: null, lastAt: null};
            r8.round = r6;
            r14 = r5[2];
            r8.prev = r14;
            r13 = H.globalValue("Set");
            r14 = void 0;
            r18 = r14;
            r13 = Reflect.construct(r13, []);
            r13 = H.isObject(r13) ? r13 : r14;
            r8.seen = r13;
            r8.lastAt = r12;
            r4 = r8;
          case 197:
            r4.round = r6;
            r8 = r4.prev;
            r4.prev = r9;
            r6 = r10.set;
            r6 = Reflect.apply(r6, r10, [r11, r4]);
            r10 = r9.running;
            r0 = null;
            r6 = null;
            if (!r10) { block = 338; continue; }
            r10 = r9.unconfirmed;
            if (!r10) { block = 260; continue; }
            r10 = r8.unconfirmed;
            r6 = "unconfirmed";
            if (!r10) { block = 338; continue; }
          case 260:
            r10 = r9.stalled;
            if (!r10) { block = 282; continue; }
            r10 = r8.stalled;
            r6 = "stalled";
            if (!r10) { block = 338; continue; }
          case 282:
            r10 = r8.stalled;
            if (!r10) { block = 324; continue; }
            r10 = r9.stalled;
            if (r10) { block = 324; continue; }
            r10 = r9.unconfirmed;
            if (r10) { block = 324; continue; }
            r9 = r9.linkDown;
            r6 = "resumed";
            if (!r9) { block = 338; continue; }
          case 324:
            r8 = r8.running;
            r6 = "started";
            if (!r8) { block = 338; continue; }
            r6 = null;
          case 338:
            if (r6) { block = 343; continue; }
            return r0;
          case 343:
            r9 = r4.seen;
            r8 = r9.has;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (r8) { block = 440; continue; }
            r9 = r4.seen;
            r8 = r9.add;
            r8 = Reflect.apply(r8, r9, [r6]);
            r8 = r4.lastAt;
            r8 = r8[r6];
            if (r8 === r2) { block = 404; continue; }
            r8 = r7 - r8;
            r2 = r5[1];
            if (r8 < r2) { block = 438; continue; }
          case 404:
            r4 = r4.lastAt;
            r4[r6] = r7;
            r4 = {kind: null, key: null};
            r4.kind = r6;
            r5 = r5[0];
            r5 = r5[r6];
            r4.key = r5;
            return r4;
          case 438:
            return r0;
          case 440:
            return r0;
        }
      }
    }, env);
  }

  // F17964 · resetChatAnnounce
  function make17964(env) {
    return H.capture(function resetChatAnnounce(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      r1 = env;
      r3 = r1[3];
      r2 = r3.delete;
      if (!(r7)) {
        r7 = "";
      }
      r6 = arg2;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r4 = ":";
      r1 = "";
      r1 = Reflect.apply(r5, r1, [r7, r4, r6]);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2697(void 0);
};
