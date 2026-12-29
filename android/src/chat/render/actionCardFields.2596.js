// Metro 2596 · actionCardFields
module.exports = function(H) {
  // F2597
  function make2597(env) {
    return H.capture(function module2596(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make17571(void 0);
      scope[3] = make17572(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.actionCardFields = make17575(void 0);
      exports.actionCardStatus = make17574(scope);
      exports.readActionCards = make17573(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      const value4 = {dismissed: "dismissed", replaced: "replaced", creating: "creating", installing: "installing", cancelled: "cancelled", installed: "installed", kept: "installed", removed: "removed", failed: "failed", interrupted: "interrupted", unconfirmed: "unconfirmed", enabled: "enabled", "already-enabled": "enabled"};
      scope[1] = value4;
      return void 0;
    }, env);
  }

  // F17571 · record
  function make17571(env) {
    return H.capture(function record(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = null;
      r0 = r4 !== r0;
      if (r0) {
        r0 = typeof r4 === "object";
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F17572 · identity
  function make17572(env) {
    return H.capture(function identity(arg1) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = r1.cardId;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r1.callId;
      }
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

  // F17573 · readActionCards
  function make17573(env) {
    return H.capture(function readActionCards(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r9 = arg1;
              r8 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r0 = r1[2];
              r16 = r0;
              r0 = Reflect.apply(r0, r8, [r9]);
              if (!r0) { block = 69; continue; }
              r2 = r16;
              r0 = r9.proposals;
              r0 = Reflect.apply(r2, r8, [r0]);
              if (!r0) { block = 69; continue; }
              r2 = r16;
              r0 = r9.decisions;
              r0 = Reflect.apply(r2, r8, [r0]);
              if (r0) { block = 75; continue; }
            case 69:
              handler = -1;
              r0 = r1[0];
              return r0;
            case 75:
              handler = -1;
              r7 = globalThis;
              r0 = H.globalValue("Map");
              r2 = void 0;
              r26 = r2;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r2;
              r4 = H.globalValue("Object");
              r3 = r4.entries;
              r2 = r9.proposals;
              r2 = Reflect.apply(r3, r4, [r2]);
              r6 = r2;
              r4 = H.begin(r6);
              r5 = "action-card-";
              r2 = "";
              r3 = 0;
            case 138:
              handler = -1;
              r17 = r6;
              step = H.next(r4); if (step) { r18 = step.value; } else { r4 = r18 = void 0; };
              r17 = r4;
              if (r17 === r8) { block = 879; continue; }
              handler = 872;
              r20 = r18;
              r17 = H.begin(r20);
              r18 = r20;
              step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
              r18 = r17;
              r18 = r18 === r8;
              r19 = void 0;
              if (r18) { block = 183; continue; }
              r19 = r21;
            case 183:
              handler = 872;
              r15 = r19;
              r19 = void 0;
              if (r18) { block = 216; continue; }
              step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
              r20 = r17;
              r20 = r20 === r8;
              r19 = void 0;
              r18 = r20;
              if (r20) { block = 216; continue; }
              r19 = r21;
              r18 = r20;
            case 216:
              handler = 872;
              r14 = r19;
              if (r18) { block = 225; continue; }
              H.close(r17, false);
            case 225:
              handler = 872;
              r18 = r1[2];
              r16 = r18;
              r17 = r14;
              r17 = Reflect.apply(r18, r8, [r17]);
              if (r17) { block = 245; continue; }
              block = 138; continue;
            case 245:
              handler = 872;
              r18 = r1[3];
              r17 = r14;
              r17 = Reflect.apply(r18, r8, [r17]);
              r13 = r17;
              if (r17 === r8) { block = 867; continue; }
              r19 = r13;
              r17 = r15;
              if (!(r19 === r17)) { block = 867; continue; }
              r17 = r14;
              r17 = r17.turn;
              if (!(typeof r17 === "number")) { block = 867; continue; }
              r20 = H.globalValue("Number");
              r19 = r20.isInteger;
              r17 = r14;
              r17 = r17.turn;
              r17 = Reflect.apply(r19, r20, [r17]);
              if (!r17) { block = 867; continue; }
              r17 = r14;
              r17 = r17.turn;
              if (r17 < r3) { block = 867; continue; }
              r17 = r14;
              r17 = r17.action;
              if (!(typeof r17 === "string")) { block = 867; continue; }
              r17 = r14;
              r17 = r17.action;
              if (r17 === r2) { block = 867; continue; }
              r17 = r14;
              r17 = r17.title;
              if (!(typeof r17 === "string")) { block = 867; continue; }
              r17 = r14;
              r19 = r17.title;
              r17 = r19.trim;
              r17 = Reflect.apply(r17, r19, []);
              if (r17 === r2) { block = 867; continue; }
              r17 = r14;
              r17 = r17.brief;
              if (!(typeof r17 === "string")) { block = 867; continue; }
              r19 = r16;
              r17 = r14;
              r17 = r17.details;
              r17 = Reflect.apply(r19, r8, [r17]);
              if (!r17) { block = 867; continue; }
              r19 = r0.get;
              r17 = r14;
              r17 = r17.turn;
              r17 = Reflect.apply(r19, r0, [r17]);
              r12 = r17;
              if (r17 === r8) { block = 497; continue; }
              r17 = r12;
              r19 = r17.cardId;
              r17 = r13;
              if (r19 <= r17) { block = 862; continue; }
            case 497:
              handler = 872;
              r17 = H.globalValue("Object");
              r17 = r17.prototype;
              r21 = r17.hasOwnProperty;
              r17 = r21.call;
              r20 = r9.decisions;
              r19 = r13;
              if (r17 === Function.prototype.call) { block = 540; continue; }
              r17 = Reflect.apply(r17, r21, [r20, r19]);
              block = 545; continue;
            case 540:
              handler = 872;
              r17 = Reflect.apply(r21, r20, [r19]);
            case 545:
              handler = 872;
              r19 = void 0;
              if (!r17) { block = 563; continue; }
              r20 = r9.decisions;
              r17 = r13;
              r19 = r20[r17];
            case 563:
              handler = 872;
              r11 = r19;
              r17 = r16;
              r17 = Reflect.apply(r17, r8, [r19]);
              r20 = void 0;
              if (!r17) { block = 653; continue; }
              r17 = r11;
              r18 = Reflect.apply(r18, r8, [r17]);
              r17 = r13;
              r20 = void 0;
              if (!(r18 === r17)) { block = 653; continue; }
              r17 = r11;
              r18 = r17.action;
              r17 = r14;
              r17 = r17.action;
              r20 = void 0;
              if (!(r18 === r17)) { block = 653; continue; }
              r17 = r11;
              r17 = r17.phase;
              r20 = void 0;
              if (!(typeof r17 === "string")) { block = 653; continue; }
              r17 = r11;
              r17 = r17.phase;
              r20 = void 0;
              if (r17 === r2) { block = 653; continue; }
              r20 = r11;
            case 653:
              handler = 872;
              r10 = r20;
              r19 = r0.set;
              r21 = r14;
              r18 = r21.turn;
              r17 = {kind: "action", id: null, cardId: null, turn: null, action: null, title: null, brief: null, details: null};
              r22 = r13;
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r5, [r22]);
              r17.id = r23;
              r17.cardId = r22;
              r22 = r21.turn;
              r17.turn = r22;
              r22 = r21.action;
              r17.action = r22;
              r22 = r21.title;
              r17.title = r22;
              r22 = r21.brief;
              r17.brief = r22;
              r21 = r21.details;
              r17.details = r21;
              if (r20) { block = 760; continue; }
              r20 = {};
              block = 781; continue;
            case 760:
              handler = 872;
              r21 = {phase: null};
              r22 = r10;
              r22 = r22.phase;
              r21.phase = r22;
              r20 = r21;
            case 781:
              handler = 872;
              r25 = r17;
              r24 = r20;
              r20 = H.spread(r25, r24);
              r20 = r10;
              if (!r20) { block = 816; continue; }
              r21 = r16;
              r20 = r10;
              r20 = r20.data;
              r20 = Reflect.apply(r21, r8, [r20]);
              if (r20) { block = 820; continue; }
            case 816:
              handler = 872;
              r20 = {};
              block = 841; continue;
            case 820:
              handler = 872;
              r21 = {data: null};
              r22 = r10;
              r22 = r22.data;
              r21.data = r22;
              r20 = r21;
            case 841:
              handler = 872;
              r25 = r17;
              r24 = r20;
              r20 = H.spread(r25, r24);
              r17 = Reflect.apply(r19, r0, [r18, r17]);
              block = 138; continue;
            case 862:
              handler = 872;
              block = 138; continue;
            case 867:
              handler = 872;
              block = 138; continue;
            case 872:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 879:
              handler = -1;
              r2 = r0.size;
              if (r2 > r3) { block = 892; continue; }
              r0 = r1[0];
            case 892:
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

  // F17574 · actionCardStatus
  function make17574(env) {
    return H.capture(function actionCardStatus(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r2 = arg2;
      r1 = r3.phase;
      r0 = void 0;
      if (!(r1 === r0)) {
        r5 = env;
        r1 = globalThis;
        r4 = H.globalValue("Object");
        r4 = r4.prototype;
        r7 = r4.hasOwnProperty;
        r4 = r7.call;
        r6 = r5[1];
        r5 = r3.phase;
        if (!(r4 === Function.prototype.call)) {
          r4 = Reflect.apply(r4, r7, [r6, r5]);
        } else {
          r4 = Reflect.apply(r7, r6, [r5]);
        }
        r5 = void 0;
        if (r4) {
          r4 = r3.phase;
          r5 = r6[r4];
        }
        if (!(r5 === r0)) {
          r1 = H.globalValue("HermesInternal");
          r4 = r1.concat;
          r1 = "actionCard.phase.";
          r1 = Reflect.apply(r4, r1, [r5]);
          r1 = Reflect.apply(r2, r0, [r1]);
        } else {
          r1 = r3.phase;
        }
        return r1;
      }
      r1 = "actionCard.phase.pending";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F17575 · actionCardFields
  function make17575(env) {
    return H.capture(function actionCardFields(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      return Reflect.apply(get_stringify, global_JSON, [arg1, null, 2]);
    }, env);
  }

  return make2597(void 0);
};
