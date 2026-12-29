// Metro 2521 · acceptRunObservation
module.exports = function(H) {
  // F2522
  function make2522(env) {
    return H.capture(function module2521(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.acceptRunObservation = make17233(void 0);
      exports.resolveChatRunState = make17232(scope);
      exports.withRunObservation = make17234(void 0);
      return void 0;
    }, env);
  }

  // F17232 · resolveChatRunState
  function make17232(env) {
    return H.capture(function resolveChatRunState(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = arg2;
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[0];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r2.latestTurnLifecycle;
            r2 = arg1;
            r3 = Reflect.apply(r3, r0, [r2]);
            if (r3) { block = 44; continue; }
            return r1;
          case 44:
            r2 = r1.local;
            if (!r2) { block = 83; continue; }
            r4 = r3.turn;
            r2 = r1.turn;
            if (!(r4 === r2)) { block = 83; continue; }
            r4 = r3.state;
            r2 = "running";
            if (r4 === r2) { block = 267; continue; }
          case 83:
            r2 = r1.turn;
            r0 = null;
            if (r2 === r0) { block = 111; continue; }
            r4 = r3.turn;
            r2 = r1.turn;
            if (r4 < r2) { block = 265; continue; }
          case 111:
            r4 = r3.turn;
            r2 = r1.turn;
            if (!(r4 === r2)) { block = 155; continue; }
            r2 = r3.state;
            r4 = "running";
            if (r2 === r4) { block = 155; continue; }
            r2 = r1.state;
            if (!r2) { block = 243; continue; }
            r2 = r1.state;
            if (r2 === r4) { block = 243; continue; }
          case 155:
            r4 = r3.turn;
            r2 = r1.turn;
            if (!(r4 === r2)) { block = 183; continue; }
            r4 = r3.seq;
            r2 = r1.seq;
            if (r4 <= r2) { block = 241; continue; }
          case 183:
            r2 = r1.turn;
            if (!(r2 === r0)) { block = 206; continue; }
            r4 = r3.seq;
            r2 = r1.seq;
            if (r4 <= r2) { block = 239; continue; }
          case 206:
            r2 = {};
            r7 = r2;
            r6 = r3;
            r4 = H.spread(r7, r6);
            r5 = r3.state;
            r4 = "running";
            r0 = r5 === r4;
            H.own(r2, "running", r0);
            return r2;
          case 239:
            return r1;
          case 241:
            return r1;
          case 243:
            r2 = {};
            r7 = r2;
            r6 = r3;
            r3 = H.spread(r7, r6);
            r0 = false;
            H.own(r2, "running", r0);
            return r2;
          case 265:
            return r1;
          case 267:
            return r1;
        }
      }
    }, env);
  }

  // F17233 · acceptRunObservation
  function make17233(env) {
    return H.capture(function acceptRunObservation(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = arg2;
            r4 = r1.turn;
            r3 = r2.turn;
            if (!(r4 === r3)) { block = 49; continue; }
            r3 = r1.state;
            if (!r3) { block = 49; continue; }
            r4 = r1.state;
            r3 = "running";
            if (r4 === r3) { block = 49; continue; }
            r3 = r2.running;
            if (r3) { block = 128; continue; }
          case 49:
            r3 = r2.local;
            if (r3) { block = 126; continue; }
            r3 = r1.turn;
            r0 = null;
            if (r3 === r0) { block = 92; continue; }
            r3 = r2.turn;
            if (r3 === r0) { block = 92; continue; }
            r4 = r2.turn;
            r3 = r1.turn;
            if (r4 < r3) { block = 124; continue; }
          case 92:
            r4 = r1.turn;
            r3 = r2.turn;
            if (!(r4 === r3)) { block = 120; continue; }
            r4 = r2.seq;
            r3 = r1.seq;
            if (r4 < r3) { block = 122; continue; }
          case 120:
            return r2;
          case 122:
            return r1;
          case 124:
            return r1;
          case 126:
            return r2;
          case 128:
            return r1;
        }
      }
    }, env);
  }

  // F17234 · withRunObservation
  function make17234(env) {
    return H.capture(function withRunObservation(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = H.scope(env);
      r1 = arg1;
      r3 = arg2;
      r2[0] = r3;
      r4 = r3.turn;
      r0 = null;
      if (!(r4 === r0)) {
        r4 = r3.state;
        if (r4) {
          r5 = r3.turn;
          r2[1] = r5;
          r4 = {turn: null, seq: null, state: null};
          r4.turn = r5;
          r5 = r3.seq;
          r4.seq = r5;
          r5 = r3.state;
          r4.state = r5;
          r5 = r3.startSeq;
          r0 = void 0;
          if (!(!(r5 === r0))) {
            r5 = {};
          } else {
            r6 = {startSeq: null};
            r7 = r3.startSeq;
            r6.startSeq = r7;
            r5 = r6;
          }
          r9 = r4;
          r8 = r5;
          r5 = H.spread(r9, r8);
          r5 = r3.startedAt;
          if (!(!(r5 === r0))) {
            r5 = {};
          } else {
            r6 = {startedAt: null};
            r7 = r3.startedAt;
            r6.startedAt = r7;
            r5 = r6;
          }
          r9 = r4;
          r8 = r5;
          r5 = H.spread(r9, r8);
          r5 = r3.endedAt;
          if (!(!(r5 === r0))) {
            r5 = {};
          } else {
            r6 = {endedAt: null};
            r7 = r3.endedAt;
            r6.endedAt = r7;
            r5 = r6;
          }
          r9 = r4;
          r8 = r5;
          r5 = H.spread(r9, r8);
          r2[2] = r4;
          r3 = r3.startSeq;
          r2[3] = r3;
          r0 = false;
          r2[5] = r0;
          r4 = r1.map;
          r3 = make27696(r2);
          r3 = Reflect.apply(r4, r1, [r3]);
          r0 = r2[5];
          r2 = r1;
          if (r0) {
            r2 = r3;
          }
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F27696
  function make27696(env) {
    return H.capture(function fn27696(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r3 = arg1;
            r4 = r3.turn;
            if (!(typeof r4 === "number")) { block = 28; continue; }
            r4 = r3.turn;
            r5[4] = r4;
          case 28:
            r6 = r3.turnLifecycle;
            r0 = null;
            r2 = r6 == r0;
            r1 = void 0;
            r4 = void 0;
            if (r2) { block = 52; continue; }
            r4 = r6.turn;
          case 52:
            r6 = r5[1];
            if (!(r4 === r6)) { block = 84; continue; }
            r4 = r5[3];
            if (!(r4 == r0)) { block = 84; continue; }
            r4 = r3.turnLifecycle;
            r4 = r4.startSeq;
            r5[3] = r4;
          case 84:
            r7 = r3.pending;
            r4 = !r7;
            if (r7) { block = 239; continue; }
            r7 = r3.turn;
            r7 = r7 === r6;
            if (r7) { block = 181; continue; }
            r8 = r3.turn;
            r8 = r8 === r1;
            if (!r8) { block = 130; continue; }
            r9 = r5[3];
            r8 = r9 !== r1;
          case 130:
            if (!r8) { block = 146; continue; }
            r10 = r3.seq;
            r9 = r5[3];
            r8 = r10 >= r9;
          case 146:
            if (!r8) { block = 178; continue; }
            r10 = r5[0];
            r9 = r10.running;
            if (r9) { block = 175; continue; }
            r11 = r3.seq;
            r10 = r10.seq;
            r9 = r11 <= r10;
          case 175:
            r8 = r9;
          case 178:
            r7 = r8;
          case 181:
            if (r7) { block = 236; continue; }
            r9 = r3.kind;
            r8 = "turn-aborted";
            r0 = r9 === r8;
            if (!r0) { block = 233; continue; }
            r9 = r3.id;
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r10 = r8.concat;
            r8 = "turn-";
            r8 = Reflect.apply(r10, r8, [r6]);
            r0 = r9 === r8;
          case 233:
            r7 = r0;
          case 236:
            r4 = r7;
          case 239:
            if (!r4) { block = 347; continue; }
            r4 = r5[4];
            if (r4 === r1) { block = 254; continue; }
            if (r4 > r6) { block = 347; continue; }
          case 254:
            r7 = r3.turnLifecycle;
            if (!r7) { block = 309; continue; }
            r9 = r7.seq;
            r4 = r5[2];
            r8 = r4.seq;
            if (r9 > r8) { block = 345; continue; }
            r9 = r7.seq;
            r8 = r4.seq;
            if (!(r9 === r8)) { block = 309; continue; }
            r7 = r7.state;
            r4 = r4.state;
            if (r7 === r4) { block = 345; continue; }
          case 309:
            r1 = true;
            r5[5] = r1;
            r4 = {};
            r13 = r4;
            r12 = r3;
            r7 = H.spread(r13, r12);
            H.own(r4, "turn", r6);
            r5 = r5[2];
            H.own(r4, "turnLifecycle", r5);
            return r4;
          case 345:
            return r3;
          case 347:
            return r3;
        }
      }
    }, env);
  }

  return make2522(void 0);
};
