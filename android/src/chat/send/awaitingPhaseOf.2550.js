// Metro 2550 · awaitingPhaseOf
module.exports = function(H) {
  // F2551
  function make2551(env) {
    return H.capture(function module2550(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make17380(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SEND_AWAITING_TTL_MS = void 0;
      exports.awaitingPhaseOf = make17385(scope);
      exports.clearSendAwaiting = make17382(scope);
      exports.noteSendAwaiting = make17381(scope);
      exports.sendAwaitingOf = make17383(scope);
      exports.subscribeSendAwaiting = make17384(scope);
      exports.SEND_AWAITING_TTL_MS = 600000;
      scope[0] = 600000;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[2] = value5;
      return void 0;
    }, env);
  }

  // F17380 · emit
  function make17380(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r3 = void 0;
              r1 = globalThis;
              r4 = H.globalValue("Array");
              r2 = r4.from;
              r1 = env;
              r1 = r1[2];
              r4 = Reflect.apply(r2, r4, [r1]);
              r1 = r4;
              r2 = H.begin(r1);
            case 35:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 72; continue; }
              handler = 65;
              r3 = r4;
              handler = 61;
              r4 = r3;
              r4 = Reflect.apply(r4, r0, []);
              block = 63; continue;
            case 61:
              handler = 65;
              r4 = caught;
            case 63:
              handler = 65;
              block = 35; continue;
            case 65:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 72:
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

  // F17381 · noteSendAwaiting
  function make17381(env) {
    return H.capture(function noteSendAwaiting(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arguments[2];
            r0 = void 0;
            if (!(r7 === r0)) { block = 26; continue; }
            r2 = globalThis;
            r3 = H.globalValue("Date");
            r2 = r3.now;
            r7 = Reflect.apply(r2, r3, []);
          case 26:
            r6 = arg1;
            if (!r6) { block = 38; continue; }
            r8 = arg2;
            if (r8) { block = 40; continue; }
          case 38:
            return r0;
          case 40:
            r2 = env;
            r5 = r2[1];
            r3 = r5.get;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (!r3) { block = 79; continue; }
            r4 = r3.clientMessageId;
            if (!(r4 === r8)) { block = 79; continue; }
            r3 = r3.at;
            if (r3 === r7) { block = 114; continue; }
          case 79:
            r4 = r5.set;
            r3 = {clientMessageId: null, at: null};
            r3.clientMessageId = r8;
            r3.at = r7;
            r3 = Reflect.apply(r4, r5, [r6, r3]);
            r2 = r2[3];
            r1 = Reflect.apply(r2, r0, []);
            return r0;
          case 114:
            return r0;
        }
      }
    }, env);
  }

  // F17382 · clearSendAwaiting
  function make17382(env) {
    return H.capture(function clearSendAwaiting(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = arg1;
            r4 = r2[1];
            r3 = r4.get;
            r3 = Reflect.apply(r3, r4, [r5]);
            if (r3) { block = 27; continue; }
            r0 = void 0;
            return r0;
          case 27:
            r6 = arg2;
            if (!r6) { block = 43; continue; }
            r3 = r3.clientMessageId;
            if (!(r3 === r6)) { block = 65; continue; }
          case 43:
            r3 = r4.delete;
            r3 = Reflect.apply(r3, r4, [r5]);
            r2 = r2[3];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, []);
            return r0;
          case 65:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F17383 · sendAwaitingOf
  function make17383(env) {
    return H.capture(function sendAwaitingOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[1];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F17384 · subscribeSendAwaiting
  function make17384(env) {
    return H.capture(function subscribeSendAwaiting(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27840(scope);
    }, env);
  }

  // F17385 · awaitingPhaseOf
  function make17385(env) {
    return H.capture(function awaitingPhaseOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r6 = r4.running;
            r3 = r4.interrupted;
            r5 = r4.stopAck;
            r1 = r4.entry;
            r2 = r4.tail;
            r4 = r4.now;
            if (r6) { block = 311; continue; }
            if (r3) { block = 311; continue; }
            r3 = "idle";
            if (!(r5 === r3)) { block = 311; continue; }
            if (!r1) { block = 311; continue; }
            r5 = r2.role;
            r3 = "user";
            if (!(r5 === r3)) { block = 307; continue; }
            r3 = r2.clientMessageId;
            if (!r3) { block = 307; continue; }
            r5 = r2.clientMessageId;
            r3 = r1.clientMessageId;
            if (!(r5 === r3)) { block = 307; continue; }
            r3 = env;
            r1 = r1.at;
            r1 = r4 - r1;
            r0 = r3[0];
            if (r1 >= r0) { block = 303; continue; }
            r1 = r2.pending;
            if (!r1) { block = 194; continue; }
            r3 = r2.pendingState;
            r1 = "waiting";
            if (r3 === r1) { block = 299; continue; }
            r3 = r2.pendingState;
            r1 = "failed";
            if (r3 === r1) { block = 299; continue; }
            r3 = r2.pendingState;
            r1 = "confirming";
            if (r3 === r1) { block = 299; continue; }
          case 194:
            r1 = r2.pending;
            if (!r1) { block = 218; continue; }
            r3 = r2.pendingState;
            r1 = "taken";
            if (r3 === r1) { block = 295; continue; }
          case 218:
            r1 = r2.turnState;
            if (!r1) { block = 241; continue; }
            r3 = r2.turnState;
            r1 = "running";
            if (!(r3 === r1)) { block = 291; continue; }
          case 241:
            r3 = r2.pending;
            r4 = "delivered";
            r1 = r4;
            if (!r3) { block = 289; continue; }
            r3 = r2.pendingState;
            r0 = void 0;
            if (r3 === r0) { block = 285; continue; }
            r3 = r2.pendingState;
            r2 = "sending";
            r1 = r4;
            if (!(r3 === r2)) { block = 289; continue; }
          case 285:
            r1 = "sending";
          case 289:
            return r1;
          case 291:
            r0 = null;
            return r0;
          case 295:
            r0 = null;
            return r0;
          case 299:
            r0 = null;
            return r0;
          case 303:
            r0 = null;
            return r0;
          case 307:
            r0 = null;
            return r0;
          case 311:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F27840
  function make27840(env) {
    return H.capture(function fn27840() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2551(void 0);
};
