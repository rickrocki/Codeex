// Metro 1469 · newerTurnLifecycle
module.exports = function(H) {
  // F1470
  function make1470(env) {
    return H.capture(function module1469(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_newerTurnLifecycle = make10477(void 0);
      scope[0] = fn_newerTurnLifecycle;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.latestTurnLifecycle = make10478(scope);
      exports.newerTurnLifecycle = fn_newerTurnLifecycle;
      exports.turnLifecyclesOf = make10479(scope);
      return void 0;
    }, env);
  }

  // F10477 · newerTurnLifecycle
  function make10477(env) {
    return H.capture(function newerTurnLifecycle(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = arg1;
            r1 = arg2;
            if (r1) { block = 11; continue; }
            return r0;
          case 11:
            if (r0) { block = 16; continue; }
            return r1;
          case 16:
            r3 = r1.turn;
            r2 = r0.turn;
            if (!(r3 === r2)) { block = 110; continue; }
            r2 = r0.state;
            r3 = "running";
            if (r2 === r3) { block = 52; continue; }
            r2 = r1.state;
            if (r2 === r3) { block = 108; continue; }
          case 52:
            r4 = r1.seq;
            r2 = r0.seq;
            if (!(r4 === r2)) { block = 84; continue; }
            r2 = r0.state;
            if (!(r2 === r3)) { block = 84; continue; }
            r2 = r1.state;
            if (!(r2 === r3)) { block = 106; continue; }
          case 84:
            r4 = r1.seq;
            r3 = r0.seq;
            r2 = r0;
            if (!(r4 > r3)) { block = 104; continue; }
            r2 = r1;
          case 104:
            return r2;
          case 106:
            return r1;
          case 108:
            return r0;
          case 110:
            r3 = r1.turn;
            r2 = r0.turn;
            if (!(r3 > r2)) { block = 127; continue; }
            r0 = r1;
          case 127:
            return r0;
        }
      }
    }, env);
  }

  // F10478 · latestTurnLifecycle
  function make10478(env) {
    return H.capture(function latestTurnLifecycle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r3 = void 0;
              r0 = void 0;
              r1 = arg1;
              r2 = H.begin(r1);
            case 13:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 55; continue; }
              handler = 48;
              r7 = r4[0];
              r6 = r0;
              r5 = r5.turnLifecycle;
              r0 = Reflect.apply(r7, r3, [r6, r5]);
              block = 13; continue;
            case 48:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 55:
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

  // F10479 · turnLifecyclesOf
  function make10479(env) {
    return H.capture(function turnLifecyclesOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r3 = void 0;
              r5 = void 0;
              r4 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r13 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = arg1;
              r2 = H.begin(r1);
            case 38:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r3) { block = 140; continue; }
              handler = 133;
              r5 = r7;
              r7 = r7.turnLifecycle;
              if (r7) { block = 66; continue; }
              block = 38; continue;
            case 66:
              handler = 133;
              r9 = r6[0];
              r10 = r0.get;
              r7 = r5;
              r8 = r7.turnLifecycle;
              r8 = r8.turn;
              r8 = Reflect.apply(r10, r0, [r8]);
              r7 = r7.turnLifecycle;
              r7 = Reflect.apply(r9, r3, [r8, r7]);
              r4 = r7;
              if (!r7) { block = 131; continue; }
              r9 = r0.set;
              r8 = r4;
              r7 = r8.turn;
              r7 = Reflect.apply(r9, r0, [r7, r8]);
            case 131:
              handler = 133;
              block = 38; continue;
            case 133:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 140:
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

  return make1470(void 0);
};
