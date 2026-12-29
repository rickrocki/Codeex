// Metro 2531 · isSendingOf
module.exports = function(H) {
  // F2532
  function make2532(env) {
    return H.capture(function module2531(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make17279(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isSendingOf = make17280(scope);
      exports.subscribeSending = make17281(scope);
      exports.writeSending = make17282(scope);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      const global_Map = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[1] = value5;
      return void 0;
    }, env);
  }

  // F17279 · notify
  function make17279(env) {
    return H.capture(function notify(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[1];
              r1 = r2.get;
              r0 = arg1;
              r2 = Reflect.apply(r1, r2, [r0]);
              if (r2) { block = 27; continue; }
              r0 = void 0;
              return r0;
            case 27:
              handler = -1;
              r0 = [];
              r5 = 0;
              r7 = r0;
              r6 = r2;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 51:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 78; continue; }
              handler = 71;
              r3 = Reflect.apply(r3, r0, []);
              block = 51; continue;
            case 71:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 78:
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

  // F17280 · isSendingOf
  function make17280(env) {
    return H.capture(function isSendingOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = false;
      if (r3) {
        r1 = env;
        r2 = r1[0];
        r1 = r2.has;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F17281 · subscribeSending
  function make17281(env) {
    return H.capture(function subscribeSending(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = H.scope(env);
      r7 = arg1;
      r1[0] = r7;
      r4 = arg2;
      r1[1] = r4;
      if (!(r7)) {
        r0 = void 0;
        r2 = make27739(r0);
        return r2;
      }
      r2 = env;
      r6 = r2[1];
      r2 = r6.get;
      r2 = Reflect.apply(r2, r6, [r7]);
      r1[2] = r2;
      r3 = r2;
      if (!(r3)) {
        r2 = globalThis;
        r2 = H.globalValue("Set");
        r5 = void 0;
        r10 = r5;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r5;
        r1[2] = r2;
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r7, r2]);
        r3 = r2;
      }
      r2 = r3.add;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = make27740(r1);
      return r1;
    }, env);
  }

  // F17282 · writeSending
  function make17282(env) {
    return H.capture(function writeSending(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r4 = arg2;
      r5 = r2[0];
      r6 = r5.has;
      r6 = Reflect.apply(r6, r5, [r3]);
      if (!(r4 === r6)) {
        if (!(r4)) {
          r4 = r5.delete;
          r4 = Reflect.apply(r4, r5, [r3]);
        } else {
          r4 = r5.add;
          r4 = Reflect.apply(r4, r5, [r3]);
        }
        r2 = r2[2];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27739
  function make27739(env) {
    return H.capture(function fn27739() {
      return void 0;
    }, env);
  }

  // F27740
  function make27740(env) {
    return H.capture(function fn27740() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      r5 = r3.delete;
      r4 = r2[1];
      r4 = Reflect.apply(r5, r3, [r4]);
      r3 = r3.size;
      r0 = 0;
      if (!(!(r3 === r0))) {
        r3 = env.p;
        r4 = r3[1];
        r3 = r4.delete;
        r2 = r2[0];
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make2532(void 0);
};
