// Metro 1086 · useTextSelectionSuppressed
module.exports = function(H) {
  // F1087
  function make1087(env) {
    return H.capture(function module1086(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_clearNativeTextSelection = make8073(scope);
      scope[5] = fn_clearNativeTextSelection;
      scope[6] = make8076(void 0);
      scope[7] = make8077(scope);
      scope[8] = make8078(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearNativeTextSelection = fn_clearNativeTextSelection;
      exports.setTextSelectionPresent = make8072(scope);
      exports.setTextSelectionSuppressed = make8074(scope);
      exports.textSelectionPresent = void 0;
      exports.useTextSelectionSuppressed = make8075(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      scope[1] = imported2;
      scope[2] = false;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[3] = value5;
      const value6 = dependencies[2];
      const imported3 = metroRequire(value6);
      const get_makeMutable = imported3.makeMutable;
      const value7 = get_makeMutable(false);
      exports.textSelectionPresent = value7;
      scope[4] = value7;
      return void 0;
    }, env);
  }

  // F8072 · setTextSelectionPresent
  function make8072(env) {
    return H.capture(function setTextSelectionPresent(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = env;
      r1 = r1[4];
      r3 = r1.value;
      if (!(r3 === r2)) {
        r1.value = r2;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F8073 · clearNativeTextSelection
  function make8073(env) {
    return H.capture(function clearNativeTextSelection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[0];
              r0 = r0.NativeModules;
              r1 = r0.DSHTextSelectionClear;
              if (!r1) { block = 55; continue; }
              r0 = r1.clearSelection;
              if (!(typeof r0 === "function")) { block = 55; continue; }
              handler = 49;
              r0 = r1.clearSelection;
              r0 = Reflect.apply(r0, r1, []);
              block = 51; continue;
            case 49:
              handler = -1;
              r0 = caught;
            case 51:
              handler = -1;
              r0 = void 0;
              return r0;
            case 55:
              handler = -1;
              r0 = void 0;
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

  // F8074 · setTextSelectionSuppressed
  function make8074(env) {
    return H.capture(function setTextSelectionSuppressed(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              if (!r1) { block = 19; continue; }
              r3 = r0[5];
              r2 = void 0;
              r2 = Reflect.apply(r3, r2, []);
            case 19:
              handler = -1;
              r2 = r0[2];
              if (r2 === r1) { block = 72; continue; }
              r0[2] = r1;
              r0 = r0[3];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 43:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 70; continue; }
              handler = 63;
              r3 = Reflect.apply(r3, r0, []);
              block = 43; continue;
            case 63:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 70:
              handler = -1;
              return r0;
            case 72:
              handler = -1;
              r0 = void 0;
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

  // F8075 · useTextSelectionSuppressed
  function make8075(env) {
    return H.capture(function useTextSelectionSuppressed() {
      const value = env[1];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[8];
      const value3 = env[7];
      const value4 = env[6];
      return get_useSyncExternalStore(value2, value3, value4);
    }, env);
  }

  // F8076 · _temp3
  function make8076(env) {
    return H.capture(function _temp3() {
      return false;
    }, env);
  }

  // F8077 · _temp2
  function make8077(env) {
    return H.capture(function _temp2() {
      return env[2];
    }, env);
  }

  // F8078 · _temp
  function make8078(env) {
    return H.capture(function _temp(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make21193(scope);
    }, env);
  }

  // F21193
  function make21193(env) {
    return H.capture(function fn21193() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  return make1087(void 0);
};
