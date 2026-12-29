// Metro 2542 · presentationOfTurn
module.exports = function(H) {
  // F2543
  function make2543(env) {
    return H.capture(function module2542(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make17351(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.presentationOfTurn = make17354(void 0);
      exports.versionIndexOf = make17350(scope);
      exports.versionOfTurn = make17353(void 0);
      exports.versionsForTurn = make17355(void 0);
      exports.versionsOfPath = make17352(scope);
      const value2 = [];
      scope[0] = value2;
      const global_WeakMap = H.globalValue("WeakMap");
      const value3 = Reflect.construct(global_WeakMap, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[1] = value4;
      return void 0;
    }, env);
  }

  // F17350 · versionIndexOf
  function make17350(env) {
    return H.capture(function versionIndexOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = arg1;
      r4 = r2[1];
      r1 = r4.get;
      r1 = Reflect.apply(r1, r4, [r5]);
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r2 = r2[2];
        r2 = Reflect.apply(r2, r0, [r5]);
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r2]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F17351 · buildIndex
  function make17351(env) {
    return H.capture(function buildIndex(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r4 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r1 = globalThis;
              r0 = H.globalValue("Map");
              r2 = void 0;
              r18 = r2;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r2;
              r3 = H.globalValue("Array");
              r2 = r3.from;
              r1 = r5.keys;
              r1 = Reflect.apply(r1, r5, []);
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.sort;
              r1 = make27796(r4);
              r1 = Reflect.apply(r2, r3, [r1]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 1;
            case 85:
              handler = -1;
              r10 = r3;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r4) { block = 284; continue; }
              handler = 277;
              r9 = r11;
              r10 = r5.get;
              r10 = Reflect.apply(r10, r5, [r11]);
              r8 = r10;
              if (r10 === r4) { block = 272; continue; }
              r12 = r8;
              r10 = r12;
              r11 = H.begin(r10);
            case 134:
              handler = 277;
              r12 = r10;
              step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
              r13 = r11;
              if (r13 === r4) { block = 267; continue; }
              handler = 260;
              r7 = r12;
              r13 = r0.get;
              r12 = r12.path;
              r12 = Reflect.apply(r13, r0, [r12]);
              r6 = r12;
              if (r12 === r4) { block = 214; continue; }
              r14 = r6;
              r13 = r14.push;
              r12 = {turn: null, version: null};
              r15 = r9;
              r12.turn = r15;
              r15 = r14.length;
              r15 = r15 + r1;
              r12.version = r15;
              r12 = Reflect.apply(r13, r14, [r12]);
              block = 258; continue;
            case 214:
              handler = 260;
              r14 = r0.set;
              r12 = r7;
              r13 = r12.path;
              r15 = {turn: null, version: 1};
              r12 = r9;
              r15.turn = r12;
              r12 = [];
              r12[0] = r15;
              r12 = Reflect.apply(r14, r0, [r13, r12]);
            case 258:
              handler = 260;
              block = 134; continue;
            case 260:
              handler = 277;
              r10 = caught;
              H.close(r11, true);
              throw r10;
            case 267:
              handler = 277;
              block = 85; continue;
            case 272:
              handler = 277;
              block = 85; continue;
            case 277:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 284:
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

  // F17352 · versionsOfPath
  function make17352(env) {
    return H.capture(function versionsOfPath(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = r3.get;
      r1 = arg2;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = env;
        r1 = r2[0];
      }
      return r1;
    }, env);
  }

  // F17353 · versionOfTurn
  function make17353(env) {
    return H.capture(function versionOfTurn(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r4 = arg3;
              r3 = void 0;
              r0 = void 0;
              r2 = r5.get;
              r1 = arg2;
              r5 = Reflect.apply(r2, r5, [r1]);
              if (r5 === r3) { block = 85; continue; }
              r2 = r5;
              r1 = H.begin(r2);
            case 33:
              handler = -1;
              r5 = r2;
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r6 = r1;
              if (r6 === r3) { block = 81; continue; }
              handler = 74;
              r0 = r5;
              r5 = r5.turn;
              if (r5 === r4) { block = 61; continue; }
              block = 33; continue;
            case 61:
              handler = 74;
              r0 = r0.version;
              handler = -1;
              r2 = r1;
              H.close(r2, false);
              return r0;
            case 74:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 81:
              handler = -1;
              r0 = 0;
              return r0;
            case 85:
              handler = -1;
              r0 = 0;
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

  // F17354 · presentationOfTurn
  function make17354(env) {
    return H.capture(function presentationOfTurn(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "turn-", [arg1]);
    }, env);
  }

  // F17355 · versionsForTurn
  function make17355(env) {
    return H.capture(function versionsForTurn(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = H.scope(env);
              r5 = arg1;
              r1 = arg2;
              r6[0] = r1;
              r4 = void 0;
              r0 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r3 = arg3;
              r2 = H.begin(r3);
              r1 = 2;
            case 32:
              handler = -1;
              r10 = r3;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r4) { block = 131; continue; }
              handler = 124;
              r9 = r11;
              r10 = r5.get;
              r10 = Reflect.apply(r10, r5, [r11]);
              r8 = r10;
              if (r10 === r4) { block = 122; continue; }
              r12 = r8;
              r11 = r12.filter;
              r10 = make27797(r6);
              r10 = Reflect.apply(r11, r12, [r10]);
              r7 = r10;
              r10 = r10.length;
              if (r10 < r1) { block = 120; continue; }
              r10 = r0;
              if (!(r10 === r4)) { block = 105; continue; }
              r0 = {};
            case 105:
              handler = 124;
              r12 = r0;
              r11 = r9;
              r10 = r7;
              r12[r11] = r10;
              block = 32; continue;
            case 120:
              handler = 124;
              block = 32; continue;
            case 122:
              handler = 124;
              block = 32; continue;
            case 124:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 131:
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

  // F27796
  function make27796(env) {
    return H.capture(function fn27796(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  // F27797
  function make27797(env) {
    return H.capture(function fn27797(arg1) {
      const get_turn = arg1.turn;
      const value = env[0];
      return get_turn <= value;
    }, env);
  }

  return make2543(void 0);
};
