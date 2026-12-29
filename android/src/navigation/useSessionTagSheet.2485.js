// Metro 2485 · useSessionTagSheet
module.exports = function(H) {
  // F2486
  function make2486(env) {
    return H.capture(function module2485(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.closeSessionTagSheet = make17087(scope);
      exports.openSessionTagSheet = make17086(scope);
      exports.tagKeyOf = make17089(void 0);
      exports.tagKeysOf = make17090(scope);
      exports.useSessionTagSheet = make17088(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = null;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[4] = value4;
      const value5 = [];
      scope[5] = value5;
      return void 0;
    }, env);
  }

  // F17086 · openSessionTagSheet
  function make17086(env) {
    return H.capture(function openSessionTagSheet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = arg1;
              r3[3] = r0;
              r0 = r3[4];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 22:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 54; continue; }
              handler = 47;
              r4 = r3[3];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 22; continue;
            case 47:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 54:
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

  // F17087 · closeSessionTagSheet
  function make17087(env) {
    return H.capture(function closeSessionTagSheet() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = null;
              r3[3] = r0;
              r0 = r3[4];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 21:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 53; continue; }
              handler = 46;
              r4 = r3[3];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 21; continue;
            case 46:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 53:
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

  // F17088 · useSessionTagSheet
  function make17088(env) {
    return H.capture(function useSessionTagSheet() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 2;
      r10 = Reflect.apply(r5, r2, [r0]);
      r5 = r4[2];
      r6 = r5.useState;
      r4 = r4[3];
      r4 = Reflect.apply(r6, r2, [r4]);
      r8 = r4;
      r6 = H.begin(r8);
      r4 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r8 = H.scope(env);
      r8[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = r10[0];
      r6 = globalThis;
      r11 = H.globalValue("Symbol");
      r9 = r11.for;
      r6 = "react.memo_cache_sentinel";
      r6 = Reflect.apply(r9, r11, [r6]);
      if (!(r7 === r6)) {
        r7 = r10[0];
        r6 = r10[1];
      } else {
        r8 = make27449(r8);
        r9 = [];
        r0 = 0;
        r10[r0] = r8;
        r0 = 1;
        r10[r0] = r9;
        r6 = r9;
        r7 = r8;
      }
      r5 = r5.useEffect;
      r5 = Reflect.apply(r5, r2, [r7, r6]);
      return r4;
    }, env);
  }

  // F17089 · tagKeyOf
  function make17089(env) {
    return H.capture(function tagKeyOf(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, ":", arg2]);
    }, env);
  }

  // F17090 · tagKeysOf
  function make17090(env) {
    return H.capture(function tagKeysOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = arg1;
            if (r1) { block = 15; continue; }
            r3 = r2[5];
            return r3;
          case 15:
            r3 = r1.keys;
            if (!r3) { block = 39; continue; }
            r3 = r1.keys;
            r3 = r3.length;
            r0 = 0;
            if (r3 > r0) { block = 109; continue; }
          case 39:
            r3 = r1.deviceId;
            if (!r3) { block = 55; continue; }
            r3 = r1.sessionId;
            if (r3) { block = 61; continue; }
          case 55:
            r2 = r2[5];
            return r2;
          case 61:
            r6 = r1.deviceId;
            r5 = r1.sessionId;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r4 = r2.concat;
            r3 = ":";
            r2 = "";
            r3 = Reflect.apply(r4, r2, [r6, r3, r5]);
            r2 = [];
            r2[0] = r3;
            return r2;
          case 109:
            r1 = r1.keys;
            return r1;
        }
      }
    }, env);
  }

  // F27449 · t0
  function make27449(env) {
    return H.capture(function t0() {
      const scope = H.scope(env);
      const fn_listener = make34306(env);
      scope[0] = fn_listener;
      const get_p = env.p;
      const value = get_p[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [fn_listener]);
      return make34307(scope);
    }, env);
  }

  // F34306 · listener
  function make34306(env) {
    return H.capture(function listener(arg1) {
      const value = env[0];
      return value(arg1);
    }, env);
  }

  // F34307
  function make34307(env) {
    return H.capture(function fn34307() {
      const value = env.p.p;
      const value2 = value[4];
      const get_delete = value2.delete;
      const value3 = env[0];
      Reflect.apply(get_delete, value2, [value3]);
      return void 0;
    }, env);
  }

  return make2486(void 0);
};
