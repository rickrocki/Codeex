// Metro 2753 · useLiveValue
module.exports = function(H) {
  // F2754
  function make2754(env) {
    return H.capture(function module2753(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useLiveValue = make18200(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F18200 · useLiveValue
  function make18200(env) {
    return H.capture(function useLiveValue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arguments[2];
            r0 = void 0;
            if (!(r6 === r0)) { block = 11; continue; }
            r6 = false;
          case 11:
            r3 = env;
            r2 = arg1;
            r4 = arg2;
            r5 = r3[0];
            r3 = r5.useRef;
            r3 = Reflect.apply(r3, r0, [r2]);
            r5 = r5.useRef;
            r1 = false;
            r5 = Reflect.apply(r5, r0, [r1]);
            if (r4) { block = 76; continue; }
            if (!r6) { block = 82; continue; }
            r6 = r5.current;
            if (r6) { block = 82; continue; }
            r3.current = r2;
            r1 = true;
            r5.current = r1;
            block = 82; continue;
          case 76:
            r3.current = r2;
          case 82:
            if (r4) { block = 90; continue; }
            r2 = r3.current;
          case 90:
            return r2;
        }
      }
    }, env);
  }

  return make2754(void 0);
};
