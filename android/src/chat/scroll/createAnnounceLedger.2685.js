// Metro 2685 · createAnnounceLedger
module.exports = function(H) {
  // F2686
  function make2686(env) {
    return H.capture(function module2685(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make17941(scope);
      scope[4] = make17943(void 0);
      scope[5] = make17944(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ANNOUNCE_LEDGER_LIMIT = void 0;
      exports.CHARS_SHOWN_FROM = void 0;
      exports.createAnnounceLedger = make17947(void 0);
      exports.deriveTurnAnnounce = make17942(scope);
      exports.turnAnnounceKey = make17946(void 0);
      exports.turnAnnounceText = make17945(scope);
      exports.CHARS_SHOWN_FROM = 120;
      scope[2] = 120;
      exports.ANNOUNCE_LEDGER_LIMIT = 64;
      return void 0;
    }, env);
  }

  // F17941 · visibleTextOf
  function make17941(env) {
    return H.capture(function visibleTextOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r5 = void 0;
              r2 = void 0;
              r8 = void 0;
              r3 = r4.text;
              r1 = "";
              r0 = r1;
              if (!(typeof r3 === "string")) { block = 34; continue; }
              r0 = r4.text;
            case 34:
              handler = -1;
              r3 = env;
              r7 = r3[0];
              r6 = r3[1];
              r6 = r6[0];
              r6 = Reflect.apply(r7, r5, [r6]);
              r6 = r6.hasVisibleText;
              r6 = Reflect.apply(r6, r5, [r0]);
              if (r6) { block = 230; continue; }
              r2 = r1;
              r4 = r4.blocks;
              r6 = null;
              if (!(r4 == r6)) { block = 90; continue; }
              r4 = [];
            case 90:
              handler = -1;
              r7 = r4;
              r6 = H.begin(r7);
              r4 = "text";
            case 100:
              handler = -1;
              r9 = r7;
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r10 = r6;
              if (r10 === r5) { block = 191; continue; }
              handler = 184;
              r8 = r9;
              r9 = r9.type;
              if (!(r9 === r4)) { block = 182; continue; }
              r10 = r3[0];
              r9 = r3[1];
              r9 = r9[0];
              r9 = Reflect.apply(r10, r5, [r9]);
              r10 = r9.hasVisibleText;
              r9 = r8;
              r9 = r9.text;
              r9 = Reflect.apply(r10, r5, [r9]);
              if (!r9) { block = 180; continue; }
              r10 = r2;
              r9 = r8;
              r9 = r9.text;
              r2 = r10 + r9;
            case 180:
              handler = 184;
              block = 100; continue;
            case 182:
              handler = 184;
              block = 100; continue;
            case 184:
              handler = -1;
              r4 = caught;
              H.close(r6, true);
              throw r4;
            case 191:
              handler = -1;
              r4 = r3[0];
              r3 = r3[1];
              r3 = r3[0];
              r3 = Reflect.apply(r4, r5, [r3]);
              r4 = r3.hasVisibleText;
              r3 = r2;
              r3 = Reflect.apply(r4, r5, [r3]);
              if (!r3) { block = 228; continue; }
              r1 = r2;
            case 228:
              handler = -1;
              return r1;
            case 230:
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

  // F17942 · deriveTurnAnnounce
  function make17942(env) {
    return H.capture(function deriveTurnAnnounce(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r14 = arg1;
            r7 = r14.length;
            r3 = 0;
            if (r7 === r3) { block = 290; continue; }
            r7 = r14.length;
            r2 = 1;
            r0 = r7 - r2;
            r7 = r14[r0];
            r9 = r7.kind;
            r10 = "error";
            r8 = "turn-error";
            if (r9 === r8) { block = 95; continue; }
            r11 = r7.kind;
            r9 = "aborted";
            r8 = "turn-aborted";
            r7 = r9;
            if (r11 === r8) { block = 92; continue; }
            r11 = arg2;
            r8 = "done";
            r5 = true;
            if (!(r11 === r5)) { block = 89; continue; }
            r8 = r9;
          case 89:
            r7 = r8;
          case 92:
            r10 = r7;
          case 95:
            r7 = r14.length;
            r0 = r7 - r2;
            r4 = void 0;
            r5 = null;
            r13 = "assistant";
            r12 = "user";
            r11 = 0;
            r7 = 0;
            r8 = 0;
            r9 = 0;
            if (!(r9 <= r0)) { block = 248; continue; }
          case 128:
            r20 = r14[r0];
            r16 = r20.role;
            r1 = r0;
            r21 = r11;
            r18 = r7;
            r8 = r21;
            r9 = r18;
            if (r16 === r12) { block = 248; continue; }
            r19 = r20.role;
            r17 = r21;
            r16 = r18;
            if (!(r19 === r13)) { block = 228; continue; }
            r22 = r20.images;
            r6 = r22 == r5;
            r19 = void 0;
            if (r6) { block = 191; continue; }
            r19 = r22.length;
          case 191:
            if (!(r19 == r5)) { block = 197; continue; }
            r19 = 0;
          case 197:
            r19 = r21 + r19;
            r17 = r19;
            r16 = r18;
            if (!(r18 === r3)) { block = 228; continue; }
            r18 = r15[3];
            r18 = Reflect.apply(r18, r4, [r20]);
            r16 = r18.length;
            r17 = r19;
          case 228:
            r0 = r1 - r2;
            r11 = r17;
            r7 = r16;
            r8 = r11;
            r9 = r7;
            if (r3 <= r0) { block = 128; continue; }
          case 248:
            if (!(r9 === r3)) { block = 264; continue; }
            if (!(r8 === r3)) { block = 264; continue; }
            r7 = "done";
            if (r10 === r7) { block = 288; continue; }
          case 264:
            r7 = {status: null, answerChars: null, imageCount: null};
            r7.status = r10;
            r7.answerChars = r9;
            r7.imageCount = r8;
            return r7;
          case 288:
            return r5;
          case 290:
            r5 = null;
            return r5;
        }
      }
    }, env);
  }

  // F17943 · stripLead
  function make17943(env) {
    return H.capture(function stripLead(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r0 = arg2;
            if (!r0) { block = 22; continue; }
            r1 = r2.startsWith;
            r1 = Reflect.apply(r1, r2, [r0]);
            if (r1) { block = 24; continue; }
          case 22:
            return r2;
          case 24:
            r1 = r2.slice;
            r0 = r0.length;
            r0 = Reflect.apply(r1, r2, [r0]);
            return r0;
        }
      }
    }, env);
  }

  // F17944 · roundHundred
  function make17944(env) {
    return H.capture(function roundHundred(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_round = global_Math2.round;
      const value = arg1 / 100;
      const value2 = Reflect.apply(get_round, global_Math2, [value]);
      const value3 = value2 * 100;
      return Reflect.apply(get_max, global_Math, [100, value3]);
    }, env);
  }

  // F17945 · turnAnnounceText
  function make17945(env) {
    return H.capture(function turnAnnounceText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r2 = arg2;
              r1 = void 0;
              r0 = void 0;
              r5 = void 0;
              r6 = r4.status;
              r3 = "aborted";
              if (r6 === r3) { block = 248; continue; }
              r6 = r4.status;
              r3 = "error";
              if (r6 === r3) { block = 237; continue; }
              r8 = env;
              r3 = "chat.announce.turnDone";
              r3 = Reflect.apply(r2, r1, [r3]);
              r6 = [];
              r9 = r4.answerChars;
              r7 = r8[2];
              if (!(r9 >= r7)) { block = 129; continue; }
              r9 = r6.push;
              r10 = r8[4];
              r11 = {count: null};
              r12 = r8[5];
              r7 = r4.answerChars;
              r7 = Reflect.apply(r12, r1, [r7]);
              r11.count = r7;
              r7 = "chat.announce.turnDoneChars";
              r7 = Reflect.apply(r2, r1, [r7, r11]);
              r7 = Reflect.apply(r10, r1, [r7, r3]);
              r7 = Reflect.apply(r9, r6, [r7]);
            case 129:
              handler = -1;
              r9 = r4.imageCount;
              r7 = 0;
              if (!(r9 > r7)) { block = 187; continue; }
              r7 = r6.push;
              r8 = r8[4];
              r9 = {count: null};
              r4 = r4.imageCount;
              r9.count = r4;
              r4 = "chat.announce.turnDoneImages";
              r4 = Reflect.apply(r2, r1, [r4, r9]);
              r4 = Reflect.apply(r8, r1, [r4, r3]);
              r4 = Reflect.apply(r7, r6, [r4]);
            case 187:
              handler = -1;
              r0 = r3;
              r3 = r6;
              r4 = H.begin(r3);
            case 196:
              handler = -1;
              r6 = r3;
              step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
              r7 = r4;
              if (r7 === r1) { block = 235; continue; }
              handler = 228;
              r5 = r6;
              if (!r6) { block = 226; continue; }
              r7 = r0;
              r6 = r5;
              r0 = r7 + r6;
            case 226:
              handler = 228;
              block = 196; continue;
            case 228:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 235:
              handler = -1;
              return r0;
            case 237:
              handler = -1;
              r0 = "chat.announce.turnFailed";
              r0 = Reflect.apply(r2, r1, [r0]);
              return r0;
            case 248:
              handler = -1;
              r0 = "chat.announce.turnAborted";
              r0 = Reflect.apply(r2, r1, [r0]);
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

  // F17946 · turnAnnounceKey
  function make17946(env) {
    return H.capture(function turnAnnounceKey(arg1, arg2, arg3) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, ":", arg2, ":", arg3]);
    }, env);
  }

  // F17947 · createAnnounceLedger
  function make17947(env) {
    return H.capture(function createAnnounceLedger(arg1) {
      const scope = H.scope(env);
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_floor = global_Math2.floor;
      const value = Reflect.apply(get_floor, global_Math2, [arg1]);
      const value2 = Reflect.apply(get_max, global_Math, [1, value]);
      scope[0] = value2;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[1] = value4;
      const value5 = {has: null, add: null, size: null};
      value5.has = make28423(scope);
      value5.add = make28424(scope);
      value5.size = make28425(scope);
      return value5;
    }, env);
  }

  // F28423 · has
  function make28423(env) {
    return H.capture(function has(arg1) {
      const value = env[1];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F28424 · add
  function make28424(env) {
    return H.capture(function add(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r1 = r3[1];
            r2 = r1.has;
            r2 = Reflect.apply(r2, r1, [r4]);
            if (r2) { block = 111; continue; }
            r2 = r1.set;
            r0 = true;
            r2 = Reflect.apply(r2, r1, [r4, r0]);
            r2 = r1.size;
            r1 = r3[0];
            if (!(r2 > r1)) { block = 107; continue; }
          case 49:
            r1 = r3[1];
            r2 = r1.keys;
            r4 = Reflect.apply(r2, r1, []);
            r2 = r4.next;
            r2 = Reflect.apply(r2, r4, []);
            r4 = r2.done;
            if (r4) { block = 107; continue; }
            r4 = r1.delete;
            r2 = r2.value;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r1.size;
            r1 = r3[0];
            if (r2 > r1) { block = 49; continue; }
          case 107:
            r0 = void 0;
            return r0;
          case 111:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F28425 · size
  function make28425(env) {
    return H.capture(function size() {
      const value = env[1];
      return value.size;
    }, env);
  }

  return make2686(void 0);
};
