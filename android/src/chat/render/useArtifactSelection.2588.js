// Metro 2588 · useArtifactSelection
module.exports = function(H) {
  // F2589
  function make2589(env) {
    return H.capture(function module2588(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[4] = make17543(scope);
      const fn_subscribeArtifactSelection = make17544(scope);
      scope[5] = fn_subscribeArtifactSelection;
      const fn_getArtifactSelection = make17545(scope);
      scope[6] = fn_getArtifactSelection;
      const fn_selectionKeyOf = make17547(void 0);
      scope[7] = fn_selectionKeyOf;
      scope[8] = make17548(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.enterArtifactSelection = make17549(scope);
      exports.exitArtifactSelection = make17552(scope);
      exports.getArtifactSelection = fn_getArtifactSelection;
      exports.selectAllArtifacts = make17551(scope);
      exports.selectionKeyOf = fn_selectionKeyOf;
      exports.subscribeArtifactSelection = fn_subscribeArtifactSelection;
      exports.toggleArtifactSelection = make17550(scope);
      exports.useArtifactSelection = make17546(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      const value3 = {active: false, sessionId: "", files: null, available: null};
      const value4 = [];
      value3.files = value4;
      const value5 = [];
      value3.available = value5;
      scope[1] = value3;
      scope[2] = value3;
      const global_Set = H.globalValue("Set");
      const value6 = Reflect.construct(global_Set, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[3] = value7;
      return void 0;
    }, env);
  }

  // F17543 · publish
  function make17543(env) {
    return H.capture(function publish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r0[2] = r1;
              r0 = r0[3];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 22:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 49; continue; }
              handler = 42;
              r3 = Reflect.apply(r3, r0, []);
              block = 22; continue;
            case 42:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 49:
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

  // F17544 · subscribeArtifactSelection
  function make17544(env) {
    return H.capture(function subscribeArtifactSelection(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27961(scope);
    }, env);
  }

  // F17545 · getArtifactSelection
  function make17545(env) {
    return H.capture(function getArtifactSelection() {
      return env[2];
    }, env);
  }

  // F17546 · useArtifactSelection
  function make17546(env) {
    return H.capture(function useArtifactSelection() {
      const value = env[0];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[5];
      const value3 = env[6];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F17547 · selectionKeyOf
  function make17547(env) {
    return H.capture(function selectionKeyOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = arg1;
      r1 = r0.turn;
      r4 = 0;
      if (!(!(typeof r1 === "number"))) {
        r4 = r0.turn;
      }
      r3 = r0.path;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = "|";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      return r0;
    }, env);
  }

  // F17548 · mergeUnique
  function make17548(env) {
    return H.capture(function mergeUnique(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r1 = arg1;
              r4 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r3 = H.globalValue("Set");
              r2 = r1.map;
              r0 = r7[7];
              r10 = Reflect.apply(r2, r1, [r0]);
              r2 = void 0;
              r11 = r2;
              r0 = Reflect.construct(r3, [r10]);
              r3 = H.isObject(r0) ? r0 : r2;
              r0 = r1.slice;
              r0 = Reflect.apply(r0, r1, []);
              r1 = arg2;
              r2 = H.begin(r1);
            case 64:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 143; continue; }
              handler = 136;
              r6 = r9;
              r8 = r7[7];
              r9 = Reflect.apply(r8, r4, [r9]);
              r5 = r9;
              r8 = r3.has;
              r8 = Reflect.apply(r8, r3, [r9]);
              if (r8) { block = 134; continue; }
              r9 = r3.add;
              r8 = r5;
              r8 = Reflect.apply(r9, r3, [r8]);
              r9 = r0.push;
              r8 = r6;
              r8 = Reflect.apply(r9, r0, [r8]);
              block = 64; continue;
            case 134:
              handler = 136;
              block = 64; continue;
            case 136:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 143:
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

  // F17549 · enterArtifactSelection
  function make17549(env) {
    return H.capture(function enterArtifactSelection(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = arg1;
            r9 = arg2;
            r6 = arg3;
            r2 = r4[2];
            r2 = r2.active;
            if (!r2) { block = 38; continue; }
            r2 = r4[2];
            r2 = r2.sessionId;
            if (r2 === r7) { block = 99; continue; }
          case 38:
            r3 = r4[4];
            r2 = {active: true, sessionId: null, files: null, available: null};
            r2.sessionId = r7;
            r5 = [];
            r5[0] = r9;
            r2.files = r5;
            r8 = r4[8];
            r5 = [];
            r5[0] = r9;
            r0 = void 0;
            r5 = Reflect.apply(r8, r0, [r5, r6]);
            r2.available = r5;
            r1 = Reflect.apply(r3, r0, [r2]);
            return r0;
          case 99:
            r2 = r9.turn;
            r11 = 0;
            if (!(typeof r2 === "number")) { block = 119; continue; }
            r11 = r9.turn;
          case 119:
            r2 = H.scope(null);
            r10 = r9.path;
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r8 = r3.concat;
            r5 = "|";
            r3 = "";
            r3 = Reflect.apply(r8, r3, [r11, r5, r10]);
            r2[0] = r3;
            r3 = r4[2];
            r8 = r3.files;
            r5 = r8.some;
            r3 = make27962(r2);
            r3 = Reflect.apply(r5, r8, [r3]);
            if (r3) { block = 224; continue; }
            r8 = r4[8];
            r3 = r4[2];
            r5 = r3.files;
            r3 = [];
            r3[0] = r9;
            r0 = void 0;
            r5 = Reflect.apply(r8, r0, [r5, r3]);
            block = 249; continue;
          case 224:
            r3 = r4[2];
            r8 = r3.files;
            r3 = r8.filter;
            r2 = make27963(r2);
            r5 = Reflect.apply(r3, r8, [r2]);
          case 249:
            r3 = r4[4];
            r2 = {active: true, sessionId: null, files: null, available: null};
            r2.sessionId = r7;
            r2.files = r5;
            r5 = r4[8];
            r4 = r4[2];
            r4 = r4.available;
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4, r6]);
            r2.available = r4;
            r1 = Reflect.apply(r3, r0, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F17550 · toggleArtifactSelection
  function make17550(env) {
    return H.capture(function toggleArtifactSelection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = env;
      r2 = r5[2];
      r2 = r2.active;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r7 = arg1;
      r2 = r7.turn;
      r9 = 0;
      if (!(!(typeof r2 === "number"))) {
        r9 = r7.turn;
      }
      r2 = H.scope(null);
      r8 = r7.path;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r6 = r3.concat;
      r4 = "|";
      r3 = "";
      r3 = Reflect.apply(r6, r3, [r9, r4, r8]);
      r2[0] = r3;
      r3 = r5[2];
      r6 = r3.files;
      r4 = r6.some;
      r3 = make27964(r2);
      r3 = Reflect.apply(r4, r6, [r3]);
      if (!(r3)) {
        r6 = r5[8];
        r3 = r5[2];
        r4 = r3.files;
        r3 = [];
        r3[0] = r7;
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4, r3]);
      } else {
        r3 = r5[2];
        r6 = r3.files;
        r3 = r6.filter;
        r2 = make27965(r2);
        r4 = Reflect.apply(r3, r6, [r2]);
      }
      r3 = r5[4];
      r2 = {};
      r11 = r5[2];
      r12 = r2;
      r5 = H.spread(r12, r11);
      H.own(r2, "files", r4);
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F17551 · selectAllArtifacts
  function make17551(env) {
    return H.capture(function selectAllArtifacts() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r2 = r4[2];
      r2 = r2.active;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r3 = r4[4];
      r2 = {};
      r6 = r4[2];
      r7 = r2;
      r5 = H.spread(r7, r6);
      r4 = r4[2];
      r5 = r4.available;
      r4 = r5.slice;
      r4 = Reflect.apply(r4, r5, []);
      H.own(r2, "files", r4);
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F17552 · exitArtifactSelection
  function make17552(env) {
    return H.capture(function exitArtifactSelection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[2];
      r2 = r2.active;
      if (r2) {
        r2 = r1[4];
        r1 = r1[1];
        r0 = void 0;
        r0 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27961
  function make27961(env) {
    return H.capture(function fn27961() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27962
  function make27962(env) {
    return H.capture(function fn27962(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r1 = r2.turn;
      r6 = 0;
      if (!(!(typeof r1 === "number"))) {
        r6 = r2.turn;
      }
      r1 = env;
      r5 = r2.path;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = "|";
      r2 = "";
      r2 = Reflect.apply(r4, r2, [r6, r3, r5]);
      r1 = r1[0];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F27963
  function make27963(env) {
    return H.capture(function fn27963(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r1 = r2.turn;
      r6 = 0;
      if (!(!(typeof r1 === "number"))) {
        r6 = r2.turn;
      }
      r1 = env;
      r5 = r2.path;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = "|";
      r2 = "";
      r2 = Reflect.apply(r4, r2, [r6, r3, r5]);
      r1 = r1[0];
      r0 = r2 !== r1;
      return r0;
    }, env);
  }

  // F27964
  function make27964(env) {
    return H.capture(function fn27964(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r1 = r2.turn;
      r6 = 0;
      if (!(!(typeof r1 === "number"))) {
        r6 = r2.turn;
      }
      r1 = env;
      r5 = r2.path;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = "|";
      r2 = "";
      r2 = Reflect.apply(r4, r2, [r6, r3, r5]);
      r1 = r1[0];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F27965
  function make27965(env) {
    return H.capture(function fn27965(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r1 = r2.turn;
      r6 = 0;
      if (!(!(typeof r1 === "number"))) {
        r6 = r2.turn;
      }
      r1 = env;
      r5 = r2.path;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = "|";
      r2 = "";
      r2 = Reflect.apply(r4, r2, [r6, r3, r5]);
      r1 = r1[0];
      r0 = r2 !== r1;
      return r0;
    }, env);
  }

  return make2589(void 0);
};
