// Metro 2359 · useRowTransitions
module.exports = function(H) {
  // F2360
  function make2360(env) {
    return H.capture(function module2359(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make16389(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useRowTransitions = make16390(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = make16391(void 0);
      return void 0;
    }, env);
  }

  // F16389 · reconcile
  function make16389(env) {
    return H.capture(function reconcile(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = H.scope(null);
              r1 = arg1;
              r6 = arg2;
              r0 = arg3;
              r2[0] = r0;
              r4 = arg4;
              r2[1] = r4;
              r7 = globalThis;
              r8 = H.globalValue("Map");
              r5 = r1.map;
              r3 = void 0;
              r0 = make26914(r3);
              r18 = Reflect.apply(r5, r1, [r0]);
              r5 = void 0;
              r19 = r5;
              r0 = Reflect.construct(r8, [r18]);
              r0 = H.isObject(r0) ? r0 : r5;
              r2[2] = r0;
              r5 = r6.map;
              r0 = make26915(r2);
              r0 = Reflect.apply(r5, r6, [r0]);
              if (r4) { block = 90; continue; }
              return r0;
            case 90:
              handler = -1;
              r6 = H.globalValue("Set");
              r5 = r0.map;
              r4 = make26916(r3);
              r18 = Reflect.apply(r5, r0, [r4]);
              r5 = void 0;
              r19 = r5;
              r4 = Reflect.construct(r6, [r18]);
              r4 = H.isObject(r4) ? r4 : r5;
              r2[3] = r4;
              r4 = r1.filter;
              r2 = make26917(r2);
              r5 = Reflect.apply(r4, r1, [r2]);
              r4 = r5.sort;
              r2 = make26918(r3);
              r2 = Reflect.apply(r4, r5, [r2]);
              r6 = r2;
              r4 = H.begin(r6);
              r5 = 0;
              r2 = "exit";
            case 174:
              handler = -1;
              r8 = r6;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r8 = r4;
              if (r8 === r3) { block = 273; continue; }
              handler = 266;
              r10 = r0.splice;
              r12 = H.globalValue("Math");
              r9 = r12.max;
              r15 = H.globalValue("Math");
              r14 = r15.min;
              r13 = r11.slot;
              r8 = r0.length;
              r8 = Reflect.apply(r14, r15, [r13, r8]);
              r9 = Reflect.apply(r9, r12, [r5, r8]);
              r8 = {};
              r18 = r8;
              r17 = r11;
              r11 = H.spread(r18, r17);
              H.own(r8, "phase", r2);
              r8 = Reflect.apply(r10, r0, [r9, r5, r8]);
              block = 174; continue;
            case 266:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 273:
              handler = -1;
              r2 = env;
              r2 = r2[3];
              r2 = Reflect.apply(r2, r3, [r1, r0]);
              if (!r2) { block = 292; continue; }
              r0 = r1;
            case 292:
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

  // F16390 · useRowTransitions
  function make16390(env) {
    return H.capture(function useRowTransitions(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r8 = H.scope(env);
              r7 = arg1;
              r8[0] = r7;
              r6 = arg2;
              r8[1] = r6;
              r13 = arg3;
              r8[2] = r13;
              r9 = void 0;
              r10 = void 0;
              r2 = r0[0];
              r1 = r0[1];
              r1 = r1[1];
              r1 = Reflect.apply(r2, r9, [r1]);
              r2 = r1.c;
              r1 = 17;
              r3 = Reflect.apply(r2, r9, [r1]);
              r1 = r3[0];
              if (!(r1 === r7)) { block = 83; continue; }
              r1 = r3[1];
              if (!(r1 === r6)) { block = 83; continue; }
              r2 = r3[2];
              block = 111; continue;
            case 83:
              handler = -1;
              r1 = make26919(r8);
              r4 = 0;
              r3[r4] = r7;
              r4 = 1;
              r3[r4] = r6;
              r4 = 2;
              r3[r4] = r1;
              r2 = r1;
            case 111:
              handler = -1;
              r0 = r0[2];
              r1 = r0.useState;
              r2 = Reflect.apply(r1, r9, [r2]);
              r11 = r2;
              r1 = H.begin(r11);
              r2 = r11;
              step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
              r2 = r1;
              r2 = r2 === r9;
              r5 = void 0;
              if (r2) { block = 153; continue; }
              r5 = r4;
            case 153:
              handler = -1;
              r4 = void 0;
              if (r2) { block = 183; continue; }
              step = H.next(r1); if (step) { r12 = step.value; } else { r1 = r12 = void 0; };
              r11 = r1;
              r11 = r11 === r9;
              r4 = void 0;
              r2 = r11;
              if (r11) { block = 183; continue; }
              r4 = r12;
              r2 = r11;
            case 183:
              handler = -1;
              r8[3] = r4;
              if (r2) { block = 193; continue; }
              H.close(r1, false);
            case 193:
              handler = -1;
              r1 = r3[3];
              if (!(r1 === r13)) { block = 227; continue; }
              r1 = r3[4];
              if (!(r1 === r7)) { block = 227; continue; }
              r1 = r3[5];
              if (!(r1 === r6)) { block = 227; continue; }
              r2 = r3[6];
              r1 = r3[7];
              block = 289; continue;
            case 227:
              handler = -1;
              r4 = make26920(r8);
              r11 = [];
              r11[0] = r13;
              r11[1] = r7;
              r11[2] = r6;
              r12 = 3;
              r3[r12] = r13;
              r12 = 4;
              r3[r12] = r7;
              r12 = 5;
              r3[r12] = r6;
              r12 = 6;
              r3[r12] = r4;
              r12 = 7;
              r3[r12] = r11;
              r1 = r11;
              r2 = r4;
            case 289:
              handler = -1;
              r0 = r0.useEffect;
              r0 = Reflect.apply(r0, r9, [r2, r1]);
              r2 = r3[8];
              r0 = globalThis;
              r11 = H.globalValue("Symbol");
              r4 = r11.for;
              r1 = "react.memo_cache_sentinel";
              r1 = Reflect.apply(r4, r11, [r1]);
              if (r2 === r1) { block = 336; continue; }
              r2 = r3[8];
              block = 351; continue;
            case 336:
              handler = -1;
              r1 = make26921(r8);
              r4 = 8;
              r3[r4] = r1;
              r2 = r1;
            case 351:
              handler = -1;
              r1 = r3[9];
              if (!(r1 === r7)) { block = 373; continue; }
              r1 = r3[10];
              if (!(r1 === r6)) { block = 373; continue; }
              r4 = r3[11];
              block = 464; continue;
            case 373:
              handler = -1;
              r1 = r3[12];
              if (!(r1 === r6)) { block = 387; continue; }
              r1 = r3[13];
              block = 409; continue;
            case 387:
              handler = -1;
              r8 = make26922(r8);
              r11 = 12;
              r3[r11] = r6;
              r11 = 13;
              r3[r11] = r8;
              r1 = r8;
            case 409:
              handler = -1;
              r8 = H.globalValue("Map");
              r0 = r7.map;
              r17 = Reflect.apply(r0, r7, [r1]);
              r1 = void 0;
              r18 = r1;
              r0 = Reflect.construct(r8, [r17]);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = 9;
              r3[r1] = r7;
              r1 = 10;
              r3[r1] = r6;
              r1 = 11;
              r3[r1] = r0;
              r4 = r0;
            case 464:
              handler = -1;
              r0 = r3[14];
              if (!(r0 === r5)) { block = 489; continue; }
              r0 = r3[15];
              if (!(r0 === r4)) { block = 489; continue; }
              r0 = r3[16];
              block = 638; continue;
            case 489:
              handler = -1;
              r6 = [];
              r8 = r5;
              r7 = H.begin(r8);
              r1 = null;
            case 501:
              handler = -1;
              r11 = r8;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r12 = r7;
              if (r12 === r9) { block = 600; continue; }
              handler = 593;
              r10 = r11;
              r12 = r4.get;
              r11 = r11.key;
              r14 = Reflect.apply(r12, r4, [r11]);
              if (!(r14 == r1)) { block = 546; continue; }
              r11 = r10;
              r14 = r11.snapshot;
            case 546:
              handler = 593;
              r12 = r6.push;
              r11 = {key: null, item: null, phase: null};
              r13 = r10;
              r15 = r13.key;
              r11.key = r15;
              r11.item = r14;
              r13 = r13.phase;
              r11.phase = r13;
              r11 = Reflect.apply(r12, r6, [r11]);
              block = 501; continue;
            case 593:
              handler = -1;
              r1 = caught;
              H.close(r7, true);
              throw r1;
            case 600:
              handler = -1;
              r1 = {rows: null, drop: null};
              r1.rows = r6;
              r1.drop = r2;
              r2 = 14;
              r3[r2] = r5;
              r2 = 15;
              r3[r2] = r4;
              r2 = 16;
              r3[r2] = r1;
              r0 = r1;
            case 638:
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

  // F16391 · sameShape
  function make16391(env) {
    return H.capture(function sameShape(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r3 = arg1;
      r0 = arg2;
      r1[0] = r0;
      r2 = r3.length;
      r0 = r0.length;
      r0 = r2 === r0;
      if (r0) {
        r2 = r3.every;
        r1 = make26923(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F26914
  function make26914(env) {
    return H.capture(function fn26914(arg1) {
      const get_key = arg1.key;
      const value = [];
      value[0] = get_key;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F26915
  function make26915(env) {
    return H.capture(function fn26915(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r2 = arg1;
      r3 = r1[0];
      r0 = void 0;
      r5 = Reflect.apply(r3, r0, [r2]);
      r4 = r1[2];
      r3 = r4.get;
      r3 = Reflect.apply(r3, r4, [r5]);
      r1 = r1[1];
      r4 = "idle";
      if (r1) {
        r8 = "enter";
        r1 = r8;
        if (r3) {
          r7 = r3.phase;
          r6 = "exit";
          r1 = r8;
          if (!(r7 === r6)) {
            r1 = r3.phase;
          }
        }
        r4 = r1;
      }
      r3 = arg2;
      r1 = {key: null, phase: null, slot: null, snapshot: null};
      r1.key = r5;
      r1.phase = r4;
      r1.slot = r3;
      r1.snapshot = r2;
      return r1;
    }, env);
  }

  // F26916
  function make26916(env) {
    return H.capture(function fn26916(arg1) {
      return arg1.key;
    }, env);
  }

  // F26917
  function make26917(env) {
    return H.capture(function fn26917(arg1) {
      const value = env[3];
      const get_has = value.has;
      const get_key = arg1.key;
      const value2 = Reflect.apply(get_has, value, [get_key]);
      return !value2;
    }, env);
  }

  // F26918
  function make26918(env) {
    return H.capture(function fn26918(arg1, arg2) {
      const get_slot = arg1.slot;
      const get_slot2 = arg2.slot;
      return get_slot - get_slot2;
    }, env);
  }

  // F26919 · t0
  function make26919(env) {
    return H.capture(function t0() {
      const value = env[0];
      const get_map = value.map;
      const value2 = make33955(env);
      return Reflect.apply(get_map, value, [value2]);
    }, env);
  }

  // F26920 · t1
  function make26920(env) {
    return H.capture(function t1() {
      const value = env[3];
      const value2 = make33956(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F26921 · t3
  function make26921(env) {
    return H.capture(function t3(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[3];
      const value2 = make33957(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F26922 · _t
  function make26922(env) {
    return H.capture(function _t(arg1) {
      const value = env[1];
      const value2 = value(arg1);
      const value3 = [];
      value3[0] = value2;
      value3[1] = arg1;
      return value3;
    }, env);
  }

  // F26923
  function make26923(env) {
    return H.capture(function fn26923(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = env;
      r4 = r2[0];
      r2 = arg2;
      r2 = r4[r2];
      r5 = r3.key;
      r4 = r2.key;
      r0 = r5 === r4;
      if (r0) {
        r5 = r3.phase;
        r4 = r2.phase;
        r0 = r5 === r4;
      }
      if (r0) {
        r3 = r3.slot;
        r2 = r2.slot;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F33955
  function make33955(env) {
    return H.capture(function fn33955(arg1, arg2) {
      const value = {key: null, phase: "idle", slot: null, snapshot: null};
      const value2 = env[1];
      const value3 = value2(arg1);
      value.key = value3;
      value.slot = arg2;
      value.snapshot = arg1;
      return value;
    }, env);
  }

  // F33956
  function make33956(env) {
    return H.capture(function fn33956(arg1) {
      const get_p = env.p;
      const value = get_p[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[2];
      return value(arg1, value2, value3, value4);
    }, env);
  }

  // F33957
  function make33957(env) {
    return H.capture(function fn33957(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = arg1;
      r2 = r3.some;
      r0 = make37378(r1);
      r2 = Reflect.apply(r2, r3, [r0]);
      r0 = r3;
      if (r2) {
        r2 = r3.filter;
        r1 = make37379(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F37378
  function make37378(env) {
    return H.capture(function fn37378(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.key;
      r3 = env;
      r3 = r3[0];
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.phase;
        r2 = "exit";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F37379
  function make37379(env) {
    return H.capture(function fn37379(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.key;
      r3 = env;
      r3 = r3[0];
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.phase;
        r2 = "exit";
        r0 = r3 === r2;
      }
      r0 = !r0;
      return r0;
    }, env);
  }

  return make2360(void 0);
};
