// Metro 2637 · useCompactionMeter
module.exports = function(H) {
  // F2638
  function make2638(env) {
    return H.capture(function module2637(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CompactionMeterContext = void 0;
      exports.useCompactionMeter = make17755(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const fn_NOOP = make17756(void 0);
      const value5 = {percent: null, refresh: null, settle: null};
      value5.refresh = fn_NOOP;
      value5.settle = fn_NOOP;
      const get_default2 = value4.default;
      const get_createContext = get_default2.createContext;
      const value6 = Reflect.apply(get_createContext, get_default2, [value5]);
      exports.CompactionMeterContext = value6;
      return void 0;
    }, env);
  }

  // F17755 · useCompactionMeter
  function make17755(env) {
    return H.capture(function useCompactionMeter(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(null);
            r6 = arg2;
            r2[0] = r6;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[2];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 7;
            r4 = Reflect.apply(r4, r1, [r0]);
            r8 = r4[0];
            r7 = globalThis;
            r10 = H.globalValue("Symbol");
            r9 = r10.for;
            r5 = "react.memo_cache_sentinel";
            r5 = Reflect.apply(r9, r10, [r5]);
            if (r8 === r5) { block = 84; continue; }
            r5 = r4[0];
            block = 114; continue;
          case 84:
            r7 = H.globalValue("Set");
            r8 = void 0;
            r12 = r8;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r8;
            r0 = 0;
            r4[r0] = r7;
            r5 = r7;
          case 114:
            r3 = r3[2];
            r3 = r3.useRef;
            r3 = Reflect.apply(r3, r1, [r5]);
            r2[1] = r3;
            r3 = r4[1];
            if (!(r3 === r6)) { block = 146; continue; }
            r5 = r4[2];
            block = 168; continue;
          case 146:
            r2 = make28196(r2);
            r0 = 1;
            r4[r0] = r6;
            r0 = 2;
            r4[r0] = r2;
            r5 = r2;
          case 168:
            r7 = arg1;
            r2 = r4[3];
            if (!(r2 === r7)) { block = 201; continue; }
            r2 = r4[4];
            if (!(r2 === r6)) { block = 201; continue; }
            r2 = r4[5];
            if (!(r2 === r5)) { block = 201; continue; }
            r2 = r4[6];
            block = 254; continue;
          case 201:
            r3 = {percent: null, refresh: null, settle: null};
            r3.percent = r7;
            r3.refresh = r6;
            r3.settle = r5;
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r6;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r3;
            r2 = r3;
          case 254:
            return r2;
        }
      }
    }, env);
  }

  // F17756 · NOOP
  function make17756(env) {
    return H.capture(function NOOP() {
      return void 0;
    }, env);
  }

  // F28196 · t1
  function make28196(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = arg1;
      r2 = r1[1];
      r5 = r2.current;
      r3 = r5.has;
      r3 = Reflect.apply(r3, r5, [r4]);
      r0 = void 0;
      if (!(r3)) {
        r3 = r2.current;
        r2 = r3.add;
        r2 = Reflect.apply(r2, r3, [r4]);
        r1 = r1[0];
        r1 = Reflect.apply(r1, r0, []);
        return r0;
      }
      return r0;
    }, env);
  }

  return make2638(void 0);
};
