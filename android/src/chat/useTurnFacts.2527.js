// Metro 2527 · useTurnFacts
module.exports = function(H) {
  // F2528
  function make2528(env) {
    return H.capture(function module2527(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useTurnFacts = make17271(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[3] = value4;
      return void 0;
    }, env);
  }

  // F17271 · useTurnFacts
  function make17271(env) {
    return H.capture(function useTurnFacts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r7 = H.scope(env);
            r9 = arg1;
            r7[0] = r9;
            r6 = r5[0];
            r4 = r5[1];
            r4 = r4[1];
            r2 = void 0;
            r4 = Reflect.apply(r6, r2, [r4]);
            r4 = r4.c;
            r0 = 7;
            r6 = Reflect.apply(r4, r2, [r0]);
            r4 = r6[0];
            if (!(r4 === r9)) { block = 59; continue; }
            r8 = r6[1];
            block = 80; continue;
          case 59:
            r4 = make27731(r7);
            r0 = 0;
            r6[r0] = r9;
            r0 = 1;
            r6[r0] = r4;
            r8 = r4;
          case 80:
            r4 = r5[2];
            r4 = r4.useState;
            r4 = Reflect.apply(r4, r2, [r8]);
            r11 = r4;
            r8 = H.begin(r11);
            r4 = r11;
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r4 = r8;
            r1 = r4 === r2;
            r4 = void 0;
            if (r1) { block = 122; continue; }
            r4 = r10;
          case 122:
            r10 = void 0;
            if (r1) { block = 152; continue; }
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r12 = r8;
            r3 = r12 === r2;
            r10 = void 0;
            r1 = r3;
            if (r3) { block = 152; continue; }
            r10 = r11;
            r1 = r3;
          case 152:
            r7[1] = r10;
            if (r1) { block = 162; continue; }
            H.close(r8, false);
          case 162:
            r8 = r6[2];
            if (!(r8 === r9)) { block = 176; continue; }
            r8 = r6[3];
            block = 198; continue;
          case 176:
            r7 = make27732(r7);
            r0 = 2;
            r6[r0] = r9;
            r0 = 3;
            r6[r0] = r7;
            r8 = r7;
          case 198:
            r7 = r4.scope;
            if (r7 === r9) { block = 214; continue; }
            r7 = r5[3];
            block = 220; continue;
          case 214:
            r7 = r4.turns;
          case 220:
            r4 = r6[4];
            if (!(r4 === r8)) { block = 242; continue; }
            r4 = r6[5];
            if (!(r4 === r7)) { block = 242; continue; }
            r4 = r6[6];
            block = 280; continue;
          case 242:
            r5 = {turnFactsByTurn: null, applyTurnFacts: null};
            r5.turnFactsByTurn = r7;
            r5.applyTurnFacts = r8;
            r0 = 4;
            r6[r0] = r8;
            r0 = 5;
            r6[r0] = r7;
            r0 = 6;
            r6[r0] = r5;
            r4 = r5;
          case 280:
            return r4;
        }
      }
    }, env);
  }

  // F27731 · t0
  function make27731(env) {
    return H.capture(function t0() {
      const value = {scope: null, turns: null};
      const value2 = env[0];
      value.scope = value2;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      value.turns = value4;
      return value;
    }, env);
  }

  // F27732 · t1
  function make27732(env) {
    return H.capture(function t1(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[1];
      const value2 = make34451(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F34451
  function make34451(env) {
    return H.capture(function fn34451(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = r1.scope;
            r3 = env.p;
            r4 = r3[0];
            if (r2 === r4) { block = 45; continue; }
            r2 = globalThis;
            r2 = H.globalValue("Map");
            r3 = void 0;
            r10 = r3;
            r2 = Reflect.construct(r2, []);
            r6 = H.isObject(r2) ? r2 : r3;
            block = 51; continue;
          case 45:
            r6 = r1.turns;
          case 51:
            r2 = env;
            r3 = env.p.p;
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[2];
            r0 = void 0;
            r3 = Reflect.apply(r5, r0, [r3]);
            r5 = r3.foldTurnFacts;
            r3 = r2[0];
            r2 = r2[1];
            r3 = Reflect.apply(r5, r0, [r6, r3, r2]);
            r2 = r1.scope;
            if (!(r2 === r4)) { block = 117; continue; }
            r2 = r1.turns;
            if (r3 === r2) { block = 134; continue; }
          case 117:
            r2 = {scope: null, turns: null};
            r2.scope = r4;
            r2.turns = r3;
            r1 = r2;
          case 134:
            return r1;
        }
      }
    }, env);
  }

  return make2528(void 0);
};
