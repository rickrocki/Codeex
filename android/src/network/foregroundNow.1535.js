// Metro 1535 · foregroundNow
module.exports = function(H) {
  // F1536
  function make1536(env) {
    return H.capture(function module1535(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make11146(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.STREAM_STALLED_MS = void 0;
      exports.foregroundNow = make11145(scope);
      exports.isProgressFrame = make11144(scope);
      exports.noteForegroundChange = make11155(scope);
      exports.noteHistoryStale = make11153(scope);
      exports.noteStreamActivity = make11150(scope);
      exports.noteStreamFrame = make11149(scope);
      exports.noteStreamUnconfirmed = make11152(scope);
      exports.noteTurnStarted = make11151(scope);
      exports.requestStreamReconnect = make11158(scope);
      exports.resetForegroundOffset = make11156(scope);
      exports.resetStreamStatus = make11154(scope);
      exports.setStreamReconnectHandler = make11157(scope);
      exports.streamStatusOf = make11147(scope);
      exports.subscribeStreamStatus = make11148(scope);
      exports.STREAM_STALLED_MS = 18000;
      const global_Set = H.globalValue("Set");
      const value2 = ["turn/start", "turn/end", "step/start", "step/end", "assistant/chunk", "assistant/message", "tool/call", "tool/result", "block/start", "block/end", "compaction/start", "compaction/end", "session/live-steps", "session/resync-required", "user/message"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[2] = value4;
      const value5 = {lastFrameAt: 0, turnStartedAt: 0, unconfirmed: false, historyStale: false};
      scope[3] = value5;
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      const global_Map2 = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map2, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[5] = value9;
      const global_Map3 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map3, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[6] = value11;
      scope[7] = 1000;
      scope[8] = 0;
      scope[9] = 0;
      return void 0;
    }, env);
  }

  // F11144 · isProgressFrame
  function make11144(env) {
    return H.capture(function isProgressFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r1 = env;
        r2 = r1[2];
        r1 = r2.has;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F11145 · foregroundNow
  function make11145(env) {
    return H.capture(function foregroundNow() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arguments[0];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r2 = globalThis;
        r4 = H.globalValue("Date");
        r2 = r4.now;
        r3 = Reflect.apply(r2, r4, []);
      }
      r2 = env;
      r2 = r2[9];
      r0 = r3 - r2;
      return r0;
    }, env);
  }

  // F11146 · emit
  function make11146(env) {
    return H.capture(function emit(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[5];
              r1 = r2.get;
              r0 = arg1;
              r0 = Reflect.apply(r1, r2, [r0]);
              if (r0) { block = 27; continue; }
              r1 = void 0;
              return r1;
            case 27:
              handler = -1;
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 35:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 62; continue; }
              handler = 55;
              r3 = Reflect.apply(r3, r0, []);
              block = 35; continue;
            case 55:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 62:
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

  // F11147 · streamStatusOf
  function make11147(env) {
    return H.capture(function streamStatusOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r8 = arg1;
      r4 = r2[4];
      r3 = r4.get;
      if (!(r8)) {
        r8 = "";
      }
      r7 = arg2;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r6 = r1.concat;
      r5 = ":";
      r1 = "";
      r1 = Reflect.apply(r6, r1, [r8, r5, r7]);
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[3];
      }
      return r1;
    }, env);
  }

  // F11148 · subscribeStreamStatus
  function make11148(env) {
    return H.capture(function subscribeStreamStatus(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r0 = H.scope(env);
      r8 = arg1;
      r3 = arg3;
      r0[0] = r3;
      if (!(r8)) {
        r8 = "";
      }
      r2 = env;
      r7 = arg2;
      r1 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r6 = r4.concat;
      r5 = ":";
      r4 = "";
      r6 = Reflect.apply(r6, r4, [r8, r5, r7]);
      r0[1] = r6;
      r5 = r2[5];
      r2 = r5.get;
      r2 = Reflect.apply(r2, r5, [r6]);
      r0[2] = r2;
      if (!(r2)) {
        r1 = H.globalValue("Set");
        r4 = void 0;
        r12 = r4;
        r1 = Reflect.construct(r1, []);
        r1 = H.isObject(r1) ? r1 : r4;
        r0[2] = r1;
        r4 = r5.set;
        r4 = Reflect.apply(r4, r5, [r6, r1]);
        r2 = r1;
      }
      r1 = r2.add;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = make22980(r0);
      return r0;
    }, env);
  }

  // F11149 · noteStreamFrame
  function make11149(env) {
    return H.capture(function noteStreamFrame(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r8 = arguments[3];
            r1 = void 0;
            if (!(r8 === r1)) { block = 37; continue; }
            r4 = globalThis;
            r5 = H.globalValue("Date");
            r4 = r5.now;
            r5 = Reflect.apply(r4, r5, []);
            r4 = r3[9];
            r8 = r5 - r4;
          case 37:
            r7 = arg3;
            if (!r7) { block = 54; continue; }
            r5 = r7;
            if (typeof r5 === "object") { block = 76; continue; }
          case 54:
            r4 = void 0;
            if (r7 === r4) { block = 73; continue; }
            r6 = {type: null};
            r6.type = r7;
            r4 = r6;
          case 73:
            r5 = r4;
          case 76:
            if (!r5) { block = 147; continue; }
            r9 = r5.type;
            r4 = typeof r9 === "string";
            if (!(typeof r9 === "string")) { block = 111; continue; }
            r7 = r3[2];
            r6 = r7.has;
            r4 = Reflect.apply(r6, r7, [r9]);
          case 111:
            if (!r4) { block = 145; continue; }
            r6 = r3[0];
            r4 = r3[1];
            r4 = r4[0];
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.isExecutionProgress;
            r4 = Reflect.apply(r4, r1, [r5]);
            if (r4) { block = 147; continue; }
          case 145:
            return r1;
          case 147:
            r9 = arg1;
            if (r9) { block = 157; continue; }
            r9 = "";
          case 157:
            r7 = arg2;
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r5 = ":";
            r4 = "";
            r4 = Reflect.apply(r6, r4, [r9, r5, r7]);
            r7 = r3[4];
            r5 = r7.get;
            r9 = Reflect.apply(r5, r7, [r4]);
            r2 = null;
            if (!(r9 == r2)) { block = 212; continue; }
            r9 = r3[3];
          case 212:
            r5 = r9.lastFrameAt;
            r0 = 0;
            if (!(r5 > r0)) { block = 252; continue; }
            r5 = r9.lastFrameAt;
            r5 = r8 - r5;
            r2 = r3[7];
            if (!(r5 < r2)) { block = 252; continue; }
            r5 = r9.lastFrameAt;
            if (r8 >= r5) { block = 292; continue; }
          case 252:
            r6 = r7.set;
            r5 = {};
            r12 = r5;
            r11 = r9;
            r9 = H.spread(r12, r11);
            H.own(r5, "lastFrameAt", r8);
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r3 = r3[10];
            r2 = Reflect.apply(r3, r1, [r4]);
            return r1;
          case 292:
            return r1;
        }
      }
    }, env);
  }

  // F11150 · noteStreamActivity
  function make11150(env) {
    return H.capture(function noteStreamActivity(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r8 = arguments[2];
            r2 = void 0;
            if (!(r8 === r2)) { block = 37; continue; }
            r4 = globalThis;
            r5 = H.globalValue("Date");
            r4 = r5.now;
            r5 = Reflect.apply(r4, r5, []);
            r4 = r3[9];
            r8 = r5 - r4;
          case 37:
            r9 = arg1;
            if (r9) { block = 47; continue; }
            r9 = "";
          case 47:
            r7 = arg2;
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r5 = ":";
            r4 = "";
            r4 = Reflect.apply(r6, r4, [r9, r5, r7]);
            r7 = r3[4];
            r5 = r7.get;
            r9 = Reflect.apply(r5, r7, [r4]);
            r1 = null;
            if (!(r9 == r1)) { block = 102; continue; }
            r9 = r3[3];
          case 102:
            r5 = r9.lastFrameAt;
            r0 = 0;
            if (!(r5 > r0)) { block = 142; continue; }
            r5 = r9.lastFrameAt;
            r5 = r8 - r5;
            r1 = r3[7];
            if (!(r5 < r1)) { block = 142; continue; }
            r5 = r9.lastFrameAt;
            if (r8 >= r5) { block = 182; continue; }
          case 142:
            r6 = r7.set;
            r5 = {};
            r12 = r5;
            r11 = r9;
            r9 = H.spread(r12, r11);
            H.own(r5, "lastFrameAt", r8);
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r3 = r3[10];
            r1 = Reflect.apply(r3, r2, [r4]);
            return r2;
          case 182:
            return r2;
        }
      }
    }, env);
  }

  // F11151 · noteTurnStarted
  function make11151(env) {
    return H.capture(function noteTurnStarted(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r8 = arguments[2];
      r2 = void 0;
      if (!(!(r8 === r2))) {
        r4 = globalThis;
        r5 = H.globalValue("Date");
        r4 = r5.now;
        r5 = Reflect.apply(r4, r5, []);
        r4 = r3[9];
        r8 = r5 - r4;
      }
      r9 = arg1;
      if (!(r9)) {
        r9 = "";
      }
      r7 = arg2;
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r6 = r4.concat;
      r5 = ":";
      r4 = "";
      r4 = Reflect.apply(r6, r4, [r9, r5, r7]);
      r7 = r3[4];
      r5 = r7.get;
      r9 = Reflect.apply(r5, r7, [r4]);
      r1 = null;
      if (!(!(r9 == r1))) {
        r9 = r3[3];
      }
      r6 = r7.set;
      r5 = {};
      r12 = r5;
      r11 = r9;
      r9 = H.spread(r12, r11);
      H.own(r5, "turnStartedAt", r8);
      // The board counts time spent in the background too.
      H.own(r5, "turnWallTime", r8 + r3[9]);
      H.own(r5, "lastFrameAt", r8);
      r5 = Reflect.apply(r6, r7, [r4, r5]);
      r3 = r3[10];
      r1 = Reflect.apply(r3, r2, [r4]);
      return r2;
    }, env);
  }

  // F11152 · noteStreamUnconfirmed
  function make11152(env) {
    return H.capture(function noteStreamUnconfirmed(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = arg1;
      if (!(r7)) {
        r7 = "";
      }
      r2 = env;
      r6 = arg2;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = ":";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r7, r4, r6]);
      r6 = r2[4];
      r4 = r6.get;
      r8 = Reflect.apply(r4, r6, [r3]);
      r0 = null;
      if (!(!(r8 == r0))) {
        r8 = r2[3];
      }
      r7 = arg3;
      r4 = r8.unconfirmed;
      if (!(r4 === r7)) {
        r5 = r6.set;
        r4 = {};
        r11 = r4;
        r10 = r8;
        r8 = H.spread(r11, r10);
        H.own(r4, "unconfirmed", r7);
        r4 = Reflect.apply(r5, r6, [r3, r4]);
        r2 = r2[10];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11153 · noteHistoryStale
  function make11153(env) {
    return H.capture(function noteHistoryStale(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = arg1;
      if (!(r7)) {
        r7 = "";
      }
      r2 = env;
      r6 = arg2;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = ":";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r7, r4, r6]);
      r6 = r2[4];
      r4 = r6.get;
      r8 = Reflect.apply(r4, r6, [r3]);
      r0 = null;
      if (!(!(r8 == r0))) {
        r8 = r2[3];
      }
      r7 = arg3;
      r4 = r8.historyStale;
      if (!(r4 === r7)) {
        r5 = r6.set;
        r4 = {};
        r11 = r4;
        r10 = r8;
        r8 = H.spread(r11, r10);
        H.own(r4, "historyStale", r7);
        r4 = Reflect.apply(r5, r6, [r3, r4]);
        r2 = r2[10];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11154 · resetStreamStatus
  function make11154(env) {
    return H.capture(function resetStreamStatus(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      if (!(r7)) {
        r7 = "";
      }
      r2 = env;
      r6 = arg2;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = ":";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r7, r4, r6]);
      r5 = r2[4];
      r4 = r5.delete;
      r4 = Reflect.apply(r4, r5, [r3]);
      r2 = r2[10];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r3]);
      return r0;
    }, env);
  }

  // F11155 · noteForegroundChange
  function make11155(env) {
    return H.capture(function noteForegroundChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arguments[1];
              r0 = void 0;
              if (!(r6 === r0)) { block = 26; continue; }
              r1 = globalThis;
              r2 = H.globalValue("Date");
              r1 = r2.now;
              r6 = Reflect.apply(r1, r2, []);
            case 26:
              handler = -1;
              r3 = env;
              r4 = arg1;
              r2 = r3[8];
              r1 = 0;
              if (r4) { block = 51; continue; }
              if (!(r2 === r1)) { block = 49; continue; }
              r3[8] = r6;
            case 49:
              handler = -1;
              return r0;
            case 51:
              handler = -1;
              if (r2 === r1) { block = 151; continue; }
              r2 = globalThis;
              r5 = H.globalValue("Math");
              r4 = r5.max;
              r2 = r3[8];
              r2 = r6 - r2;
              r2 = Reflect.apply(r4, r5, [r1, r2]);
              r3[8] = r1;
              r1 = r3[9];
              r1 = r1 + r2;
              r3[9] = r1;
              r2 = r3[5];
              r1 = r2.keys;
              r4 = Reflect.apply(r1, r2, []);
              r1 = r4;
              r2 = H.begin(r1);
            case 117:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 149; continue; }
              handler = 142;
              r4 = r3[10];
              r4 = Reflect.apply(r4, r0, [r5]);
              block = 117; continue;
            case 142:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 149:
              handler = -1;
              return r0;
            case 151:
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

  // F11156 · resetForegroundOffset
  function make11156(env) {
    return H.capture(function resetForegroundOffset() {
      env[8] = 0;
      env[9] = 0;
      return void 0;
    }, env);
  }

  // F11157 · setStreamReconnectHandler
  function make11157(env) {
    return H.capture(function setStreamReconnectHandler(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      if (!(r7)) {
        r7 = "";
      }
      r1 = env;
      r6 = arg2;
      r4 = arg3;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r3 = ":";
      r2 = "";
      r3 = Reflect.apply(r5, r2, [r7, r3, r6]);
      r2 = r1[6];
      if (!(r4)) {
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r3]);
      } else {
        r1 = r2.set;
        r1 = Reflect.apply(r1, r2, [r3, r4]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11158 · requestStreamReconnect
  function make11158(env) {
    return H.capture(function requestStreamReconnect(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      r1 = env;
      r3 = r1[6];
      r2 = r3.get;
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
      r0 = null;
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22980
  function make22980(env) {
    return H.capture(function fn22980() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      r1 = null;
      if (!(r3 == r1)) {
        r5 = r3.delete;
        r4 = r2[0];
        r4 = Reflect.apply(r5, r3, [r4]);
      }
      if (r3) {
        r3 = r3.size;
        r0 = 0;
        if (!(!(r3 === r0))) {
          r3 = env.p;
          r4 = r3[5];
          r3 = r4.delete;
          r2 = r2[1];
          r2 = Reflect.apply(r3, r4, [r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make1536(void 0);
};
