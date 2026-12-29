// Metro 2565 · nextTerminalResyncState
module.exports = function(H) {
  // F2566
  function make2566(env) {
    return H.capture(function module2565(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.INITIAL_TERMINAL_RESYNC_STATE = void 0;
      exports.TERMINAL_RESYNC_MAX_TRIES = void 0;
      exports.TERMINAL_RESYNC_SPARSE_MS = void 0;
      exports.nextTerminalResyncState = make17468(scope);
      exports.shouldSparseTerminalResync = make17469(scope);
      exports.shouldTerminalResync = make17467(scope);
      exports.TERMINAL_RESYNC_MAX_TRIES = 3;
      scope[0] = 3;
      exports.TERMINAL_RESYNC_SPARSE_MS = 180000;
      scope[1] = 180000;
      const value2 = {turn: null, tries: 0};
      exports.INITIAL_TERMINAL_RESYNC_STATE = value2;
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F17467 · shouldTerminalResync
  function make17467(env) {
    return H.capture(function shouldTerminalResync(arg1) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r4 = r2.turn;
            r3 = r2.hasFinalMessage;
            r5 = r2.reason;
            r2 = r2.state;
            r0 = null;
            if (r4 === r0) { block = 91; continue; }
            if (r3) { block = 91; continue; }
            r0 = void 0;
            r0 = r5 !== r0;
            if (!r0) { block = 50; continue; }
            r3 = "completed";
            r0 = r5 !== r3;
          case 50:
            if (r0) { block = 87; continue; }
            r3 = r2.turn;
            if (!(r3 === r4)) { block = 79; continue; }
            r3 = env;
            r2 = r2.tries;
            r0 = r3[0];
            if (r2 >= r0) { block = 83; continue; }
          case 79:
            r0 = true;
            return r0;
          case 83:
            r0 = false;
            return r0;
          case 87:
            r0 = false;
            return r0;
          case 91:
            r0 = false;
            return r0;
        }
      }
    }, env);
  }

  // F17468 · nextTerminalResyncState
  function make17468(env) {
    return H.capture(function nextTerminalResyncState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r5 = arg1;
      r7 = r5.turn;
      r3 = r5.hasFinalMessage;
      r4 = r5.reason;
      r5 = r5.state;
      r1 = null;
      if (!(r7 === r1)) {
        if (!(r3)) {
          r1 = void 0;
          r1 = r4 !== r1;
          if (r1) {
            r3 = "completed";
            r1 = r4 !== r3;
          }
          if (!(r1)) {
            r3 = {turn: null, tries: null};
            r3.turn = r7;
            r6 = r5.turn;
            r0 = 1;
            r4 = r0;
            if (!(!(r6 === r7))) {
              r5 = r5.tries;
              r4 = r5 + r0;
            }
            r3.tries = r4;
            return r3;
          }
        }
      }
      r3 = env;
      r3 = r3[2];
      return r3;
    }, env);
  }

  // F17469 · shouldSparseTerminalResync
  function make17469(env) {
    return H.capture(function shouldSparseTerminalResync(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r7 = r2.turn;
            r3 = r2.hasFinalMessage;
            r6 = r2.reason;
            r5 = r2.tries;
            r4 = r2.lastAt;
            r2 = r2.now;
            r0 = null;
            if (r7 === r0) { block = 142; continue; }
            if (r3) { block = 142; continue; }
            r0 = void 0;
            r0 = r6 !== r0;
            if (!r0) { block = 62; continue; }
            r3 = "completed";
            r0 = r6 !== r3;
          case 62:
            if (r0) { block = 138; continue; }
            r3 = env;
            r0 = r3[0];
            if (r5 < r0) { block = 134; continue; }
            r5 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r6 = Reflect.apply(r6, r7, [r4]);
            if (!r6) { block = 116; continue; }
            r6 = H.globalValue("Number");
            r5 = r6.isFinite;
            r5 = Reflect.apply(r5, r6, [r2]);
            if (r5) { block = 120; continue; }
          case 116:
            r0 = false;
            return r0;
          case 120:
            r2 = r2 - r4;
            r0 = r3[1];
            r0 = r2 >= r0;
            return r0;
          case 134:
            r0 = false;
            return r0;
          case 138:
            r0 = false;
            return r0;
          case 142:
            r0 = false;
            return r0;
        }
      }
    }, env);
  }

  return make2566(void 0);
};
