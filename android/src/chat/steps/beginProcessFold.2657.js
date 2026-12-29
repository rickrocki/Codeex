// Metro 2657 · beginProcessFold
module.exports = function(H) {
  // F2658
  function make2658(env) {
    return H.capture(function module2657(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.beginProcessFold = make17820(scope);
      exports.hasActiveProcessFold = make17819(scope);
      exports.isProcessFolding = make17821(scope);
      exports.subscribeProcessFolds = make17818(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[1] = value5;
      const global_Set2 = H.globalValue("Set");
      const value6 = Reflect.construct(global_Set2, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[2] = value7;
      scope[3] = make17822(scope);
      return void 0;
    }, env);
  }

  // F17818 · subscribeProcessFolds
  function make17818(env) {
    return H.capture(function subscribeProcessFolds(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make28253(scope);
    }, env);
  }

  // F17819 · hasActiveProcessFold
  function make17819(env) {
    return H.capture(function hasActiveProcessFold(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = r3[0];
      r4 = r5.get;
      r3 = arg1;
      r4 = Reflect.apply(r4, r5, [r3]);
      r1 = null;
      r2 = r4 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r4.size;
      }
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r0 = 0;
      r1 = r3 > r0;
      return r1;
    }, env);
  }

  // F17820 · beginProcessFold
  function make17820(env) {
    return H.capture(function beginProcessFold(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r1 = H.scope(env);
      r6 = arg1;
      r1[0] = r6;
      r4 = r2[1];
      r3 = r4.delete;
      r3 = Reflect.apply(r3, r4, [r6]);
      r7 = {};
      r1[1] = r7;
      r5 = r2[0];
      r3 = r5.get;
      r4 = Reflect.apply(r3, r5, [r6]);
      r0 = null;
      if (!(!(r4 == r0))) {
        r3 = globalThis;
        r3 = H.globalValue("Set");
        r8 = void 0;
        r11 = r8;
        r3 = Reflect.construct(r3, []);
        r4 = H.isObject(r3) ? r3 : r8;
      }
      r1[2] = r4;
      r3 = r4.add;
      r3 = Reflect.apply(r3, r4, [r7]);
      r3 = r5.set;
      r3 = Reflect.apply(r3, r5, [r6, r4]);
      r2 = r2[3];
      r0 = void 0;
      r0 = Reflect.apply(r2, r0, []);
      r0 = false;
      r1[3] = r0;
      r1 = make28254(r1);
      return r1;
    }, env);
  }

  // F17821 · isProcessFolding
  function make17821(env) {
    return H.capture(function isProcessFolding(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r5 = arg1;
      r6 = r3[0];
      r4 = r6.get;
      r6 = Reflect.apply(r4, r6, [r5]);
      r1 = null;
      r2 = r6 == r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.size;
      }
      if (!(!(r4 == r1))) {
        r4 = 0;
      }
      r0 = 0;
      if (!(r4 > r0)) {
        r4 = r3[1];
        r3 = r4.delete;
        r3 = Reflect.apply(r3, r4, [r5]);
        return r3;
      }
      r1 = true;
      return r1;
    }, env);
  }

  // F17822 · notify
  function make17822(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[2];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F28253
  function make28253(env) {
    return H.capture(function fn28253() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F28254
  function make28254(env) {
    return H.capture(function fn28254() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arguments[0];
      r2 = void 0;
      if (!(!(r3 === r2))) {
        r3 = false;
      }
      r5 = env;
      r1 = r5[3];
      if (!(r1)) {
        r1 = true;
        r5[3] = r1;
        r8 = r5[2];
        r6 = r8.delete;
        r4 = r5[1];
        r4 = Reflect.apply(r6, r8, [r4]);
        r4 = r8.size;
        r0 = 0;
        if (!(!(r4 === r0))) {
          r4 = env.p;
          r7 = r4[0];
          r6 = r7.get;
          r5 = r5[0];
          r6 = Reflect.apply(r6, r7, [r5]);
          if (!(!(r6 === r8))) {
            r6 = r7.delete;
            r6 = Reflect.apply(r6, r7, [r5]);
            r4 = r4[1];
            if (!(r3)) {
              r3 = r4.add;
              r3 = Reflect.apply(r3, r4, [r5]);
            } else {
              r3 = r4.delete;
              r3 = Reflect.apply(r3, r4, [r5]);
            }
          }
        }
        r3 = env.p;
        r3 = r3[3];
        r1 = Reflect.apply(r3, r2, []);
        return r2;
      }
      return r2;
    }, env);
  }

  return make2658(void 0);
};
