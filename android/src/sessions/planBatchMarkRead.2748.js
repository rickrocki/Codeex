// Metro 2748 · planBatchMarkRead
module.exports = function(H) {
  // F2749
  function make2749(env) {
    return H.capture(function module2748(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.planBatchMarkRead = make18190(void 0);
      return void 0;
    }, env);
  }

  // F18190 · planBatchMarkRead
  function make18190(env) {
    return H.capture(function planBatchMarkRead(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r5 = arg2;
              r4 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r6 = void 0;
              r1 = [];
              r3 = r2.length;
              r0 = 0;
              if (r3 === r0) { block = 389; continue; }
              r0 = globalThis;
              r3 = H.globalValue("Map");
              r7 = void 0;
              r19 = r7;
              r3 = Reflect.construct(r3, []);
              r9 = H.isObject(r3) ? r3 : r7;
              r8 = r2;
              r3 = H.begin(r8);
              r7 = "";
              r2 = null;
            case 69:
              handler = -1;
              r13 = r8;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r14 = r3;
              if (r14 === r4) { block = 284; continue; }
              handler = 277;
              r12 = r13;
              r14 = r13.deviceId;
              if (!(r14 == r2)) { block = 101; continue; }
              r14 = r7;
            case 101:
              handler = 277;
              r11 = r14;
              r13 = r9.get;
              r13 = Reflect.apply(r13, r9, [r14]);
              r10 = r13;
              if (r13) { block = 177; continue; }
              r14 = {deviceId: null, all: null, unread: null};
              r15 = r11;
              r14.deviceId = r15;
              r13 = [];
              r14.all = r13;
              r13 = [];
              r14.unread = r13;
              r10 = r14;
              r13 = r9.set;
              r13 = Reflect.apply(r13, r9, [r15, r14]);
              r13 = r1.push;
              r13 = Reflect.apply(r13, r1, [r14]);
            case 177:
              handler = 277;
              r13 = r10;
              r16 = r13.all;
              r15 = r16.push;
              r13 = r12;
              r14 = r13.session;
              r14 = r14.sessionId;
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = r13.session;
              r13 = r13.completed;
              if (r13) { block = 240; continue; }
              r13 = r12;
              r13 = r13.session;
              r13 = r13.lastTurnError;
              if (!r13) { block = 272; continue; }
            case 240:
              handler = 277;
              r13 = r10;
              r15 = r13.unread;
              r14 = r15.push;
              r13 = r12;
              r13 = r13.session;
              r13 = r13.sessionId;
              r13 = Reflect.apply(r14, r15, [r13]);
            case 272:
              handler = 277;
              block = 69; continue;
            case 277:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 284:
              handler = -1;
              r0 = H.globalValue("Set");
              r2 = void 0;
              r19 = r2;
              r0 = Reflect.construct(r0, []);
              r2 = H.isObject(r0) ? r0 : r2;
              r0 = r1;
              r3 = H.begin(r0);
            case 311:
              handler = -1;
              r7 = r0;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r4) { block = 373; continue; }
              handler = 366;
              r6 = r7;
              r8 = r5.has;
              r7 = r7.deviceId;
              r7 = Reflect.apply(r8, r5, [r7]);
              if (!r7) { block = 364; continue; }
              r8 = r2.add;
              r7 = r6;
              r7 = r7.deviceId;
              r7 = Reflect.apply(r8, r2, [r7]);
            case 364:
              handler = 366;
              block = 311; continue;
            case 366:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 373:
              handler = -1;
              r0 = {entries: null, offline: null};
              r0.entries = r1;
              r0.offline = r2;
              return r0;
            case 389:
              handler = -1;
              r0 = {entries: null, offline: null};
              r0.entries = r1;
              r1 = globalThis;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r19 = r2;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r2;
              r0.offline = r1;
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

  return make2749(void 0);
};
