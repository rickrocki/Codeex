// Metro 2120 · useStreamFreezeBinding
module.exports = function(H) {
  // F2121
  function make2121(env) {
    return H.capture(function module2120(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make14928(scope);
      const fn_subscribeStreamFrozen = make14932(scope);
      scope[16] = fn_subscribeStreamFrozen;
      scope[17] = make14934(scope);
      scope[18] = make14935(scope);
      const fn_unfreezeStream = make14937(scope);
      scope[19] = fn_unfreezeStream;
      const fn_isStreamFrozen = make14941(scope);
      scope[20] = fn_isStreamFrozen;
      scope[21] = make14943(scope);
      scope[22] = make14944(scope);
      scope[23] = make14945(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FREEZE_QUEUE_LIMIT = void 0;
      exports.FREEZE_RELEASE_DELAY_MS = void 0;
      exports.FREEZE_WATCHDOG_MS = void 0;
      exports.bindStreamReplay = make14929(scope);
      exports.clearStreamFreeze = make14940(scope);
      exports.dropFrozenDrafts = make14939(scope);
      exports.freezeStream = make14936(scope);
      exports.frozenActionCount = make14942(scope);
      exports.isStreamFrozen = fn_isStreamFrozen;
      exports.releaseStreamAfter = make14938(scope);
      exports.runOrFreeze = make14933(scope);
      exports.subscribeStreamFrozen = fn_subscribeStreamFrozen;
      exports.unfreezeStream = fn_unfreezeStream;
      exports.useStreamFreezeBinding = make14930(scope);
      exports.useStreamFrozen = make14931(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const global_Set = H.globalValue("Set");
      const value5 = ["streamAttemptReset", "textDelta", "reasoningDelta", "toolCallDelta", "blockStart", "blockEnd", "markStreamActive"];
      const value6 = Reflect.construct(global_Set, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[3] = value7;
      exports.FREEZE_WATCHDOG_MS = 6000;
      scope[4] = 6000;
      exports.FREEZE_QUEUE_LIMIT = 2000;
      scope[5] = 2000;
      exports.FREEZE_RELEASE_DELAY_MS = 1000;
      scope[6] = 1000;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[7] = value9;
      scope[8] = false;
      const global_Set2 = H.globalValue("Set");
      const value10 = ["textDelta", "reasoningDelta", "toolCallDelta"];
      const value11 = Reflect.construct(global_Set2, [value10]);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[9] = value12;
      const value13 = [];
      scope[11] = value13;
      scope[12] = null;
      scope[13] = null;
      scope[14] = 0;
      const global_Set3 = H.globalValue("Set");
      const value14 = Reflect.construct(global_Set3, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[15] = value15;
      return void 0;
    }, env);
  }

  // F14928 · isMergeableDelta
  function make14928(env) {
    return H.capture(function isMergeableDelta(arg1) {
      const value = env[9];
      const get_has = value.has;
      const get_t = arg1.t;
      return Reflect.apply(get_has, value, [get_t]);
    }, env);
  }

  // F14929 · bindStreamReplay
  function make14929(env) {
    return H.capture(function bindStreamReplay(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arguments[2];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = arg1;
      }
      r2 = env;
      r1 = H.scope(env);
      r4 = arg2;
      r1[0] = r5;
      r3 = r2[7];
      r2 = r3.set;
      r2 = Reflect.apply(r2, r3, [r5, r4]);
      r1 = make25581(r1);
      return r1;
    }, env);
  }

  // F14930 · useStreamFreezeBinding
  function make14930(env) {
    return H.capture(function useStreamFreezeBinding(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = H.scope(env);
            r9 = arg1;
            r3[0] = r9;
            r8 = arg2;
            r3[1] = r8;
            r5 = r2[0];
            r4 = r2[1];
            r4 = r4[2];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 4;
            r7 = Reflect.apply(r4, r1, [r0]);
            r4 = r7[0];
            if (!(r4 === r9)) { block = 78; continue; }
            r4 = r7[1];
            if (!(r4 === r8)) { block = 78; continue; }
            r5 = r7[2];
            r4 = r7[3];
            block = 128; continue;
          case 78:
            r3 = make25582(r3);
            r6 = [];
            r6[0] = r9;
            r6[1] = r8;
            r0 = 0;
            r7[r0] = r9;
            r0 = 1;
            r7[r0] = r8;
            r0 = 2;
            r7[r0] = r3;
            r0 = 3;
            r7[r0] = r6;
            r4 = r6;
            r5 = r3;
          case 128:
            r2 = r2[2];
            r3 = r2.default;
            r2 = r3.useEffect;
            r2 = Reflect.apply(r2, r3, [r5, r4]);
            return r1;
        }
      }
    }, env);
  }

  // F14931 · useStreamFrozen
  function make14931(env) {
    return H.capture(function useStreamFrozen() {
      const value = env[2];
      const get_default = value.default;
      const get_useSyncExternalStore = get_default.useSyncExternalStore;
      const value2 = env[16];
      const value3 = env[20];
      return Reflect.apply(get_useSyncExternalStore, get_default, [value2, value3, value3]);
    }, env);
  }

  // F14932 · subscribeStreamFrozen
  function make14932(env) {
    return H.capture(function subscribeStreamFrozen(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[15];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25583(scope);
    }, env);
  }

  // F14933 · runOrFreeze
  function make14933(env) {
    return H.capture(function runOrFreeze(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg2;
      r6 = arguments[2];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = r7;
      }
      r2 = env;
      r8 = arg1;
      r1 = r2[8];
      if (!(r1)) {
        r3 = Reflect.apply(r7, r0, [r8]);
        return r0;
      }
      r5 = r2[11];
      r4 = r5.push;
      r3 = {action: null, execute: null, owner: null};
      r3.action = r8;
      r3.execute = r7;
      r3.owner = r6;
      r3 = Reflect.apply(r4, r5, [r3]);
      r2 = r2[17];
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F14934 · compactQueue
  function make14934(env) {
    return H.capture(function compactQueue() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r1 = r2[11];
              r3 = r1.length;
              r1 = r2[5];
              if (r3 <= r1) { block = 475; continue; }
              r1 = [];
              r12 = null;
              r3 = globalThis;
              r3 = H.globalValue("Map");
              r4 = void 0;
              r20 = r4;
              r3 = Reflect.construct(r3, []);
              r8 = H.isObject(r3) ? r3 : r4;
              r3 = r2[11];
              r7 = r3;
              r4 = H.begin(r7);
              r6 = 1;
              r5 = "textDelta";
              r3 = "markStreamActive";
            case 85:
              handler = -1;
              r13 = r7;
              step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
              r14 = r4;
              if (r14 === r0) { block = 469; continue; }
              handler = 462;
              r11 = r13;
              r13 = r13.action;
              r13 = r13.t;
              if (r13 === r3) { block = 381; continue; }
              r13 = r11;
              r13 = r13.action;
              r13 = r13.t;
              if (!(r13 === r5)) { block = 192; continue; }
              r13 = r12;
              if (!r13) { block = 192; continue; }
              r13 = r12;
              r14 = r13.owner;
              r13 = r11;
              r13 = r13.owner;
              if (!(r14 === r13)) { block = 192; continue; }
              r13 = r12;
              r14 = r13.index;
              r13 = r11;
              r13 = r13.action;
              r13 = r13.index;
              if (r14 === r13) { block = 282; continue; }
            case 192:
              handler = 462;
              r14 = r1.push;
              r13 = r11;
              r14 = Reflect.apply(r14, r1, [r13]);
              r13 = r13.action;
              r14 = r13.t;
              r13 = null;
              if (!(r14 === r5)) { block = 274; continue; }
              r14 = {owner: null, index: null, at: null};
              r15 = r11;
              r16 = r15.owner;
              r14.owner = r16;
              r15 = r15.action;
              r15 = r15.index;
              r14.index = r15;
              r15 = r1.length;
              r15 = r15 - r6;
              r14.at = r15;
              r13 = r14;
            case 274:
              handler = 462;
              r12 = r13;
              block = 85; continue;
            case 282:
              handler = 462;
              r13 = r12;
              r14 = r13.at;
              r16 = r1[r14];
              r14 = r13.at;
              r13 = {};
              r19 = r13;
              r18 = r16;
              r15 = H.spread(r19, r18);
              r15 = {t: "textDelta", index: null, text: null};
              r17 = r16.action;
              r17 = r17.index;
              r15.index = r17;
              r16 = r16.action;
              r17 = r16.text;
              r16 = r11;
              r16 = r16.action;
              r16 = r16.text;
              r16 = r17 + r16;
              r15.text = r16;
              H.own(r13, "action", r15);
              r1[r14] = r13;
              block = 85; continue;
            case 381:
              handler = 462;
              r14 = r8.get;
              r13 = r11;
              r13 = r13.owner;
              r13 = Reflect.apply(r14, r8, [r13]);
              r10 = r13;
              if (!(r13 === r0)) { block = 447; continue; }
              r16 = r8.set;
              r14 = r11;
              r15 = r14.owner;
              r13 = r1.length;
              r13 = Reflect.apply(r16, r8, [r15, r13]);
              r13 = r1.push;
              r13 = Reflect.apply(r13, r1, [r14]);
              block = 85; continue;
            case 447:
              handler = 462;
              r14 = r10;
              r13 = r11;
              r1[r14] = r13;
              block = 85; continue;
            case 462:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 469:
              handler = -1;
              r2[11] = r1;
              return r0;
            case 475:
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

  // F14935 · mergeQueueBatch
  function make14935(env) {
    return H.capture(function mergeQueueBatch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r5 = H.scope(env);
              r2 = void 0;
              r6 = void 0;
              r0 = [];
              r5[0] = r0;
              r1 = [];
              r5[1] = r1;
              r1 = null;
              r5[2] = r1;
              r5[3] = r1;
              r1 = make25584(r5);
              r3 = arg1;
              r4 = H.begin(r3);
            case 47:
              handler = -1;
              r8 = r3;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r9 = r4;
              if (r9 === r2) { block = 217; continue; }
              handler = 210;
              r6 = r8;
              r9 = r7[10];
              r8 = r8.action;
              r8 = Reflect.apply(r9, r2, [r8]);
              if (!r8) { block = 101; continue; }
              r8 = r6;
              r10 = r8.owner;
              r8 = r5[2];
              if (r10 === r8) { block = 183; continue; }
            case 101:
              handler = 210;
              r8 = Reflect.apply(r1, r2, []);
              r8 = r6;
              r8 = r8.action;
              r8 = Reflect.apply(r9, r2, [r8]);
              if (r8) { block = 136; continue; }
              r9 = r0.push;
              r8 = r6;
              r8 = Reflect.apply(r9, r0, [r8]);
              block = 47; continue;
            case 136:
              handler = 210;
              r8 = r6;
              r9 = r8.owner;
              r5[2] = r9;
              r9 = r8.execute;
              r5[3] = r9;
              r10 = r5[1];
              r9 = r10.push;
              r8 = r8.action;
              r8 = Reflect.apply(r9, r10, [r8]);
              block = 47; continue;
            case 183:
              handler = 210;
              r10 = r5[1];
              r9 = r10.push;
              r8 = r6;
              r8 = r8.action;
              r8 = Reflect.apply(r9, r10, [r8]);
              block = 47; continue;
            case 210:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 217:
              handler = -1;
              r1 = Reflect.apply(r1, r2, []);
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

  // F14936 · freezeStream
  function make14936(env) {
    return H.capture(function freezeStream() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = r4[8];
      r1 = true;
      r4[8] = r1;
      r5 = r4[12];
      if (r5) {
        r5 = globalThis;
        r6 = H.globalValue("clearTimeout");
        r5 = r4[12];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
      }
      r1 = null;
      r4[12] = r1;
      r5 = r4[13];
      if (r5) {
        r5 = globalThis;
        r6 = H.globalValue("clearTimeout");
        r5 = r4[13];
        r2 = void 0;
        r5 = Reflect.apply(r6, r2, [r5]);
      }
      r4[13] = r1;
      r0 = 0;
      r4[14] = r0;
      r5 = globalThis;
      r6 = H.globalValue("setTimeout");
      r2 = r4[4];
      r1 = void 0;
      r5 = make25585(r4);
      r5 = Reflect.apply(r6, r1, [r5, r2]);
      r4[12] = r5;
      if (!(r3)) {
        r6 = r4[0];
        r5 = r4[1];
        r5 = r5[4];
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = r5.traceMark;
        r5 = "stream:freeze";
        r5 = Reflect.apply(r6, r1, [r5]);
        r4 = r4[23];
        r3 = Reflect.apply(r4, r1, []);
      }
      return r1;
    }, env);
  }

  // F14937 · unfreezeStream
  function make14937(env) {
    return H.capture(function unfreezeStream() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r6 = void 0;
              r10 = void 0;
              r8 = void 0;
              r0 = r2[21];
              r0 = Reflect.apply(r0, r6, []);
              r0 = r2[22];
              r0 = Reflect.apply(r0, r6, []);
              r0 = r2[8];
              if (r0) { block = 36; continue; }
              r0 = 0;
              return r0;
            case 36:
              handler = -1;
              r0 = false;
              r2[8] = r0;
              r3 = r2[0];
              r1 = r2[1];
              r0 = r1[4];
              r0 = Reflect.apply(r3, r6, [r0]);
              r5 = r0.traceMark;
              r0 = r2[11];
              r4 = r0.length;
              r0 = "stream:unfreeze";
              r0 = Reflect.apply(r5, r6, [r0, r4]);
              r0 = r2[23];
              r0 = Reflect.apply(r0, r6, []);
              r0 = r2[11];
              r4 = r0.length;
              r0 = 0;
              if (r4 === r0) { block = 386; continue; }
              r4 = r1[4];
              r4 = Reflect.apply(r3, r6, [r4]);
              r4 = r4.beginActionWork;
              r5 = Reflect.apply(r4, r6, []);
              r1 = r1[4];
              r1 = Reflect.apply(r3, r6, [r1]);
              r3 = r1.traceMark;
              r1 = r2[11];
              r1 = r1.length;
              r4 = "stream:replay";
              r1 = Reflect.apply(r3, r6, [r4, r1]);
              r3 = r2[18];
              r1 = r2[11];
              r1 = Reflect.apply(r3, r6, [r1]);
              r3 = [];
              r2[11] = r3;
              r3 = globalThis;
              r3 = H.globalValue("Set");
              r7 = void 0;
              r17 = r7;
              r3 = Reflect.construct(r3, []);
              r9 = H.isObject(r3) ? r3 : r7;
              r3 = r1;
              r7 = H.begin(r3);
            case 217:
              handler = -1;
              r11 = r3;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r12 = r7;
              if (r12 === r6) { block = 282; continue; }
              handler = 275;
              r10 = r11;
              r12 = r9.add;
              r11 = r11.owner;
              r11 = Reflect.apply(r12, r9, [r11]);
              handler = 271;
              r13 = r10;
              r12 = r13.execute;
              r11 = r13.action;
              r11 = Reflect.apply(r12, r13, [r11]);
              block = 273; continue;
            case 271:
              handler = 275;
              r11 = caught;
            case 273:
              handler = 275;
              block = 217; continue;
            case 275:
              handler = -1;
              r3 = caught;
              H.close(r7, true);
              throw r3;
            case 282:
              handler = -1;
              r3 = r9;
              r7 = H.begin(r3);
            case 288:
              handler = -1;
              r9 = r3;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r9 = r7;
              if (r9 === r6) { block = 344; continue; }
              handler = 337;
              r10 = r2[7];
              r9 = r10.get;
              r9 = Reflect.apply(r9, r10, [r11]);
              r8 = r9;
              if (r9) { block = 324; continue; }
              block = 288; continue;
            case 324:
              handler = 333;
              r9 = r8;
              r9 = Reflect.apply(r9, r6, []);
              block = 335; continue;
            case 333:
              handler = 337;
              r9 = caught;
            case 335:
              handler = 337;
              block = 288; continue;
            case 337:
              handler = -1;
              r3 = caught;
              H.close(r7, true);
              throw r3;
            case 344:
              handler = -1;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[4];
              r2 = Reflect.apply(r3, r6, [r2]);
              r3 = r2.endActionWork;
              r2 = r1.length;
              r2 = Reflect.apply(r3, r6, [r4, r5, r2]);
              r1 = r1.length;
              return r1;
            case 386:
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

  // F14938 · releaseStreamAfter
  function make14938(env) {
    return H.capture(function releaseStreamAfter() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arguments[0];
            r0 = void 0;
            if (!(r5 === r0)) { block = 16; continue; }
            r5 = r3[6];
          case 16:
            r1 = r3[8];
            if (r1) { block = 25; continue; }
            return r0;
          case 25:
            r2 = globalThis;
            r6 = H.globalValue("Date");
            r4 = r6.now;
            r4 = Reflect.apply(r4, r6, []);
            r4 = r4 + r5;
            r6 = r3[13];
            if (!r6) { block = 61; continue; }
            r7 = r3[14];
            if (r4 <= r7) { block = 106; continue; }
          case 61:
            if (!r6) { block = 79; continue; }
            r7 = H.globalValue("clearTimeout");
            r6 = r3[13];
            r6 = Reflect.apply(r7, r0, [r6]);
          case 79:
            r3[14] = r4;
            r4 = H.globalValue("setTimeout");
            r2 = make25586(r3);
            r2 = Reflect.apply(r4, r0, [r2, r5]);
            r3[13] = r2;
            return r0;
          case 106:
            return r0;
        }
      }
    }, env);
  }

  // F14939 · dropFrozenDrafts
  function make14939(env) {
    return H.capture(function dropFrozenDrafts(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[11];
      const get_filter = value.filter;
      const value2 = make25587(scope);
      const value3 = Reflect.apply(get_filter, value, [value2]);
      env[11] = value3;
      return void 0;
    }, env);
  }

  // F14940 · clearStreamFreeze
  function make14940(env) {
    return H.capture(function clearStreamFreeze(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = H.scope(null);
      r3 = arg1;
      r1[0] = r3;
      r0 = void 0;
      if (!(r3 === r0)) {
        r4 = r2[11];
        r3 = r4.filter;
        r1 = make25588(r1);
        r1 = Reflect.apply(r3, r4, [r1]);
        r2[11] = r1;
        return r0;
      }
      r1 = [];
      r2[11] = r1;
      return r0;
    }, env);
  }

  // F14941 · isStreamFrozen
  function make14941(env) {
    return H.capture(function isStreamFrozen() {
      return env[8];
    }, env);
  }

  // F14942 · frozenActionCount
  function make14942(env) {
    return H.capture(function frozenActionCount() {
      const value = env[11];
      return value.length;
    }, env);
  }

  // F14943 · disarm
  function make14943(env) {
    return H.capture(function disarm() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[12];
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1[12];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = null;
      r1[12] = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F14944 · cancelRelease
  function make14944(env) {
    return H.capture(function cancelRelease() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[13];
      if (r3) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[13];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r1 = null;
      r2[13] = r1;
      r0 = 0;
      r2[14] = r0;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F14945 · notify
  function make14945(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[15];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F25581
  function make25581(env) {
    return H.capture(function fn25581() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env.p;
      r5 = r4[7];
      r6 = r5.delete;
      r7 = env;
      r7 = r7[0];
      r6 = Reflect.apply(r6, r5, [r7]);
      r6 = H.scope(null);
      r6[0] = r7;
      r1 = void 0;
      if (!(r7 === r1)) {
        r8 = r4[11];
        r7 = r8.filter;
        r6 = make25588(r6);
        r6 = Reflect.apply(r7, r8, [r6]);
        r4[11] = r6;
      } else {
        r6 = [];
        r4[11] = r6;
      }
      r5 = r5.size;
      r0 = 0;
      if (!(r5 > r0)) {
        r3 = r4[8];
        r2 = false;
        r4[8] = r2;
        r5 = r4[12];
        if (r5) {
          r5 = globalThis;
          r6 = H.globalValue("clearTimeout");
          r5 = r4[12];
          r5 = Reflect.apply(r6, r1, [r5]);
        }
        r2 = null;
        r4[12] = r2;
        r5 = r4[13];
        if (r5) {
          r5 = globalThis;
          r6 = H.globalValue("clearTimeout");
          r5 = r4[13];
          r5 = Reflect.apply(r6, r1, [r5]);
        }
        r4[13] = r2;
        r4[14] = r0;
        if (r3) {
          r4 = r4[23];
          r3 = Reflect.apply(r4, r1, []);
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F25582 · t0
  function make25582(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r5 = r1[1];
      r4 = r1[0];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = make33265(r1);
      }
      r2 = env.p;
      r1 = H.scope(r2);
      r1[0] = r4;
      r3 = r2[7];
      r2 = r3.set;
      r2 = Reflect.apply(r2, r3, [r4, r5]);
      r1 = make25581(r1);
      return r1;
    }, env);
  }

  // F25583
  function make25583(env) {
    return H.capture(function fn25583() {
      const get_p = env.p;
      const value = get_p[15];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F25584 · flushSegment
  function make25584(env) {
    return H.capture(function flushSegment() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = r2[1];
              r1 = r0.length;
              r0 = 0;
              if (r1 === r0) { block = 157; continue; }
              r5 = r2[3];
              if (!r5) { block = 157; continue; }
              r4 = r2[2];
              r0 = env.p;
              r3 = r0[0];
              r0 = r0[1];
              r1 = r0[3];
              r0 = void 0;
              r1 = Reflect.apply(r3, r0, [r1]);
              r3 = r1.mergeStreamDeltaBatch;
              r1 = r2[1];
              r6 = Reflect.apply(r3, r0, [r1]);
              r1 = r6;
              r3 = H.begin(r1);
            case 78:
              handler = -1;
              r6 = r1;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 137; continue; }
              handler = 130;
              r8 = r2[0];
              r7 = r8.push;
              r6 = {action: null, execute: null, owner: null};
              r6.action = r9;
              r6.execute = r5;
              r6.owner = r4;
              r6 = Reflect.apply(r7, r8, [r6]);
              block = 78; continue;
            case 130:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 137:
              handler = -1;
              r1 = [];
              r2[1] = r1;
              r1 = null;
              r2[2] = r1;
              r2[3] = r1;
              return r0;
            case 157:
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

  // F25585
  function make25585(env) {
    return H.capture(function fn25585() {
      env[12] = null;
      const value = env[19];
      value();
      return void 0;
    }, env);
  }

  // F25586
  function make25586(env) {
    return H.capture(function fn25586() {
      env[13] = null;
      env[14] = 0;
      const value = env[19];
      value();
      return void 0;
    }, env);
  }

  // F25587
  function make25587(env) {
    return H.capture(function fn25587(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r4 = env.p;
      r6 = r4[3];
      r5 = r6.has;
      r4 = r3.action;
      r4 = r4.t;
      r4 = Reflect.apply(r5, r6, [r4]);
      r1 = !r4;
      if (r4) {
        r4 = env;
        r4 = r4[0];
        r0 = void 0;
        r0 = r4 !== r0;
        if (r0) {
          r3 = r3.owner;
          r0 = r3 !== r4;
        }
        r1 = r0;
      }
      return r1;
    }, env);
  }

  // F25588
  function make25588(env) {
    return H.capture(function fn25588(arg1) {
      const get_owner = arg1.owner;
      const value = env[0];
      return get_owner !== value;
    }, env);
  }

  // F33265
  function make33265(env) {
    return H.capture(function fn33265(arg1) {
      const value = env[0];
      const get_current = value.current;
      return Reflect.apply(get_current, value, [arg1]);
    }, env);
  }

  return make2121(void 0);
};
