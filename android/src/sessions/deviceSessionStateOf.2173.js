// Metro 2173 · deviceSessionStateOf
module.exports = function(H) {
  // F2174
  function make2174(env) {
    return H.capture(function module2173(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deviceSessionStateOf = make15315(void 0);
      exports.deviceTurnRunningSignalOf = make15314(void 0);
      return void 0;
    }, env);
  }

  // F15314 · deviceTurnRunningSignalOf
  function make15314(env) {
    return H.capture(function deviceTurnRunningSignalOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            if (!r7) { block = 242; continue; }
            if (!(typeof r7 === "object")) { block = 242; continue; }
            r4 = r7.type;
            r3 = "session/event";
            if (!(r4 === r3)) { block = 238; continue; }
            r3 = r7.sessionId;
            if (!(typeof r3 === "string")) { block = 238; continue; }
            r3 = r7.sessionId;
            if (!r3) { block = 238; continue; }
            r4 = r7.event;
            if (!r4) { block = 234; continue; }
            if (!(typeof r4 === "object")) { block = 234; continue; }
            r3 = r4.type;
            r5 = r4.time;
            r4 = r4.data;
            r8 = void 0;
            if (!r4) { block = 115; continue; }
            r8 = void 0;
            if (!(typeof r4 === "object")) { block = 115; continue; }
            r8 = r4.type;
          case 115:
            r6 = "turn/start";
            r4 = r3;
            if (r3 === r6) { block = 157; continue; }
            r9 = "turn/end";
            r4 = r3;
            if (r4 === r9) { block = 157; continue; }
            if (r8 === r6) { block = 151; continue; }
            r3 = null;
            if (!(r8 === r9)) { block = 154; continue; }
          case 151:
            r3 = r8;
          case 154:
            r4 = r3;
          case 157:
            r1 = null;
            if (r4 === r1) { block = 232; continue; }
            r3 = {sessionId: null, running: null, at: null};
            r7 = r7.sessionId;
            r3.sessionId = r7;
            r2 = r4 === r6;
            r3.running = r2;
            r4 = 0;
            if (!(typeof r5 === "number")) { block = 226; continue; }
            r6 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r6 = Reflect.apply(r6, r7, [r5]);
            r4 = 0;
            if (!r6) { block = 226; continue; }
            r4 = r5;
          case 226:
            r3.at = r4;
            return r3;
          case 232:
            return r1;
          case 234:
            r1 = null;
            return r1;
          case 238:
            r1 = null;
            return r1;
          case 242:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F15315 · deviceSessionStateOf
  function make15315(env) {
    return H.capture(function deviceSessionStateOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 371; continue; }
            if (!(typeof r5 === "object")) { block = 371; continue; }
            r4 = r5.type;
            r3 = "device/session-state";
            if (!(r4 === r3)) { block = 367; continue; }
            r3 = r5.sessionId;
            if (!(typeof r3 === "string")) { block = 367; continue; }
            r3 = r5.sessionId;
            if (!r3) { block = 367; continue; }
            r8 = r5.state;
            if (!r8) { block = 363; continue; }
            if (!(typeof r8 === "object")) { block = 363; continue; }
            r6 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.isArray;
            r3 = Reflect.apply(r3, r4, [r8]);
            if (r3) { block = 363; continue; }
            r3 = {sessionId: null, running: null, completed: null};
            r4 = r5.sessionId;
            r3.sessionId = r4;
            r4 = r8.running;
            r1 = true;
            r2 = r4 === r1;
            r3.running = r2;
            r4 = r8.completed;
            r1 = r4 === r1;
            r3.completed = r1;
            r4 = r8.pendingInteraction;
            if (typeof r4 === "string") { block = 168; continue; }
            r4 = {};
            block = 187; continue;
          case 168:
            r7 = {pendingInteraction: null};
            r9 = r8.pendingInteraction;
            r7.pendingInteraction = r9;
            r4 = r7;
          case 187:
            r11 = r3;
            r10 = r4;
            r4 = H.spread(r11, r10);
            r4 = r8.lastTurnError;
            if (!r4) { block = 220; continue; }
            r4 = r8.lastTurnError;
            if (typeof r4 === "object") { block = 224; continue; }
          case 220:
            r4 = {};
            block = 243; continue;
          case 224:
            r7 = {lastTurnError: null};
            r9 = r8.lastTurnError;
            r7.lastTurnError = r9;
            r4 = r7;
          case 243:
            r11 = r3;
            r10 = r4;
            r4 = H.spread(r11, r10);
            r4 = r8.lastTurn;
            if (!r4) { block = 276; continue; }
            r4 = r8.lastTurn;
            if (typeof r4 === "object") { block = 280; continue; }
          case 276:
            r4 = {};
            block = 299; continue;
          case 280:
            r7 = {lastTurn: null};
            r8 = r8.lastTurn;
            r7.lastTurn = r8;
            r4 = r7;
          case 299:
            r11 = r3;
            r10 = r4;
            r4 = H.spread(r11, r10);
            r7 = r5.at;
            r4 = 0;
            if (!(typeof r7 === "number")) { block = 355; continue; }
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r6 = r5.at;
            r6 = Reflect.apply(r7, r8, [r6]);
            r4 = 0;
            if (!r6) { block = 355; continue; }
            r4 = r5.at;
          case 355:
            H.own(r3, "at", r4);
            return r3;
          case 363:
            r1 = null;
            return r1;
          case 367:
            r1 = null;
            return r1;
          case 371:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  return make2174(void 0);
};
