// Metro 2157 · isUnreadTurn
module.exports = function(H) {
  // F2158
  function make2158(env) {
    return H.capture(function module2157(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_isUnreadTurn = make15226(void 0);
      scope[2] = fn_isUnreadTurn;
      scope[3] = make15227(void 0);
      const fn_applyLocalRead = make15228(scope);
      scope[4] = fn_applyLocalRead;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyLocalRead = fn_applyLocalRead;
      exports.createSessionDecoration = make15230(scope);
      exports.hostToLocal = make15225(void 0);
      exports.isUnreadTurn = fn_isUnreadTurn;
      exports.paintedTurnError = make15229(void 0);
      exports.readWatermark = make15224(void 0);
      scope[5] = 16384;
      return void 0;
    }, env);
  }

  // F15224 · readWatermark
  function make15224(env) {
    return H.capture(function readWatermark(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arguments[2];
      r2 = void 0;
      if (!(!(r7 === r2))) {
        r7 = 0;
      }
      r3 = arg1;
      r0 = 0;
      r4 = 0;
      if (!(!(typeof r3 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r3]);
        r4 = 0;
        if (r5) {
          r1 = r3 > r0;
          r4 = 0;
          if (r1) {
            r4 = r3;
          }
        }
      }
      r3 = arg2;
      r6 = 0;
      if (!(!(typeof r3 === "number"))) {
        r5 = globalThis;
        r8 = H.globalValue("Number");
        r5 = r8.isFinite;
        r5 = Reflect.apply(r5, r8, [r3]);
        r6 = 0;
        if (r5) {
          r1 = r3 > r0;
          r6 = 0;
          if (r1) {
            r6 = r3;
          }
        }
      }
      r1 = r6 > r0;
      r3 = 0;
      if (r1) {
        if (!(!(r7 === r2))) {
          r7 = 0;
        }
        r5 = 0;
        if (!(!(typeof r7 === "number"))) {
          r8 = globalThis;
          r9 = H.globalValue("Number");
          r8 = r9.isFinite;
          r8 = Reflect.apply(r8, r9, [r7]);
          r5 = 0;
          if (r8) {
            r5 = r7;
          }
        }
        r3 = r6 + r5;
      }
      if (!(!(r4 > r3))) {
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F15225 · hostToLocal
  function make15225(env) {
    return H.capture(function hostToLocal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arguments[1];
      r1 = void 0;
      if (!(!(r2 === r1))) {
        r2 = 0;
      }
      r3 = 0;
      if (!(!(typeof r2 === "number"))) {
        r4 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r2]);
        r3 = 0;
        if (r4) {
          r3 = r2;
        }
      }
      r2 = arg1;
      r2 = r2 + r3;
      return r2;
    }, env);
  }

  // F15226 · isUnreadTurn
  function make15226(env) {
    return H.capture(function isUnreadTurn(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = arguments[2];
      r2 = void 0;
      if (!(!(r8 === r2))) {
        r8 = 0;
      }
      r3 = arg1;
      if (!(r3)) {
        r1 = false;
        return r1;
      }
      r4 = r3.endedAt;
      r0 = 0;
      r5 = 0;
      if (!(!(typeof r4 === "number"))) {
        r4 = globalThis;
        r7 = H.globalValue("Number");
        r6 = r7.isFinite;
        r4 = r3.endedAt;
        r4 = Reflect.apply(r6, r7, [r4]);
        r5 = 0;
        if (r4) {
          r5 = r3.endedAt;
        }
      }
      if (!(r5 <= r0)) {
        r1 = r8 !== r2;
        r6 = r8;
        if (!(r1)) {
          r6 = 0;
        }
        r4 = 0;
        if (!(!(typeof r6 === "number"))) {
          r7 = globalThis;
          r9 = H.globalValue("Number");
          r7 = r9.isFinite;
          r7 = Reflect.apply(r7, r9, [r6]);
          r4 = 0;
          if (r7) {
            r4 = r6;
          }
        }
        r4 = r5 + r4;
        r3 = r3.readAt;
        if (!(r1)) {
          r8 = 0;
        }
        r6 = arg2;
        r5 = 0;
        if (!(!(typeof r6 === "number"))) {
          r7 = globalThis;
          r9 = H.globalValue("Number");
          r7 = r9.isFinite;
          r7 = Reflect.apply(r7, r9, [r6]);
          r5 = 0;
          if (r7) {
            r1 = r6 > r0;
            r5 = 0;
            if (r1) {
              r5 = r6;
            }
          }
        }
        r7 = 0;
        if (!(!(typeof r3 === "number"))) {
          r6 = globalThis;
          r9 = H.globalValue("Number");
          r6 = r9.isFinite;
          r6 = Reflect.apply(r6, r9, [r3]);
          r7 = 0;
          if (r6) {
            r1 = r3 > r0;
            r7 = 0;
            if (r1) {
              r7 = r3;
            }
          }
        }
        r1 = r7 > r0;
        r3 = 0;
        if (r1) {
          if (!(!(r8 === r2))) {
            r8 = 0;
          }
          r6 = 0;
          if (!(!(typeof r8 === "number"))) {
            r9 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r8]);
            r6 = 0;
            if (r9) {
              r6 = r8;
            }
          }
          r3 = r7 + r6;
        }
        if (!(!(r5 > r3))) {
          r3 = r5;
        }
        r2 = r4 > r3;
        return r2;
      }
      r2 = true;
      return r2;
    }, env);
  }

  // F15227 · listedFailure
  function make15227(env) {
    return H.capture(function listedFailure(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r1 = void 0;
              r3 = void 0;
              r8 = void 0;
              r0 = r2.lastTurnError;
              if (r0) { block = 449; continue; }
              r4 = r2.completed;
              if (typeof r4 === "boolean") { block = 447; continue; }
              r4 = r2.lastTurn;
              if (r4) { block = 46; continue; }
              return r1;
            case 46:
              handler = -1;
              r7 = globalThis;
              r6 = H.globalValue("Array");
              r5 = r6.isArray;
              r2 = r4.failedTurns;
              r2 = Reflect.apply(r5, r6, [r2]);
              if (!r2) { block = 285; continue; }
              r2 = r4.failedTurns;
              r2 = r2.length;
              r6 = 0;
              if (!(r2 > r6)) { block = 285; continue; }
              r9 = r4.failedTurns;
              r2 = r9;
              r5 = H.begin(r2);
            case 108:
              handler = -1;
              r9 = r2;
              step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
              r10 = r5;
              if (r10 === r1) { block = 279; continue; }
              handler = 272;
              r8 = r9;
              if (!r9) { block = 267; continue; }
              r9 = r8;
              r9 = r9.endedAt;
              if (!(typeof r9 === "number")) { block = 267; continue; }
              r11 = H.globalValue("Number");
              r10 = r11.isFinite;
              r9 = r8;
              r9 = r9.endedAt;
              r9 = Reflect.apply(r10, r11, [r9]);
              if (!r9) { block = 267; continue; }
              r9 = r3;
              if (!r9) { block = 259; continue; }
              r9 = r8;
              r10 = r9.endedAt;
              r9 = r3;
              r9 = r9.endedAt;
              if (r10 > r9) { block = 259; continue; }
              r9 = r8;
              r10 = r9.endedAt;
              r9 = r3;
              r9 = r9.endedAt;
              if (!(r10 === r9)) { block = 262; continue; }
              r9 = r8;
              r10 = r9.turn;
              if (r10) { block = 242; continue; }
              r10 = 0;
            case 242:
              handler = 272;
              r9 = r3;
              r9 = r9.turn;
              if (r9) { block = 255; continue; }
              r9 = 0;
            case 255:
              handler = 272;
              if (!(r10 > r9)) { block = 262; continue; }
            case 259:
              handler = 272;
              r3 = r8;
            case 262:
              handler = 272;
              block = 108; continue;
            case 267:
              handler = 272;
              block = 108; continue;
            case 272:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 279:
              handler = -1;
              r2 = r3;
              if (r2) { block = 378; continue; }
            case 285:
              handler = -1;
              r5 = r4.status;
              r2 = "failed";
              if (r5 === r2) { block = 300; continue; }
              return r1;
            case 300:
              handler = -1;
              r2 = r4.turn;
              r5 = 0;
              if (!(typeof r2 === "number")) { block = 320; continue; }
              r5 = r4.turn;
            case 320:
              handler = -1;
              r2 = {turn: null, code: null, message: null, at: null};
              r2.turn = r5;
              r5 = r4.code;
              r6 = null;
              if (!(r5 == r6)) { block = 347; continue; }
              r5 = null;
            case 347:
              handler = -1;
              r2.code = r5;
              r5 = r4.message;
              if (!(r5 == r6)) { block = 362; continue; }
              r5 = null;
            case 362:
              handler = -1;
              r2.message = r5;
              r4 = r4.endedAt;
              r2.at = r4;
              return r2;
            case 378:
              handler = -1;
              r2 = {turn: null, code: null, message: null, at: null};
              r4 = r3;
              r5 = r4.turn;
              r2.turn = r5;
              r4 = r4.code;
              r5 = null;
              if (!(r4 == r5)) { block = 413; continue; }
              r4 = null;
            case 413:
              handler = -1;
              r2.code = r4;
              r4 = r3;
              r4 = r4.message;
              if (!(r4 == r5)) { block = 431; continue; }
              r4 = null;
            case 431:
              handler = -1;
              r2.message = r4;
              r3 = r3.endedAt;
              r2.at = r3;
              return r2;
            case 447:
              handler = -1;
              return r1;
            case 449:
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

  // F15228 · applyLocalRead
  function make15228(env) {
    return H.capture(function applyLocalRead(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arguments[2];
            r2 = void 0;
            if (!(r10 === r2)) { block = 11; continue; }
            r10 = 0;
          case 11:
            r6 = arg1;
            r7 = r6.lastTurn;
            if (r7) { block = 25; continue; }
            return r6;
          case 25:
            r8 = env;
            r11 = arg2;
            r9 = r8[2];
            r4 = Reflect.apply(r9, r2, [r7, r11, r10]);
            r9 = r6.completed;
            if (typeof r9 === "boolean") { block = 77; continue; }
            r12 = r7.status;
            r9 = "completed";
            r9 = r12 === r9;
            if (!r9) { block = 75; continue; }
            r9 = r4;
          case 75:
            block = 92; continue;
          case 77:
            r12 = r6.completed;
            if (!r12) { block = 89; continue; }
            r12 = r4;
          case 89:
            r9 = r12;
          case 92:
            r4 = void 0;
            if (!r9) { block = 99; continue; }
            r4 = true;
          case 99:
            r8 = r8[3];
            r9 = Reflect.apply(r8, r2, [r6]);
            r8 = r7.readAt;
            r3 = r10 !== r2;
            r13 = r10;
            if (r3) { block = 126; continue; }
            r13 = 0;
          case 126:
            r0 = 0;
            r7 = 0;
            if (!(typeof r11 === "number")) { block = 173; continue; }
            r12 = globalThis;
            r14 = H.globalValue("Number");
            r12 = r14.isFinite;
            r12 = Reflect.apply(r12, r14, [r11]);
            r7 = 0;
            if (!r12) { block = 173; continue; }
            r1 = r11 > r0;
            r7 = 0;
            if (!r1) { block = 173; continue; }
            r7 = r11;
          case 173:
            r11 = 0;
            if (!(typeof r8 === "number")) { block = 218; continue; }
            r12 = globalThis;
            r14 = H.globalValue("Number");
            r12 = r14.isFinite;
            r12 = Reflect.apply(r12, r14, [r8]);
            r11 = 0;
            if (!r12) { block = 218; continue; }
            r1 = r8 > r0;
            r11 = 0;
            if (!r1) { block = 218; continue; }
            r11 = r8;
          case 218:
            r1 = r11 > r0;
            r12 = 0;
            if (!r1) { block = 273; continue; }
            if (!(r13 === r2)) { block = 233; continue; }
            r13 = 0;
          case 233:
            r8 = 0;
            if (!(typeof r13 === "number")) { block = 269; continue; }
            r14 = globalThis;
            r15 = H.globalValue("Number");
            r14 = r15.isFinite;
            r14 = Reflect.apply(r14, r15, [r13]);
            r8 = 0;
            if (!r14) { block = 269; continue; }
            r8 = r13;
          case 269:
            r12 = r11 + r8;
          case 273:
            if (!(r7 > r12)) { block = 280; continue; }
            r12 = r7;
          case 280:
            r11 = 0;
            if (!r9) { block = 333; continue; }
            r7 = r9.at;
            r11 = 0;
            if (!(typeof r7 === "number")) { block = 333; continue; }
            r7 = globalThis;
            r13 = H.globalValue("Number");
            r8 = r13.isFinite;
            r7 = r9.at;
            r7 = Reflect.apply(r8, r13, [r7]);
            r11 = 0;
            if (!r7) { block = 333; continue; }
            r11 = r9.at;
          case 333:
            r7 = r9;
            if (!r7) { block = 401; continue; }
            r1 = r11 > r0;
            if (!r1) { block = 398; continue; }
            r13 = r10;
            if (r3) { block = 354; continue; }
            r13 = 0;
          case 354:
            r8 = 0;
            if (!(typeof r13 === "number")) { block = 390; continue; }
            r14 = globalThis;
            r15 = H.globalValue("Number");
            r14 = r15.isFinite;
            r14 = Reflect.apply(r14, r15, [r13]);
            r8 = 0;
            if (!r14) { block = 390; continue; }
            r8 = r13;
          case 390:
            r8 = r11 + r8;
            r1 = r8 <= r12;
          case 398:
            r7 = !r1;
          case 401:
            r8 = void 0;
            if (!r7) { block = 549; continue; }
            r8 = void 0;
            if (!r9) { block = 549; continue; }
            r7 = r9.turn;
            r12 = 0;
            if (!(typeof r7 === "number")) { block = 437; continue; }
            r12 = r9.turn;
          case 437:
            r7 = {turn: null, code: null, message: null, at: null};
            r7.turn = r12;
            r12 = r9.code;
            r2 = null;
            if (!(r12 == r2)) { block = 464; continue; }
            r12 = null;
          case 464:
            r7.code = r12;
            r12 = r9.message;
            if (!(r12 == r2)) { block = 479; continue; }
            r12 = null;
          case 479:
            r7.message = r12;
            if (r11 > r0) { block = 494; continue; }
            r9 = r9.at;
            block = 542; continue;
          case 494:
            r12 = r10;
            if (r3) { block = 502; continue; }
            r12 = 0;
          case 502:
            r10 = 0;
            if (!(typeof r12 === "number")) { block = 538; continue; }
            r13 = globalThis;
            r14 = H.globalValue("Number");
            r13 = r14.isFinite;
            r13 = Reflect.apply(r13, r14, [r12]);
            r10 = 0;
            if (!r13) { block = 538; continue; }
            r10 = r12;
          case 538:
            r9 = r11 + r10;
          case 542:
            r7.at = r9;
            r8 = r7;
          case 549:
            r7 = r6.completed;
            r2 = !r7;
            r7 = r6.lastTurnError;
            if (r7) { block = 572; continue; }
            r3 = true;
            if (!r8) { block = 633; continue; }
          case 572:
            r3 = false;
            if (!r7) { block = 633; continue; }
            r3 = false;
            if (!r8) { block = 633; continue; }
            r10 = r7.turn;
            r9 = r8.turn;
            r1 = r10 === r9;
            if (!r1) { block = 613; continue; }
            r10 = r7.at;
            r9 = r8.at;
            r1 = r10 === r9;
          case 613:
            if (!r1) { block = 630; continue; }
            r9 = r7.code;
            r7 = r8.code;
            r1 = r9 === r7;
          case 630:
            r3 = r1;
          case 633:
            r1 = !r2;
            r2 = !r4;
            r2 = !r2;
            if (!(r1 === r2)) { block = 649; continue; }
            if (r3) { block = 705; continue; }
          case 649:
            r7 = {};
            r18 = r7;
            r17 = r6;
            r9 = H.spread(r18, r17);
            if (r4) { block = 675; continue; }
            r9 = "completed";
            r4 = delete r7[r9];
            block = 683; continue;
          case 675:
            r4 = true;
            r7.completed = r4;
          case 683:
            if (r8) { block = 697; continue; }
            r9 = "lastTurnError";
            r4 = delete r7[r9];
            block = 703; continue;
          case 697:
            r7.lastTurnError = r8;
          case 703:
            return r7;
          case 705:
            return r6;
        }
      }
    }, env);
  }

  // F15229 · paintedTurnError
  function make15229(env) {
    return H.capture(function paintedTurnError(arg1) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = r1.listed;
            r5 = r1.listedAt;
            r3 = r1.claim;
            r4 = r1.now;
            r0 = 0;
            if (!(r5 > r0)) { block = 41; continue; }
            r1 = r3.at;
            if (r5 > r1) { block = 84; continue; }
          case 41:
            r1 = r3.expiresAt;
            if (r1 > r4) { block = 63; continue; }
            r1 = {lastTurnError: null, settled: true};
            r1.lastTurnError = r2;
            return r1;
          case 63:
            r1 = {lastTurnError: null, settled: false};
            r3 = r3.error;
            r1.lastTurnError = r3;
            return r1;
          case 84:
            r1 = {lastTurnError: null, settled: true};
            r1.lastTurnError = r2;
            return r1;
        }
      }
    }, env);
  }

  // F15230 · createSessionDecoration
  function make15230(env) {
    return H.capture(function createSessionDecoration() {
      const scope = H.scope(env);
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const global_Map2 = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map2, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[1] = value4;
      return make25821(scope);
    }, env);
  }

  // F25821
  function make25821(env) {
    return H.capture(function fn25821(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arguments[4];
            r0 = void 0;
            if (!(r13 === r0)) { block = 11; continue; }
            r13 = false;
          case 11:
            r5 = env;
            r10 = arg1;
            r16 = arg2;
            r15 = arg3;
            r14 = arg4;
            r9 = r5[0];
            r6 = r9.get;
            r4 = r10.sessionId;
            r4 = Reflect.apply(r6, r9, [r4]);
            r8 = r5[1];
            r6 = r8.get;
            r5 = r10.sessionId;
            r5 = Reflect.apply(r6, r8, [r5]);
            if (!r4) { block = 165; continue; }
            if (!r5) { block = 165; continue; }
            r6 = r5.readAt;
            if (!(r6 === r16)) { block = 165; continue; }
            r6 = r5.clockSkewMs;
            if (!(r6 === r15)) { block = 165; continue; }
            r6 = r5.provisional;
            if (!(r6 === r14)) { block = 165; continue; }
            r5 = r5.hasContent;
            if (!(r5 === r13)) { block = 165; continue; }
            r5 = r4.source;
            if (r5 === r10) { block = 721; continue; }
            r5 = env.p;
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[0];
            r5 = Reflect.apply(r6, r0, [r5]);
            r6 = r5.sameDrawerRow;
            r5 = r4.source;
            r5 = Reflect.apply(r6, r0, [r5, r10]);
            if (r5) { block = 619; continue; }
          case 165:
            r6 = r10;
            if (!r4) { block = 188; continue; }
            r5 = r4.source;
            r6 = r10;
            if (!(r5 === r6)) { block = 188; continue; }
            r6 = r4.value;
          case 188:
            r7 = env.p;
            r5 = r7[4];
            r18 = Reflect.apply(r5, r0, [r10, r16, r15]);
            r11 = r10.title;
            r5 = r11.trim;
            r5 = Reflect.apply(r5, r11, []);
            if (r5) { block = 232; continue; }
            r17 = r14;
            if (r17) { block = 230; continue; }
            r17 = r10.title;
          case 230:
            block = 237; continue;
          case 232:
            r17 = r10.title;
          case 237:
            r5 = r10.blank;
            if (!r5) { block = 251; continue; }
            r12 = false;
            if (r13) { block = 257; continue; }
          case 251:
            r12 = r10.blank;
          case 257:
            r5 = r18.title;
            if (!(r5 === r17)) { block = 279; continue; }
            r5 = r18.blank;
            r11 = r18;
            if (r5 === r12) { block = 306; continue; }
          case 279:
            r5 = {};
            r22 = r5;
            r21 = r18;
            r18 = H.spread(r22, r21);
            H.own(r5, "title", r17);
            H.own(r5, "blank", r12);
            r11 = r5;
          case 306:
            r5 = r11;
            if (r6 === r10) { block = 476; continue; }
            r12 = r6.completed;
            r0 = !r12;
            r12 = r11.completed;
            r2 = !r12;
            r2 = !r2;
            r0 = !r0;
            r0 = r0 === r2;
            if (!r0) { block = 361; continue; }
            r17 = r6.title;
            r12 = r11.title;
            r0 = r17 === r12;
          case 361:
            if (!r0) { block = 380; continue; }
            r17 = r6.blank;
            r12 = r11.blank;
            r0 = r17 === r12;
          case 380:
            if (!r0) { block = 467; continue; }
            r17 = r6.lastTurnError;
            r12 = r11.lastTurnError;
            if (r17) { block = 403; continue; }
            r2 = true;
            if (!r12) { block = 464; continue; }
          case 403:
            r2 = false;
            if (!r17) { block = 464; continue; }
            r2 = false;
            if (!r12) { block = 464; continue; }
            r19 = r17.turn;
            r18 = r12.turn;
            r1 = r19 === r18;
            if (!r1) { block = 444; continue; }
            r19 = r17.at;
            r18 = r12.at;
            r1 = r19 === r18;
          case 444:
            if (!r1) { block = 461; continue; }
            r17 = r17.code;
            r12 = r12.code;
            r1 = r17 === r12;
          case 461:
            r2 = r1;
          case 464:
            r0 = r2;
          case 467:
            r5 = r11;
            if (!r0) { block = 476; continue; }
            r5 = r6;
          case 476:
            r12 = r9.set;
            r11 = r10.sessionId;
            r6 = {source: null, value: null};
            r6.source = r10;
            r6.value = r5;
            r6 = Reflect.apply(r12, r9, [r11, r6]);
            r12 = r8.set;
            r11 = r10.sessionId;
            r6 = {readAt: null, clockSkewMs: null, provisional: null, hasContent: null};
            r6.readAt = r16;
            r6.clockSkewMs = r15;
            r6.provisional = r14;
            r6.hasContent = r13;
            r6 = Reflect.apply(r12, r8, [r11, r6]);
            r6 = r9.size;
            r0 = r7[5];
            if (!(r6 > r0)) { block = 617; continue; }
            r6 = r9.keys;
            r7 = Reflect.apply(r6, r9, []);
            r6 = r7.next;
            r6 = Reflect.apply(r6, r7, []);
            r7 = r6.done;
            if (r7) { block = 617; continue; }
            r11 = r9.delete;
            r7 = r6.value;
            r7 = Reflect.apply(r11, r9, [r7]);
            r7 = r8.delete;
            r6 = r6.value;
            r6 = Reflect.apply(r7, r8, [r6]);
          case 617:
            return r5;
          case 619:
            r5 = r4.value;
            r6 = r5.lastMessage;
            r5 = r10.lastMessage;
            if (r6 === r5) { block = 668; continue; }
            r5 = {};
            r21 = r4.value;
            r22 = r5;
            r6 = H.spread(r22, r21);
            r6 = r10.lastMessage;
            H.own(r5, "lastMessage", r6);
            block = 673; continue;
          case 668:
            r5 = r4.value;
          case 673:
            r6 = r4.value;
            if (r5 === r6) { block = 714; continue; }
            r8 = r9.set;
            r7 = r10.sessionId;
            r6 = {source: null, value: null};
            r6.source = r10;
            r6.value = r5;
            r6 = Reflect.apply(r8, r9, [r7, r6]);
            return r5;
          case 714:
            r5 = r4.value;
            return r5;
          case 721:
            r4 = r4.value;
            return r4;
        }
      }
    }, env);
  }

  return make2158(void 0);
};
