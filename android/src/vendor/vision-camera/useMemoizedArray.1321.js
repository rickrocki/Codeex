// Metro 1321 · useMemoizedArray
module.exports = function(H) {
  // F1322
  function make1322(env) {
    return H.capture(function module1321(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useMemoizedArray = make9977(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F9977 · useMemoizedArray
  function make9977(env) {
    return H.capture(function useMemoizedArray(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = H.scope(null);
      r3 = arg1;
      r2[0] = r3;
      r8 = arguments[1];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = 10;
      }
      r4 = r3.length;
      if (!(r4 > r8)) {
        r4 = env;
        r4 = r4[0];
        r5 = r4.useMemo;
        r4 = globalThis;
        r4 = H.globalValue("Array");
        r6 = Reflect.apply(r4, r1, [r8]);
        r4 = r6.fill;
        r0 = 0;
        r11 = Reflect.apply(r4, r6, [r0]);
        r7 = [];
        r12 = r7;
        r10 = 0;
        r0 = H.append(r12, r11, r10);
        r6 = r7.map;
        r4 = make22412(r2);
        r4 = Reflect.apply(r6, r7, [r4]);
        r2 = make22411(r2);
        r2 = Reflect.apply(r5, r1, [r2, r4]);
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r12 = r3.length;
      r2 = H.globalValue("HermesInternal");
      r6 = r2.concat;
      r9 = ")! Cannot compare dependencies. Increase maxComparisonLength to a greater static value, and try again.";
      r11 = ") is greater than maxComparisonLength (";
      r13 = "useMemoizedArray: Array's length (";
      r10 = r8;
      r12 = Reflect.apply(r6, r13, [r12, r11, r10, r9]);
      r3 = void 0;
      r13 = r3;
      r2 = Reflect.construct(r4, [r12]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F22411
  function make22411(env) {
    return H.capture(function fn22411() {
      return env[0];
    }, env);
  }

  // F22412
  function make22412(env) {
    return H.capture(function fn22412(arg1, arg2) {
      const value = env[0];
      return value[arg2];
    }, env);
  }

  return make1322(void 0);
};
