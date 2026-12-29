// Metro 1316 · useStableCallback
module.exports = function(H) {
  // F1317
  function make1317(env) {
    return H.capture(function module1316(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useStableCallback = make9972(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F9972 · useStableCallback
  function make9972(env) {
    return H.capture(function useStableCallback(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r1 = arg1;
      r3 = env;
      r3 = r3[0];
      r4 = r3.useRef;
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r1]);
      r2[0] = r4;
      r4.current = r1;
      r4 = r3.useCallback;
      r3 = [];
      r2 = make22401(r2);
      r2 = Reflect.apply(r4, r0, [r2, r3]);
      r0 = null;
      if (!(r1 == r0)) {
        return r2;
      }
      return r1;
    }, env);
  }

  // F22401
  function make22401(env) {
    return H.capture(function fn22401() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r7 = 0;
      r4 = H.rest(arguments, r7);
      r2 = env;
      r2 = r2[0];
      r3 = r2.current;
      if (!(!(typeof r3 === "function"))) {
        r2 = [];
        r7 = r2;
        r6 = r4;
        r5 = 0;
        r0 = H.append(r7, r6, r5);
        r5 = void 0;
        r7 = r3;
        r6 = r2;
        r2 = Reflect.apply(r7, r5, r6);
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r7 = "useStableCallback: wrapped callback was invoked but the underlying callback is not a function. The hook returns the nullish value directly when the input is null/undefined, so callers should not hold a reference to the wrapper in that state.";
      r8 = r3;
      r2 = Reflect.construct(r4, [r7]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  return make1317(void 0);
};
