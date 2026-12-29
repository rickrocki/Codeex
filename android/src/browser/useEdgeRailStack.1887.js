// Metro 1887 · useEdgeRailStack
module.exports = function(H) {
  // F1888
  function make1888(env) {
    return H.capture(function module1887(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make13277(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.edgeRailStackSnapshot = make13282(scope);
      exports.isStackActive = make13281(scope);
      exports.minimizeToStack = make13278(scope);
      exports.removeFromStack = make13280(scope);
      exports.restoreFromStack = make13279(scope);
      exports.useEdgeRailStack = make13283(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = [];
      scope[3] = value3;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[4] = value5;
      return void 0;
    }, env);
  }

  // F13277 · publish
  function make13277(env) {
    return H.capture(function publish(arg1) {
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

  // F13278 · minimizeToStack
  function make13278(env) {
    return H.capture(function minimizeToStack(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = H.scope(null);
            r9 = arg1;
            r4[0] = r9;
            r7 = r3[3];
            r6 = r7.findIndex;
            r5 = make24319(r4);
            r7 = Reflect.apply(r6, r7, [r5]);
            r4[1] = r7;
            r5 = {key: null, labelKey: null};
            r6 = r9.key;
            r5.key = r6;
            r6 = r9.labelKey;
            r5.labelKey = r6;
            r6 = r9.label;
            r2 = void 0;
            if (!(r6 === r2)) { block = 80; continue; }
            r6 = {};
            block = 98; continue;
          case 80:
            r8 = {label: null};
            r10 = r9.label;
            r8.label = r10;
            r6 = r8;
          case 98:
            r13 = r5;
            r12 = r6;
            r6 = H.spread(r13, r12);
            r6 = r9.iconUri;
            if (!(r6 === r2)) { block = 122; continue; }
            r6 = {};
            block = 141; continue;
          case 122:
            r8 = {iconUri: null};
            r9 = r9.iconUri;
            r8.iconUri = r9;
            r6 = r8;
          case 141:
            r13 = r5;
            r12 = r6;
            r6 = H.spread(r13, r12);
            r1 = true;
            H.own(r5, "active", r1);
            r4[2] = r5;
            r0 = 0;
            if (r7 < r0) { block = 264; continue; }
            r6 = r3[3];
            r6 = r6[r7];
            r7 = r6.active;
            if (!r7) { block = 232; continue; }
            r8 = r6.labelKey;
            r7 = r5.labelKey;
            if (!(r8 === r7)) { block = 232; continue; }
            r8 = r6.label;
            r7 = r5.label;
            if (!(r8 === r7)) { block = 232; continue; }
            r7 = r6.iconUri;
            r6 = r5.iconUri;
            if (r7 === r6) { block = 262; continue; }
          case 232:
            r6 = r3[5];
            r8 = r3[3];
            r7 = r8.map;
            r4 = make24320(r4);
            r4 = Reflect.apply(r7, r8, [r4]);
            r1 = Reflect.apply(r6, r2, [r4]);
            return r2;
          case 262:
            return r2;
          case 264:
            r4 = r3[5];
            r12 = r3[3];
            r3 = [];
            r13 = r3;
            r11 = 0;
            r0 = H.append(r13, r12, r11);
            H.own(r3, r0, r5, true);
            r1 = Reflect.apply(r4, r2, [r3]);
            return r2;
        }
      }
    }, env);
  }

  // F13279 · restoreFromStack
  function make13279(env) {
    return H.capture(function restoreFromStack(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      r7 = r5[3];
      r6 = r7.findIndex;
      r4 = make24321(r3);
      r6 = Reflect.apply(r6, r7, [r4]);
      r3[1] = r6;
      r0 = 0;
      if (!(r6 < r0)) {
        r4 = r5[3];
        r4 = r4[r6];
        r4 = r4.active;
        if (r4) {
          r4 = r5[5];
          r6 = r5[3];
          r5 = r6.map;
          r3 = make24322(r3);
          r3 = Reflect.apply(r5, r6, [r3]);
          r1 = void 0;
          r2 = Reflect.apply(r4, r1, [r3]);
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F13280 · removeFromStack
  function make13280(env) {
    return H.capture(function removeFromStack(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r2 = H.scope(null);
      r3 = arg1;
      r2[0] = r3;
      r6 = r4[3];
      r5 = r6.some;
      r3 = make24323(r2);
      r3 = Reflect.apply(r5, r6, [r3]);
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r3 = r4[5];
      r5 = r4[3];
      r4 = r5.filter;
      r2 = make24324(r2);
      r2 = Reflect.apply(r4, r5, [r2]);
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F13281 · isStackActive
  function make13281(env) {
    return H.capture(function isStackActive(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[3];
      const get_some = value.some;
      const value2 = make24325(scope);
      return Reflect.apply(get_some, value, [value2]);
    }, env);
  }

  // F13282 · edgeRailStackSnapshot
  function make13282(env) {
    return H.capture(function edgeRailStackSnapshot() {
      return env[3];
    }, env);
  }

  // F13283 · useEdgeRailStack
  function make13283(env) {
    return H.capture(function useEdgeRailStack() {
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
        r8 = make24326(r8);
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

  // F24319
  function make24319(env) {
    return H.capture(function fn24319(arg1) {
      const get_key = arg1.key;
      const value = env[0];
      const get_key2 = value.key;
      return get_key === get_key2;
    }, env);
  }

  // F24320
  function make24320(env) {
    return H.capture(function fn24320(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r2[1];
      r1 = arg2;
      r0 = r3;
      if (!(!(r1 === r4))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r5 = r2[2];
        r6 = r1;
        r2 = H.spread(r6, r5);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F24321
  function make24321(env) {
    return H.capture(function fn24321(arg1) {
      const get_key = arg1.key;
      const value = env[0];
      return get_key === value;
    }, env);
  }

  // F24322
  function make24322(env) {
    return H.capture(function fn24322(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r1 = env;
      r4 = r1[1];
      r2 = arg2;
      r1 = r3;
      if (!(!(r2 === r4))) {
        r2 = {};
        r6 = r2;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r0 = false;
        H.own(r2, "active", r0);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F24323
  function make24323(env) {
    return H.capture(function fn24323(arg1) {
      const get_key = arg1.key;
      const value = env[0];
      return get_key === value;
    }, env);
  }

  // F24324
  function make24324(env) {
    return H.capture(function fn24324(arg1) {
      const get_key = arg1.key;
      const value = env[0];
      return get_key !== value;
    }, env);
  }

  // F24325
  function make24325(env) {
    return H.capture(function fn24325(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.key;
      r0 = env;
      r0 = r0[0];
      r0 = r2 === r0;
      if (r0) {
        r0 = r1.active;
      }
      return r0;
    }, env);
  }

  // F24326 · t0
  function make24326(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[4];
      const get_add = value.add;
      const value2 = env[0];
      Reflect.apply(get_add, value, [value2]);
      const value3 = get_p[3];
      value2(value3);
      return make32687(env);
    }, env);
  }

  // F32687
  function make32687(env) {
    return H.capture(function fn32687() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make1888(void 0);
};
