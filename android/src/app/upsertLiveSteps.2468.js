// Metro 2468 · upsertLiveSteps
module.exports = function(H) {
  // F2469
  function make2469(env) {
    return H.capture(function module2468(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make17008(void 0);
      scope[3] = make17009(void 0);
      scope[4] = make17010(scope);
      scope[5] = make17012(void 0);
      const fn_upsertLiveSteps = make17013(scope);
      scope[6] = fn_upsertLiveSteps;
      scope[11] = make17014(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyLiveSteps = make17017(scope);
      exports.liveStepsFromFrame = make17011(scope);
      exports.liveStepsSnapshot = make17015(scope);
      exports.resetLiveSteps = make17018(scope);
      exports.subscribeLiveSteps = make17016(scope);
      exports.upsertLiveSteps = fn_upsertLiveSteps;
      const global_Set = H.globalValue("Set");
      const value2 = ["think", "tool"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[0] = value4;
      const global_Set2 = H.globalValue("Set");
      const value5 = ["running", "ok", "error", "stopped"];
      const value6 = Reflect.construct(global_Set2, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[1] = value7;
      scope[7] = 4;
      const value8 = [];
      scope[8] = value8;
      const global_Map = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[9] = value10;
      const global_Set3 = H.globalValue("Set");
      const value11 = Reflect.construct(global_Set3, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[10] = value12;
      return void 0;
    }, env);
  }

  // F17008 · text
  function make17008(env) {
    return H.capture(function text(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = void 0;
      if (!(!(typeof r2 === "string"))) {
        r3 = "";
        r1 = void 0;
        if (!(r2 === r3)) {
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F17009 · position
  function make17009(env) {
    return H.capture(function position(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = void 0;
      if (!(!(typeof r2 === "number"))) {
        r3 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.isSafeInteger;
        r3 = Reflect.apply(r3, r4, [r2]);
        r1 = void 0;
        if (r3) {
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F17010 · normalizeSubSteps
  function make17010(env) {
    return H.capture(function normalizeSubSteps(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r2 = arg1;
              r0 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = globalThis;
              r3 = H.globalValue("Array");
              r1 = r3.isArray;
              r1 = Reflect.apply(r1, r3, [r2]);
              if (r1) { block = 39; continue; }
              return r0;
            case 39:
              handler = -1;
              r1 = [];
              r4 = r2;
              r3 = H.begin(r4);
              r2 = "";
            case 53:
              handler = -1;
              r11 = r4;
              step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
              r12 = r3;
              if (r12 === r0) { block = 316; continue; }
              handler = 309;
              r9 = r11;
              if (typeof r11 === "string") { block = 275; continue; }
              r11 = r9;
              if (!r11) { block = 270; continue; }
              r11 = r9;
              if (!(typeof r11 === "object")) { block = 270; continue; }
              r11 = r9;
              r8 = r11;
              r11 = r11.summary;
              if (typeof r11 === "string") { block = 149; continue; }
              r11 = r8;
              r12 = r11.text;
              r11 = r2;
              if (!(typeof r12 === "string")) { block = 147; continue; }
              r12 = r8;
              r11 = r12.text;
            case 147:
              handler = 309;
              block = 157; continue;
            case 149:
              handler = 309;
              r12 = r8;
              r11 = r12.summary;
            case 157:
              handler = 309;
              r7 = r11;
              if (r11) { block = 165; continue; }
              block = 53; continue;
            case 165:
              handler = 309;
              r13 = r10[1];
              r12 = r13.has;
              r14 = H.globalValue("String");
              r11 = r8;
              r11 = r11.state;
              r11 = Reflect.apply(r14, r0, [r11]);
              r12 = Reflect.apply(r12, r13, [r11]);
              r11 = void 0;
              if (!r12) { block = 211; continue; }
              r12 = r8;
              r11 = r12.state;
            case 211:
              handler = 309;
              r6 = r11;
              r12 = r1.push;
              if (r11) { block = 237; continue; }
              r11 = {summary: null};
              r13 = r7;
              r11.summary = r13;
              block = 260; continue;
            case 237:
              handler = 309;
              r13 = {summary: null, state: null};
              r14 = r7;
              r13.summary = r14;
              r14 = r6;
              r13.state = r14;
              r11 = r13;
            case 260:
              handler = 309;
              r11 = Reflect.apply(r12, r1, [r11]);
              block = 53; continue;
            case 270:
              handler = 309;
              block = 53; continue;
            case 275:
              handler = 309;
              r11 = r9;
              if (!r11) { block = 304; continue; }
              r12 = r1.push;
              r11 = {summary: null};
              r13 = r9;
              r11.summary = r13;
              r11 = Reflect.apply(r12, r1, [r11]);
            case 304:
              handler = 309;
              block = 53; continue;
            case 309:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 316:
              handler = -1;
              r3 = r1.length;
              r2 = 0;
              r2 = r3 > r2;
              r0 = void 0;
              if (!r2) { block = 335; continue; }
              r0 = r1;
            case 335:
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

  // F17011 · liveStepsFromFrame
  function make17011(env) {
    return H.capture(function liveStepsFromFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r16 = env;
              r1 = arg1;
              r6 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r5 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 53; continue; }
              return r0;
            case 53:
              handler = -1;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = "";
              r1 = null;
            case 65:
              handler = -1;
              r17 = r4;
              step = H.next(r2); if (step) { r17 = step.value; } else { r2 = r17 = void 0; };
              r18 = r2;
              if (r18 === r6) { block = 702; continue; }
              handler = 695;
              r15 = r17;
              if (!r17) { block = 690; continue; }
              r17 = r15;
              if (!(typeof r17 === "object")) { block = 690; continue; }
              r17 = r15;
              r14 = r17.step;
              r23 = r16[2];
              r17 = r17.key;
              r17 = Reflect.apply(r23, r6, [r17]);
              r13 = r17;
              if (!r17) { block = 685; continue; }
              r17 = r14;
              if (!r17) { block = 685; continue; }
              r17 = r14;
              if (!(typeof r17 === "object")) { block = 685; continue; }
              r19 = r16[0];
              r18 = r19.has;
              r20 = H.globalValue("String");
              r17 = r14;
              r17 = r17.kind;
              r17 = Reflect.apply(r20, r6, [r17]);
              r17 = Reflect.apply(r18, r19, [r17]);
              if (r17) { block = 192; continue; }
              block = 65; continue;
            case 192:
              handler = 695;
              r19 = r16[1];
              r18 = r19.has;
              r20 = H.globalValue("String");
              r17 = r14;
              r17 = r17.state;
              r17 = Reflect.apply(r20, r6, [r17]);
              r18 = Reflect.apply(r18, r19, [r17]);
              r17 = void 0;
              if (!r18) { block = 238; continue; }
              r18 = r14;
              r17 = r18.state;
            case 238:
              handler = 695;
              r12 = r17;
              r19 = r16[3];
              r17 = r14;
              r18 = r17.seq;
              r11 = Reflect.apply(r19, r6, [r18]);
              r18 = r17.resultSeq;
              r10 = Reflect.apply(r19, r6, [r18]);
              r18 = r17.index;
              r9 = Reflect.apply(r19, r6, [r18]);
              r8 = r17;
              r18 = r16[4];
              r17 = r17.subSteps;
              if (!(r17 == r1)) { block = 305; continue; }
              r19 = r8;
              r17 = r19.steps;
            case 305:
              handler = 695;
              r7 = Reflect.apply(r18, r6, [r17]);
              r18 = r0.push;
              r17 = {key: null, step: null};
              r19 = r13;
              r17.key = r19;
              r19 = {kind: null, summary: null};
              r20 = r14;
              r21 = r20.kind;
              r19.kind = r21;
              r21 = r20.summary;
              r20 = r3;
              if (!(typeof r21 === "string")) { block = 370; continue; }
              r21 = r14;
              r20 = r21.summary;
            case 370:
              handler = 695;
              r19.summary = r20;
              r20 = r14;
              r20 = r20.callId;
              r20 = Reflect.apply(r23, r6, [r20]);
              if (r20) { block = 395; continue; }
              r20 = {};
              block = 422; continue;
            case 395:
              handler = 695;
              r21 = {callId: null};
              r22 = r14;
              r22 = r22.callId;
              r22 = Reflect.apply(r23, r6, [r22]);
              r21.callId = r22;
              r20 = r21;
            case 422:
              handler = 695;
              r25 = r19;
              r24 = r20;
              r20 = H.spread(r25, r24);
              r20 = r14;
              r20 = r20.name;
              r20 = Reflect.apply(r23, r6, [r20]);
              if (r20) { block = 452; continue; }
              r20 = {};
              block = 478; continue;
            case 452:
              handler = 695;
              r21 = {name: null};
              r22 = r14;
              r22 = r22.name;
              r22 = Reflect.apply(r23, r6, [r22]);
              r21.name = r22;
              r20 = r21;
            case 478:
              handler = 695;
              r25 = r19;
              r24 = r20;
              r20 = H.spread(r25, r24);
              r20 = r12;
              if (r20) { block = 498; continue; }
              r20 = {};
              block = 514; continue;
            case 498:
              handler = 695;
              r21 = {state: null};
              r22 = r12;
              r21.state = r22;
              r20 = r21;
            case 514:
              handler = 695;
              r25 = r19;
              r24 = r20;
              r20 = H.spread(r25, r24);
              r20 = r11;
              if (!(r20 === r6)) { block = 535; continue; }
              r20 = {};
              block = 551; continue;
            case 535:
              handler = 695;
              r21 = {seq: null};
              r22 = r11;
              r21.seq = r22;
              r20 = r21;
            case 551:
              handler = 695;
              r25 = r19;
              r24 = r20;
              r20 = H.spread(r25, r24);
              r20 = r10;
              if (!(r20 === r6)) { block = 572; continue; }
              r20 = {};
              block = 588; continue;
            case 572:
              handler = 695;
              r21 = {resultSeq: null};
              r22 = r10;
              r21.resultSeq = r22;
              r20 = r21;
            case 588:
              handler = 695;
              r25 = r19;
              r24 = r20;
              r20 = H.spread(r25, r24);
              r20 = r9;
              if (!(r20 === r6)) { block = 609; continue; }
              r20 = {};
              block = 625; continue;
            case 609:
              handler = 695;
              r21 = {index: null};
              r22 = r9;
              r21.index = r22;
              r20 = r21;
            case 625:
              handler = 695;
              r25 = r19;
              r24 = r20;
              r20 = H.spread(r25, r24);
              r20 = r7;
              if (r20) { block = 645; continue; }
              r20 = {};
              block = 661; continue;
            case 645:
              handler = 695;
              r21 = {subSteps: null};
              r22 = r7;
              r21.subSteps = r22;
              r20 = r21;
            case 661:
              handler = 695;
              r25 = r19;
              r24 = r20;
              r20 = H.spread(r25, r24);
              r17.step = r19;
              r17 = Reflect.apply(r18, r0, [r17]);
              block = 65; continue;
            case 685:
              handler = 695;
              block = 65; continue;
            case 690:
              handler = 695;
              block = 65; continue;
            case 695:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 702:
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

  // F17012 · sameLiveStep
  function make17012(env) {
    return H.capture(function sameLiveStep(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r1 = arg2;
      if (!(r2 === r1)) {
        r4 = H.scope(env);
        r5 = r2.step;
        r6 = r1.step;
        r4[0] = r6;
        r2 = r2.key;
        r1 = r1.key;
        r1 = r2 === r1;
        if (r1) {
          r3 = r5.kind;
          r2 = r6.kind;
          r1 = r3 === r2;
        }
        if (r1) {
          r3 = r5.callId;
          r2 = r6.callId;
          r1 = r3 === r2;
        }
        if (r1) {
          r3 = r5.name;
          r2 = r6.name;
          r1 = r3 === r2;
        }
        if (r1) {
          r3 = r5.summary;
          r2 = r6.summary;
          r1 = r3 === r2;
        }
        if (r1) {
          r3 = r5.state;
          r2 = r6.state;
          r1 = r3 === r2;
        }
        if (r1) {
          r3 = r5.seq;
          r2 = r6.seq;
          r1 = r3 === r2;
        }
        if (r1) {
          r3 = r5.resultSeq;
          r2 = r6.resultSeq;
          r1 = r3 === r2;
        }
        if (r1) {
          r3 = r5.index;
          r2 = r6.index;
          r1 = r3 === r2;
        }
        if (r1) {
          r3 = r5.subSteps;
          r2 = r6.subSteps;
          r2 = r3 === r2;
          if (!(r2)) {
            r3 = r5.subSteps;
            r0 = void 0;
            r3 = r3 !== r0;
            if (r3) {
              r7 = r6.subSteps;
              r3 = r7 !== r0;
            }
            if (r3) {
              r7 = r5.subSteps;
              r7 = r7.length;
              r6 = r6.subSteps;
              r6 = r6.length;
              r3 = r7 === r6;
            }
            if (r3) {
              r6 = r5.subSteps;
              r5 = r6.every;
              r4 = make27409(r4);
              r3 = Reflect.apply(r5, r6, [r4]);
            }
            r2 = r3;
          }
          r1 = r2;
        }
        return r1;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F17013 · upsertLiveSteps
  function make17013(env) {
    return H.capture(function upsertLiveSteps(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r2 = H.scope(env);
              r1 = arg1;
              r2[0] = r1;
              r4 = arg2;
              r7 = void 0;
              r0 = void 0;
              r9 = void 0;
              r8 = void 0;
              r3 = arg3;
              if (r3) { block = 283; continue; }
              r5 = r4.length;
              r3 = 0;
              if (r5 === r3) { block = 281; continue; }
              r0 = r1;
              r3 = globalThis;
              r3 = H.globalValue("Map");
              r5 = void 0;
              r18 = r5;
              r3 = Reflect.construct(r3, []);
              r6 = H.isObject(r3) ? r3 : r5;
              r2[1] = r6;
              r5 = r1.forEach;
              r3 = make27412(r2);
              r3 = Reflect.apply(r5, r1, [r3]);
              r3 = r4;
              r5 = H.begin(r3);
            case 98:
              handler = -1;
              r11 = r3;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r12 = r5;
              if (r12 === r7) { block = 279; continue; }
              handler = 272;
              r9 = r11;
              r12 = r6.get;
              r11 = r11.key;
              r11 = Reflect.apply(r12, r6, [r11]);
              r8 = r11;
              if (r11 === r7) { block = 166; continue; }
              r13 = r10[5];
              r12 = r0;
              r11 = r8;
              r12 = r12[r11];
              r11 = r9;
              r11 = Reflect.apply(r13, r7, [r12, r11]);
              if (r11) { block = 267; continue; }
            case 166:
              handler = 272;
              r11 = r0;
              if (!(r11 === r1)) { block = 182; continue; }
              r11 = r1.slice;
              r0 = Reflect.apply(r11, r1, []);
            case 182:
              handler = 272;
              r11 = r8;
              if (r11 === r7) { block = 213; continue; }
              r13 = r0;
              r12 = r8;
              r11 = {};
              r16 = r9;
              r17 = r11;
              r14 = H.spread(r17, r16);
              r13[r12] = r11;
              block = 262; continue;
            case 213:
              handler = 272;
              r15 = r6.set;
              r14 = r9;
              r12 = r14.key;
              r13 = r0;
              r11 = r13.length;
              r11 = Reflect.apply(r15, r6, [r12, r11]);
              r12 = r13.push;
              r11 = {};
              r17 = r11;
              r16 = r14;
              r14 = H.spread(r17, r16);
              r11 = Reflect.apply(r12, r13, [r11]);
            case 262:
              handler = 272;
              block = 98; continue;
            case 267:
              handler = 272;
              block = 98; continue;
            case 272:
              handler = -1;
              r3 = caught;
              H.close(r5, true);
              throw r3;
            case 279:
              handler = -1;
              return r0;
            case 281:
              handler = -1;
              return r1;
            case 283:
              handler = -1;
              r3 = r4.map;
              r0 = make27410(r2);
              r3 = Reflect.apply(r3, r4, [r0]);
              r5 = r3.length;
              r4 = r1.length;
              r0 = r3;
              if (!(r5 === r4)) { block = 340; continue; }
              r4 = r3.every;
              r2 = make27411(r2);
              r2 = Reflect.apply(r4, r3, [r2]);
              r0 = r3;
              if (!r2) { block = 340; continue; }
              r0 = r1;
            case 340:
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

  // F17014 · notify
  function make17014(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[10];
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

  // F17015 · liveStepsSnapshot
  function make17015(env) {
    return H.capture(function liveStepsSnapshot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = r3[9];
      r4 = r5.get;
      r2 = arg1;
      r4 = Reflect.apply(r4, r5, [r2]);
      r0 = null;
      r1 = r4 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r4.entries;
      }
      if (!(!(r2 == r0))) {
        r2 = r3[8];
      }
      return r2;
    }, env);
  }

  // F17016 · subscribeLiveSteps
  function make17016(env) {
    return H.capture(function subscribeLiveSteps(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[10];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27413(scope);
    }, env);
  }

  // F17017 · applyLiveSteps
  function make17017(env) {
    return H.capture(function applyLiveSteps(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = arg1;
            r4 = r3[9];
            r5 = r4.get;
            r8 = Reflect.apply(r5, r4, [r7]);
            if (r8) { block = 29; continue; }
            r6 = r3[8];
            block = 34; continue;
          case 29:
            r6 = r8.entries;
          case 34:
            r2 = null;
            r5 = null;
            if (!r8) { block = 46; continue; }
            r5 = r8.turn;
          case 46:
            r8 = arg4;
            r10 = null;
            if (!(typeof r8 === "number")) { block = 62; continue; }
            r10 = r8;
          case 62:
            r1 = r10 !== r2;
            r0 = r1;
            if (!r0) { block = 76; continue; }
            r0 = r5 !== r2;
          case 76:
            if (!r0) { block = 83; continue; }
            r0 = r10 !== r5;
          case 83:
            r12 = arg3;
            if (r12) { block = 92; continue; }
            r12 = r0;
          case 92:
            r11 = r3[6];
            r9 = r6;
            if (!r0) { block = 106; continue; }
            r9 = r3[8];
          case 106:
            r8 = arg2;
            r0 = void 0;
            r8 = Reflect.apply(r11, r0, [r9, r8, r12]);
            r9 = r5;
            if (!r1) { block = 127; continue; }
            r9 = r10;
          case 127:
            if (!(r8 === r6)) { block = 135; continue; }
            if (r9 === r5) { block = 251; continue; }
          case 135:
            r5 = r4.delete;
            r5 = Reflect.apply(r5, r4, [r7]);
            r6 = r4.set;
            r5 = {turn: null, entries: null};
            r5.turn = r9;
            r5.entries = r8;
            r5 = Reflect.apply(r6, r4, [r7, r5]);
            r4 = r4.size;
            r1 = r3[7];
            if (!(r4 > r1)) { block = 241; continue; }
          case 183:
            r4 = r3[9];
            r5 = r4.keys;
            r6 = Reflect.apply(r5, r4, []);
            r5 = r6.next;
            r5 = Reflect.apply(r5, r6, []);
            r6 = r5.done;
            if (r6) { block = 241; continue; }
            r6 = r4.delete;
            r5 = r5.value;
            r5 = Reflect.apply(r6, r4, [r5]);
            r4 = r4.size;
            r1 = r3[7];
            if (r4 > r1) { block = 183; continue; }
          case 241:
            r3 = r3[11];
            r1 = Reflect.apply(r3, r0, []);
            return r0;
          case 251:
            return r0;
        }
      }
    }, env);
  }

  // F17018 · resetLiveSteps
  function make17018(env) {
    return H.capture(function resetLiveSteps(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = arg1;
      r4 = r2[9];
      r3 = r4.has;
      r3 = Reflect.apply(r3, r4, [r5]);
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r3 = r4.delete;
      r3 = Reflect.apply(r3, r4, [r5]);
      r2 = r2[11];
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F27409
  function make27409(env) {
    return H.capture(function fn27409(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = arg1;
      r4 = arg2;
      r6 = r3.summary;
      r2 = env;
      r2 = r2[0];
      r5 = r2.subSteps;
      r5 = r5[r4];
      r5 = r5.summary;
      r0 = r6 === r5;
      if (r0) {
        r3 = r3.state;
        r2 = r2.subSteps;
        r2 = r2[r4];
        r2 = r2.state;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F27410
  function make27410(env) {
    return H.capture(function fn27410(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = arg2;
            r1 = env;
            r2 = r1[0];
            r1 = r2[r3];
            if (!r1) { block = 42; continue; }
            r1 = env.p;
            r5 = r1[5];
            r1 = r2[r3];
            r0 = void 0;
            r1 = Reflect.apply(r5, r0, [r1, r4]);
            if (r1) { block = 56; continue; }
          case 42:
            r1 = {};
            r7 = r1;
            r6 = r4;
            r4 = H.spread(r7, r6);
            block = 60; continue;
          case 56:
            r1 = r2[r3];
          case 60:
            return r1;
        }
      }
    }, env);
  }

  // F27411
  function make27411(env) {
    return H.capture(function fn27411(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      return arg1 === value2;
    }, env);
  }

  // F27412
  function make27412(env) {
    return H.capture(function fn27412(arg1, arg2) {
      const value = env[1];
      const get_set = value.set;
      const get_key = arg1.key;
      return Reflect.apply(get_set, value, [get_key, arg2]);
    }, env);
  }

  // F27413
  function make27413(env) {
    return H.capture(function fn27413() {
      const get_p = env.p;
      const value = get_p[10];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2469(void 0);
};
