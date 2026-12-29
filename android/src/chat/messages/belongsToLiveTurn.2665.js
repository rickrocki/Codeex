// Metro 2665 · belongsToLiveTurn
module.exports = function(H) {
  // F2666
  function make2666(env) {
    return H.capture(function module2665(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.belongsToLiveTurn = make17864(void 0);
      exports.neighbourOf = make17860(void 0);
      exports.neighbourOfCached = make17861(scope);
      exports.showLiveMessageActions = make17865(void 0);
      exports.showMessageActions = make17863(void 0);
      exports.turnContinuesAfter = make17862(void 0);
      const global_WeakMap = H.globalValue("WeakMap");
      const value2 = Reflect.construct(global_WeakMap, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      return void 0;
    }, env);
  }

  // F17860 · neighbourOf
  function make17860(env) {
    return H.capture(function neighbourOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r1 = r4.item;
      r2 = void 0;
      if (r1) {
        r1 = r4.item;
        r1 = r1.role;
        r2 = void 0;
        if (!(r1 === r2)) {
          r1 = r4.item;
          r2 = r1.role;
        }
      }
      r1 = {kind: null, role: null};
      r3 = r4.kind;
      r1.kind = r3;
      r1.role = r2;
      r2 = r4.turn;
      if (!(typeof r2 === "number")) {
        r2 = {};
      } else {
        r3 = {turn: null};
        r4 = r4.turn;
        r3.turn = r4;
        r2 = r3;
      }
      r6 = r1;
      r5 = r2;
      r2 = H.spread(r6, r5);
      return r1;
    }, env);
  }

  // F17861 · neighbourOfCached
  function make17861(env) {
    return H.capture(function neighbourOfCached(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r0 = void 0;
            if (r6) { block = 10; continue; }
            return r0;
          case 10:
            r9 = r6.kind;
            r1 = r6.item;
            r8 = void 0;
            if (!r1) { block = 51; continue; }
            r1 = r6.item;
            r1 = r1.role;
            r8 = void 0;
            if (r1 === r0) { block = 51; continue; }
            r1 = r6.item;
            r8 = r1.role;
          case 51:
            r1 = r6.turn;
            r7 = void 0;
            if (!(typeof r1 === "number")) { block = 71; continue; }
            r7 = r6.turn;
          case 71:
            r1 = env;
            r5 = r1[0];
            r1 = r5.get;
            r1 = Reflect.apply(r1, r5, [r6]);
            if (!r1) { block = 121; continue; }
            r2 = r1.kind;
            if (!(r2 === r9)) { block = 121; continue; }
            r2 = r1.role;
            if (!(r2 === r8)) { block = 121; continue; }
            r2 = r1.turn;
            if (r2 === r7) { block = 268; continue; }
          case 121:
            r2 = void 0;
            if (!r6) { block = 229; continue; }
            r3 = r6.item;
            r4 = void 0;
            if (!r3) { block = 162; continue; }
            r3 = r6.item;
            r3 = r3.role;
            r4 = void 0;
            if (r3 === r0) { block = 162; continue; }
            r3 = r6.item;
            r4 = r3.role;
          case 162:
            r3 = {kind: null, role: null};
            r10 = r6.kind;
            r3.kind = r10;
            r3.role = r4;
            r4 = r6.turn;
            if (typeof r4 === "number") { block = 198; continue; }
            r4 = {};
            block = 216; continue;
          case 198:
            r10 = {turn: null};
            r11 = r6.turn;
            r10.turn = r11;
            r4 = r10;
          case 216:
            r13 = r3;
            r12 = r4;
            r4 = H.spread(r13, r12);
            r2 = r3;
          case 229:
            r4 = r5.set;
            r3 = {kind: null, role: null, turn: null, value: null};
            r3.kind = r9;
            r3.role = r8;
            r3.turn = r7;
            r3.value = r2;
            r3 = Reflect.apply(r4, r5, [r6, r3]);
            return r2;
          case 268:
            r1 = r1.value;
            return r1;
        }
      }
    }, env);
  }

  // F17862 · turnContinuesAfter
  function make17862(env) {
    return H.capture(function turnContinuesAfter(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (r2) { block = 10; continue; }
            r0 = false;
            return r0;
          case 10:
            r4 = r2.kind;
            r3 = "turn-process";
            if (r4 === r3) { block = 56; continue; }
            r4 = r2.kind;
            r3 = "message";
            r0 = r4 === r3;
            if (!r0) { block = 54; continue; }
            r4 = r2.role;
            r3 = "assistant";
            r0 = r4 === r3;
          case 54:
            return r0;
          case 56:
            r3 = r2.turn;
            if (!(typeof r3 === "number")) { block = 80; continue; }
            r3 = arg2;
            if (typeof r3 === "number") { block = 84; continue; }
          case 80:
            r0 = true;
            return r0;
          case 84:
            r2 = r2.turn;
            r0 = r2 === r3;
            return r0;
        }
      }
    }, env);
  }

  // F17863 · showMessageActions
  function make17863(env) {
    return H.capture(function showMessageActions(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r6 = "assistant";
      r4 = arg1;
      r2 = r4 === r6;
      if (r2) {
        r4 = arg2;
        r0 = false;
        if (r4) {
          r7 = r4.kind;
          r5 = "turn-process";
          if (!(r7 === r5)) {
            r7 = r4.kind;
            r5 = "message";
            r1 = r7 === r5;
            if (r1) {
              r5 = r4.role;
              r1 = r5 === r6;
            }
            r0 = r1;
          } else {
            r5 = r4.turn;
            r0 = true;
            if (!(!(typeof r5 === "number"))) {
              r5 = arg3;
              r0 = true;
              if (!(!(typeof r5 === "number"))) {
                r4 = r4.turn;
                r0 = r4 === r5;
              }
            }
          }
        }
        r2 = !r0;
      }
      return r2;
    }, env);
  }

  // F17864 · belongsToLiveTurn
  function make17864(env) {
    return H.capture(function belongsToLiveTurn(arg1, arg2) {
      var r0, r1, r2, r3;
      r3 = arg2;
      if (!(!(typeof r3 === "number"))) {
        r2 = arg1;
        r0 = typeof r2 === "number";
        if (!(!(typeof r2 === "number"))) {
          r0 = r2 === r3;
        }
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F17865 · showLiveMessageActions
  function make17865(env) {
    return H.capture(function showLiveMessageActions(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      r5 = arg3;
      r7 = "assistant";
      r4 = arg1;
      r1 = r4 === r7;
      if (r1) {
        r4 = arg2;
        r0 = false;
        if (r4) {
          r8 = r4.kind;
          r6 = "turn-process";
          if (!(r8 === r6)) {
            r8 = r4.kind;
            r6 = "message";
            r2 = r8 === r6;
            if (r2) {
              r6 = r4.role;
              r2 = r6 === r7;
            }
            r0 = r2;
          } else {
            r6 = r4.turn;
            r0 = true;
            if (!(!(typeof r6 === "number"))) {
              r0 = true;
              if (!(!(typeof r5 === "number"))) {
                r4 = r4.turn;
                r0 = r4 === r5;
              }
            }
          }
        }
        r1 = !r0;
      }
      if (!(r1)) {
        r1 = false;
        return r1;
      }
      r4 = arg4;
      r6 = r4.running;
      r1 = true;
      if (!(r6)) {
        return r1;
      }
      r6 = r4.isLastRow;
      if (!(r6)) {
        return r1;
      }
      r4 = r4.turn;
      r1 = true;
      if (!(!(typeof r4 === "number"))) {
        r0 = typeof r5 === "number";
        if (!(!(typeof r5 === "number"))) {
          r0 = r5 === r4;
        }
        r1 = r0;
      }
      r1 = !r1;
      return r1;
    }, env);
  }

  return make2666(void 0);
};
