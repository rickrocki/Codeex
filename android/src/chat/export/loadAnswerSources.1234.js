// Metro 1234 · loadAnswerSources
module.exports = function(H) {
  // F1235
  function make1235(env) {
    return H.capture(function module1234(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make9474(scope);
      const fn_loadAnswerSources = make9475(scope);
      scope[9] = fn_loadAnswerSources;
      const fn_answerSourceSeats = make9476(void 0);
      scope[10] = fn_answerSourceSeats;
      scope[11] = make9478(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.answerSourceSeats = fn_answerSourceSeats;
      exports.answerSourcesKey = make9471(void 0);
      exports.createAnswerSourcesContext = make9470(scope);
      exports.fetchSessionAnswerSources = make9477(scope);
      exports.loadAnswerSources = fn_loadAnswerSources;
      exports.peekAnswerSources = make9473(scope);
      exports.subscribeAnswerSources = make9472(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {status: "idle"};
      scope[3] = value5;
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      const global_Map2 = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map2, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[5] = value9;
      const global_Set = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[6] = value11;
      scope[7] = 512;
      return void 0;
    }, env);
  }

  // F9470 · createAnswerSourcesContext
  function make9470(env) {
    return H.capture(function createAnswerSourcesContext(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = arg1;
      r5 = arg3;
      r1 = {api: null, sessionId: null, identity: null};
      r1.api = r2;
      r4 = arg2;
      r1.sessionId = r4;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.identitySegment;
      r2 = r2.session;
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.identity = r2;
      if (!(r5)) {
        r2 = {};
      } else {
        r3 = {subagentAddress: null};
        r4 = {parentSessionId: null, mode: null};
        r6 = r5.parentSessionId;
        r4.parentSessionId = r6;
        r5 = r5.mode;
        r4.mode = r5;
        r3.subagentAddress = r4;
        r2 = r3;
      }
      r8 = r1;
      r7 = r2;
      r2 = H.spread(r8, r7);
      return r1;
    }, env);
  }

  // F9471 · answerSourcesKey
  function make9471(env) {
    return H.capture(function answerSourcesKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("JSON");
      r3 = r4.stringify;
      r6 = r5.identity;
      r2 = [];
      r2[0] = r6;
      r6 = r5.sessionId;
      r2[1] = r6;
      r8 = r5.subagentAddress;
      r0 = null;
      r1 = r8 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8.parentSessionId;
      }
      if (!(!(r7 == r0))) {
        r7 = "";
      }
      r2[2] = r7;
      r5 = r5.subagentAddress;
      r1 = r5 == r0;
      r6 = void 0;
      if (!(r1)) {
        r6 = r5.mode;
      }
      if (!(!(r6 == r0))) {
        r6 = "";
      }
      r5 = arg2;
      r2[3] = r6;
      r2[4] = r5;
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F9472 · subscribeAnswerSources
  function make9472(env) {
    return H.capture(function subscribeAnswerSources(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[6];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make22006(scope);
    }, env);
  }

  // F9473 · peekAnswerSources
  function make9473(env) {
    return H.capture(function peekAnswerSources(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r8 = arg1;
      r5 = r3[4];
      r4 = r5.get;
      r2 = globalThis;
      r7 = H.globalValue("JSON");
      r6 = r7.stringify;
      r9 = r8.identity;
      r2 = [];
      r2[0] = r9;
      r9 = r8.sessionId;
      r2[1] = r9;
      r11 = r8.subagentAddress;
      r0 = null;
      r1 = r11 == r0;
      r10 = void 0;
      if (!(r1)) {
        r10 = r11.parentSessionId;
      }
      if (!(!(r10 == r0))) {
        r10 = "";
      }
      r2[2] = r10;
      r8 = r8.subagentAddress;
      r1 = r8 == r0;
      r9 = void 0;
      if (!(r1)) {
        r9 = r8.mode;
      }
      if (!(!(r9 == r0))) {
        r9 = "";
      }
      r8 = arg2;
      r2[3] = r9;
      r2[4] = r8;
      r2 = Reflect.apply(r6, r7, [r2]);
      r2 = Reflect.apply(r4, r5, [r2]);
      if (!(!(r2 == r0))) {
        r2 = r3[3];
      }
      return r2;
    }, env);
  }

  // F9474 · publish
  function make9474(env) {
    return H.capture(function publish(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r5 = arg1;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = r1[4];
              r8 = r2;
              r3 = r2.delete;
              r3 = Reflect.apply(r3, r2, [r5]);
              r4 = r2.set;
              r3 = arg2;
              r3 = Reflect.apply(r4, r2, [r5, r3]);
              r4 = r2;
              r3 = H.begin(r4);
              r2 = "loading";
            case 53:
              handler = -1;
              r9 = r4;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r9 = r3;
              if (r9 === r0) { block = 215; continue; }
              handler = 208;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r0;
              r11 = void 0;
              if (r10) { block = 98; continue; }
              r11 = r13;
            case 98:
              handler = 208;
              r7 = r11;
              r11 = void 0;
              if (r10) { block = 131; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r0;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 131; continue; }
              r11 = r13;
              r10 = r12;
            case 131:
              handler = 208;
              r6 = r11;
              if (r10) { block = 140; continue; }
              H.close(r9, false);
            case 140:
              handler = 208;
              r9 = r1[4];
              r8 = r9;
              r10 = r9.size;
              r9 = r1[7];
              if (r10 <= r9) { block = 200; continue; }
              r9 = r6;
              r9 = r9.status;
              if (r9 === r2) { block = 195; continue; }
              r9 = r7;
              if (r9 === r5) { block = 195; continue; }
              r11 = r8;
              r10 = r11.delete;
              r9 = r7;
              r9 = Reflect.apply(r10, r11, [r9]);
            case 195:
              handler = 208;
              block = 53; continue;
            case 200:
              handler = -1;
              r2 = r3;
              H.close(r2, false);
              block = 215; continue;
            case 208:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 215:
              handler = -1;
              r3 = r1[6];
              r1 = r3;
              r2 = H.begin(r1);
            case 225:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 252; continue; }
              handler = 245;
              r3 = Reflect.apply(r3, r0, []);
              block = 225; continue;
            case 245:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 252:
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

  // F9475 · loadAnswerSources
  function make9475(env) {
    return H.capture(function loadAnswerSources(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = H.scope(env);
      r7 = arg1;
      r6[0] = r7;
      r9 = arg2;
      r6[1] = r9;
      r3 = r7.sessionId;
      r5 = globalThis;
      if (!(r3)) {
        r8 = H.globalValue("Promise");
        r4 = r8.resolve;
        r3 = [];
        r3 = Reflect.apply(r4, r8, [r3]);
        return r3;
      }
      r8 = H.globalValue("JSON");
      r4 = r8.stringify;
      r10 = r7.identity;
      r3 = [];
      r3[0] = r10;
      r10 = r7.sessionId;
      r3[1] = r10;
      r11 = r7.subagentAddress;
      r1 = null;
      r2 = r11 == r1;
      r0 = void 0;
      r10 = void 0;
      if (!(r2)) {
        r10 = r11.parentSessionId;
      }
      if (!(!(r10 == r1))) {
        r10 = "";
      }
      r3[2] = r10;
      r7 = r7.subagentAddress;
      r2 = r7 == r1;
      r10 = void 0;
      if (!(r2)) {
        r10 = r7.mode;
      }
      if (!(!(r10 == r1))) {
        r10 = "";
      }
      r7 = env;
      r3[3] = r10;
      r3[4] = r9;
      r9 = Reflect.apply(r4, r8, [r3]);
      r6[2] = r9;
      r8 = r7[5];
      r3 = r8.get;
      r3 = Reflect.apply(r3, r8, [r9]);
      if (!(r3)) {
        r10 = r7[4];
        r4 = r10.get;
        r4 = Reflect.apply(r4, r10, [r9]);
        r1 = r4 == r1;
        r11 = void 0;
        if (!(r1)) {
          r11 = r4.status;
        }
        r10 = "ready";
        if (!(r11 === r10)) {
          r11 = r7[8];
          r10 = {status: "loading"};
          r1 = Reflect.apply(r11, r0, [r9, r10]);
          r7 = r7[2];
          r7 = r7.default;
          r6 = make22007(r6);
          r6 = Reflect.apply(r7, r0, [r6]);
          r6 = Reflect.apply(r6, r0, []);
          r7 = r8.set;
          r7 = Reflect.apply(r7, r8, [r9, r6]);
          return r6;
        }
        r6 = H.globalValue("Promise");
        r5 = r6.resolve;
        r4 = r4.sources;
        r4 = Reflect.apply(r5, r6, [r4]);
        return r4;
      }
      return r3;
    }, env);
  }

  // F9476 · answerSourceSeats
  function make9476(env) {
    return H.capture(function answerSourceSeats(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r13 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r4 = arg1;
              r2 = H.begin(r4);
              r3 = null;
              r1 = "assistant";
            case 41:
              handler = -1;
              r8 = r4;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r5) { block = 257; continue; }
              handler = 250;
              r7 = r8;
              r8 = r8.pending;
              if (r8) { block = 245; continue; }
              r8 = r7;
              r8 = r8.kind;
              if (r8) { block = 245; continue; }
              r8 = r7;
              r8 = r8.role;
              if (!(r8 === r1)) { block = 245; continue; }
              r8 = r7;
              r8 = r8.turn;
              if (!(typeof r8 === "number")) { block = 245; continue; }
              r8 = r7;
              r10 = r8.text;
              r9 = r10 == r3;
              r8 = void 0;
              if (r9) { block = 143; continue; }
              r9 = r10.trim;
              r8 = Reflect.apply(r9, r10, []);
            case 143:
              handler = 250;
              if (r8) { block = 177; continue; }
              r8 = r7;
              r9 = r8.images;
              r10 = r9 == r3;
              r8 = void 0;
              if (r10) { block = 169; continue; }
              r8 = r9.length;
            case 169:
              handler = 250;
              if (r8) { block = 177; continue; }
              block = 41; continue;
            case 177:
              handler = 250;
              r9 = r0.get;
              r8 = r7;
              r8 = r8.turn;
              r8 = Reflect.apply(r9, r0, [r8]);
              r6 = r8;
              if (!r8) { block = 221; continue; }
              r8 = r7;
              r9 = r8.seq;
              r8 = r6;
              r8 = r8.seq;
              if (!(r9 >= r8)) { block = 240; continue; }
            case 221:
              handler = 250;
              r10 = r0.set;
              r9 = r7;
              r8 = r9.turn;
              r8 = Reflect.apply(r10, r0, [r8, r9]);
            case 240:
              handler = 250;
              block = 41; continue;
            case 245:
              handler = 250;
              block = 41; continue;
            case 250:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 257:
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

  // F9477 · fetchSessionAnswerSources
  function make9477(env) {
    return H.capture(function fetchSessionAnswerSources(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F9478 · _fetchSessionAnswerSources
  function make9478(env) {
    return H.capture(function _fetchSessionAnswerSources() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22008(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F22006
  function make22006(env) {
    return H.capture(function fn22006() {
      const get_p = env.p;
      const value = get_p[6];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F22007
  function make22007(env) {
    return H.capture(function fn22007() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31426(scope));
    }, env);
  }

  // F22008
  function make22008(env) {
    return H.capture(function fn22008(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[14] = 0;
      scope[15] = 0;
      scope[12] = 0;
      const value2 = H.generator(make31427(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F31426 · ?anon_0_
  function make31426(env) {
    return H.capture(function fn31426() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 649; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              r8 = "answer sources turn unavailable";
              if (r13 === r7) { block = 615; continue; }
            case 57:
              handler = 567;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 441; continue; }
              if (r5 === r13) { block = 402; continue; }
              if (r4 === r13) { block = 345; continue; }
              if (r3 === r5) { block = 336; continue; }
              if (r3 === r4) { block = 287; continue; }
              r14 = r1[0];
              r13 = r1[1];
              r14[0] = r0;
              r14 = r14[0];
              r14 = r14.turn;
              r13 = r13[1];
              if (!(r14 === r13)) { block = 261; continue; }
              r13 = r1[0];
              r14 = r1[1];
              r15 = r13[0];
              r17 = r15.sources;
              r16 = r17.map;
              r15 = make36365(r10);
              r15 = Reflect.apply(r16, r17, [r15]);
              r13[1] = r15;
              r15 = r14.p;
              r16 = r15[8];
              r15 = r14[2];
              r14 = {status: "ready", sources: null};
              r17 = r13[1];
              r14.sources = r17;
              r14 = Reflect.apply(r16, r10, [r15, r14]);
              r14 = r13[1];
              r1[3] = r12;
              r13 = r1[1];
              r15 = r13.p;
              r16 = r15[5];
              r15 = r16.delete;
              r13 = r13[2];
              r13 = Reflect.apply(r15, r16, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 261:
              handler = 567;
              r13 = H.globalValue("Error");
              r14 = void 0;
              r21 = r14;
              r20 = r8;
              r13 = Reflect.construct(r13, [r20]);
              r13 = H.isObject(r13) ? r13 : r14;
              throw r13;
            case 287:
              handler = 567;
              r1[3] = r12;
              r13 = r1[1];
              r14 = r13.p;
              r15 = r14[5];
              r14 = r15.delete;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r15, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 336:
              handler = 567;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 345:
              handler = 567;
              r13 = r1[0];
              r14 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r5;
              r13[2] = r15;
              r15 = r14.p;
              r16 = r15[8];
              r15 = r14[2];
              r14 = {status: "failed"};
              r14 = Reflect.apply(r16, r10, [r15, r14]);
              r13 = r13[2];
              throw r13;
            case 402:
              handler = 567;
              r14 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r15 = r14.p;
              r16 = r15[5];
              r15 = r16.delete;
              r14 = r14[2];
              r14 = Reflect.apply(r15, r16, [r14]);
              throw r13;
            case 441:
              handler = 567;
              if (r3 === r5) { block = 558; continue; }
              if (r3 === r4) { block = 539; continue; }
              r1[1] = r11;
              r13 = H.scope(null);
              r1[0] = r13;
              r13[0] = r10;
              r13[1] = r10;
              r1[3] = r4;
              r13 = r11[0];
              r17 = r13.api;
              r16 = r17.sessionAnswerSources;
              r15 = r13.sessionId;
              r14 = r11[1];
              r13 = r13.subagentAddress;
              r14 = Reflect.apply(r16, r17, [r15, r14, r13]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 539:
              handler = 567;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 558:
              handler = 567;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 567:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 606; continue; }
              if (r5 === r13) { block = 597; continue; }
              r1[4] = r4;
              block = 57; continue;
            case 597:
              handler = -1;
              r1[4] = r5;
              block = 57; continue;
            case 606:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 615:
              handler = -1;
              if (r3 === r5) { block = 647; continue; }
              if (r3 === r4) { block = 635; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 635:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 647:
              handler = -1;
              throw r0;
            case 649:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31427 · ?anon_0_
  function make31427(env) {
    return H.capture(function fn31427(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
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
              if (r0 === r4) { block = 889; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = env.p;
              r9 = 4;
              r8 = globalThis;
              if (r13 === r7) { block = 855; continue; }
            case 54:
              handler = 807;
              r2 = r4;
              r1[15] = r4;
              r13 = r1[14];
              if (r12 === r13) { block = 677; continue; }
              if (r5 === r13) { block = 207; continue; }
              if (r4 === r13) { block = 187; continue; }
              if (r7 === r13) { block = 158; continue; }
              if (r3 === r5) { block = 149; continue; }
              if (r3 === r4) { block = 119; continue; }
              r15 = r1[7];
              r14 = r1[8];
              r13 = r1[9];
              r13 = Reflect.apply(r14, r13, [r15, r0]);
              r1[12] = r5;
              block = 178; continue;
            case 119:
              handler = 807;
              r1[12] = r12;
              r13 = r1[3];
              H.close(r13, false);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 149:
              handler = 807;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 158:
              handler = 807;
              r14 = r1[10];
              r1[12] = r5;
              r13 = r14[5];
              r13 = r13 + r5;
              r14[5] = r13;
            case 178:
              handler = 807;
              r1[12] = r12;
              block = 321; continue;
            case 187:
              handler = 807;
              r13 = r1[13];
              r6 = r13;
              r1[12] = r12;
              r14 = r1[3];
              H.close(r14, true);
              throw r13;
            case 207:
              handler = 807;
              if (r3 === r5) { block = 668; continue; }
              if (r3 === r4) { block = 649; continue; }
              r13 = r1[10];
              r14 = r1[11];
              r15 = H.globalValue("Map");
              r16 = void 0;
              r20 = r16;
              r15 = Reflect.construct(r15, []);
              r15 = H.isObject(r15) ? r15 : r16;
              r13[3] = r15;
              r15 = r14[10];
              r14 = r13[0];
              r14 = Reflect.apply(r15, r11, [r14]);
              r13[4] = r14;
              r16 = r13[0];
              r15 = r16.filter;
              r14 = make36367(r11);
              r14 = Reflect.apply(r15, r16, [r14]);
              r14 = r14.length;
              r13[5] = r14;
              r13 = r13[4];
              r1[4] = r13;
              r14 = r13;
              r13 = H.begin(r14);
              r1[4] = r14;
              r1[3] = r13;
            case 321:
              handler = 807;
              r14 = r1[4];
              r13 = r1[3];
              step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
              r1[3] = r13;
              if (r13 === r11) { block = 604; continue; }
              r1[12] = r5;
              r1[5] = r14;
              r13 = r14;
              r15 = H.begin(r13);
              r1[5] = r13;
              r1[6] = r11;
              r14 = r15;
              step = H.next(r14); if (step) { r13 = step.value; } else { r14 = r13 = void 0; };
              r17 = r14;
              r14 = r17 === r11;
              if (r14) { block = 387; continue; }
              r1[6] = r13;
            case 387:
              handler = 807;
              r15 = r1[10];
              r13 = r1[6];
              r15[6] = r13;
              r1[6] = r11;
              r13 = r17;
              if (r14) { block = 443; continue; }
              r16 = r1[5];
              r15 = r17;
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r16 = r15 === r11;
              r14 = r16;
              r13 = r15;
              if (r16) { block = 443; continue; }
              r1[6] = r17;
              r14 = r16;
              r13 = r15;
            case 443:
              handler = 807;
              r16 = r1[10];
              r15 = r1[6];
              r16[7] = r15;
              if (r14) { block = 461; continue; }
              H.close(r13, false);
            case 461:
              handler = 807;
              r13 = r1[10];
              r13 = r13[2];
              r13 = Reflect.apply(r13, r11, []);
              if (r13) { block = 489; continue; }
              r1[12] = r12;
              r13 = r1[3];
              H.close(r13, false);
              block = 604; continue;
            case 489:
              handler = 807;
              r13 = r1[10];
              r14 = r13[1];
              if (r14) { block = 521; continue; }
              r14 = r13[5];
              r14 = r14 + r5;
              r13[5] = r14;
              r1[12] = r12;
              block = 321; continue;
            case 521:
              handler = 807;
              r14 = r1[11];
              r1[12] = r4;
              r15 = r13[3];
              r1[9] = r15;
              r15 = r15.set;
              r1[8] = r15;
              r15 = r13[7];
              r15 = r15.id;
              r1[7] = r15;
              r15 = r14[9];
              r14 = r13[1];
              r13 = r13[6];
              r14 = Reflect.apply(r15, r11, [r14, r13]);
              r1[14] = r9;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 604:
              handler = 807;
              r13 = r1[10];
              r14 = {byMessageId: null, missingTurns: null};
              r15 = r13[3];
              r14.byMessageId = r15;
              r13 = r13[5];
              r14.missingTurns = r13;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 649:
              handler = 807;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 668:
              handler = 807;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 677:
              handler = 807;
              if (r3 === r5) { block = 798; continue; }
              if (r3 === r4) { block = 779; continue; }
              r1[11] = r10;
              r13 = H.scope(null);
              r1[10] = r13;
              r13[2] = r11;
              r14 = r1[0];
              r13[0] = r14;
              r14 = r1[1];
              r13[1] = r14;
              r14 = r1[2];
              if (!(r14 === r11)) { block = 732; continue; }
              r14 = make36366(r11);
            case 732:
              handler = 807;
              r13[2] = r14;
              r13[3] = r11;
              r13[4] = r11;
              r13[5] = r11;
              r13[6] = r11;
              r13[7] = r11;
              r1[14] = r5;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r13 = {value: void 0, done: false};
              return r13;
            case 779:
              handler = 807;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 798:
              handler = 807;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 807:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[13] = r13;
              r13 = r1[12];
              if (r12 === r13) { block = 846; continue; }
              if (r5 === r13) { block = 837; continue; }
              r1[14] = r7;
              block = 54; continue;
            case 837:
              handler = -1;
              r1[14] = r4;
              block = 54; continue;
            case 846:
              handler = -1;
              r2 = r7;
              r1[15] = r7;
              throw r6;
            case 855:
              handler = -1;
              if (r3 === r5) { block = 887; continue; }
              if (r3 === r4) { block = 875; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 875:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 887:
              handler = -1;
              throw r0;
            case 889:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[15] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36365
  function make36365(env) {
    return H.capture(function fn36365(arg1) {
      const value = {};
      H.spread(value, arg1);
      return value;
    }, env);
  }

  // F36366 · isActive
  function make36366(env) {
    return H.capture(function isActive() {
      return true;
    }, env);
  }

  // F36367
  function make36367(env) {
    return H.capture(function fn36367(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r4 = r3.pending;
      r2 = !r4;
      if (!(r4)) {
        r4 = r3.kind;
        r2 = !r4;
      }
      if (r2) {
        r5 = r3.role;
        r4 = "assistant";
        r2 = r5 === r4;
      }
      if (r2) {
        r7 = r3.text;
        r0 = null;
        r1 = r7 == r0;
        r4 = void 0;
        if (!(r1)) {
          r6 = r7.trim;
          r4 = Reflect.apply(r6, r7, []);
        }
        if (!(r4)) {
          r6 = r3.images;
          r0 = r6 == r0;
          r5 = void 0;
          if (!(r0)) {
            r5 = r6.length;
          }
          r4 = r5;
        }
        r2 = r4;
      }
      if (r2) {
        r3 = r3.turn;
        r2 = !(typeof r3 === "number");
      }
      return r2;
    }, env);
  }

  return make1235(void 0);
};
