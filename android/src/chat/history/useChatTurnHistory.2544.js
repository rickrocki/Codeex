// Metro 2544 · useChatTurnHistory
module.exports = function(H) {
  // F2545
  function make2545(env) {
    return H.capture(function module2544(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make17359(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatTurnHistory = make17358(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17358 · useChatTurnHistory
  function make17358(env) {
    return H.capture(function useChatTurnHistory(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = H.scope(env);
            r9 = arg1;
            r5[0] = r9;
            r8 = arg2;
            r5[1] = r8;
            r10 = arg3;
            r5[2] = r10;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[1];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.c;
            r0 = 5;
            r7 = Reflect.apply(r3, r1, [r0]);
            r3 = r7[0];
            if (!(r3 === r10)) { block = 93; continue; }
            r3 = r7[1];
            if (!(r3 === r9)) { block = 93; continue; }
            r3 = r7[2];
            if (!(r3 === r8)) { block = 93; continue; }
            r4 = r7[3];
            r3 = r7[4];
            block = 154; continue;
          case 93:
            r5 = make27816(r5);
            r6 = [];
            r6[0] = r9;
            r6[1] = r8;
            r6[2] = r10;
            r0 = 0;
            r7[r0] = r10;
            r0 = 1;
            r7[r0] = r9;
            r0 = 2;
            r7[r0] = r8;
            r0 = 3;
            r7[r0] = r5;
            r0 = 4;
            r7[r0] = r6;
            r3 = r6;
            r4 = r5;
          case 154:
            r2 = r2[2];
            r2 = r2.useEffect;
            r2 = Reflect.apply(r2, r1, [r4, r3]);
            return r1;
        }
      }
    }, env);
  }

  // F17359 · _temp
  function make17359(env) {
    return H.capture(function _temp(arg1) {
      const get_type = arg1.type;
      return get_type === "tool-call";
    }, env);
  }

  // F27816 · t0
  function make27816(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r0 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r1 = r10[0];
              r6 = r1;
              r2 = H.begin(r6);
              r5 = env.p;
              r4 = null;
              r3 = "assistant";
              r1 = "running";
            case 34:
              handler = -1;
              r11 = r6;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r12 = r2;
              if (r12 === r0) { block = 280; continue; }
              handler = 273;
              r9 = r11;
              r11 = r11.turnLifecycle;
              r8 = r11;
              if (!r11) { block = 268; continue; }
              r11 = r8;
              r11 = r11.state;
              if (r11 === r1) { block = 268; continue; }
              r11 = r10[1];
              r14 = r11.current;
              r13 = r14.set;
              r11 = r8;
              r12 = r11.turn;
              r11 = r11.state;
              r11 = Reflect.apply(r13, r14, [r12, r11]);
              r11 = r9;
              r11 = r11.role;
              if (!(r11 === r3)) { block = 263; continue; }
              r11 = r9;
              r11 = r11.kind;
              if (r11) { block = 263; continue; }
              r11 = r9;
              r14 = r11.blocks;
              r12 = r14 == r4;
              r11 = void 0;
              if (r12) { block = 175; continue; }
              r13 = r14.some;
              r12 = r5[3];
              r11 = Reflect.apply(r13, r14, [r12]);
            case 175:
              handler = 273;
              if (r11) { block = 263; continue; }
              r11 = r10[2];
              r14 = r11.current;
              r13 = r14.get;
              r12 = r8;
              r12 = r12.turn;
              r12 = Reflect.apply(r13, r14, [r12]);
              r7 = r12;
              if (!r12) { block = 231; continue; }
              r12 = r9;
              r13 = r12.seq;
              r12 = r7;
              r12 = r12.seq;
              if (!(r13 > r12)) { block = 258; continue; }
            case 231:
              handler = 273;
              r14 = r11.current;
              r13 = r14.set;
              r11 = r8;
              r12 = r11.turn;
              r11 = r9;
              r11 = Reflect.apply(r13, r14, [r12, r11]);
            case 258:
              handler = 273;
              block = 34; continue;
            case 263:
              handler = 273;
              block = 34; continue;
            case 268:
              handler = 273;
              block = 34; continue;
            case 273:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 280:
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

  return make2545(void 0);
};
