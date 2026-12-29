// Metro 133 · handleError
module.exports = function(H) {
  // F134
  function make134(env) {
    return H.capture(function module133(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = global;
      r1 = r4.RN$useAlwaysAvailableJSErrorHandling;
      r0 = true;
      if (!(r1 === r0)) {
        r1 = H.scope(env);
        r3 = metroRequire;
        r2 = dependencies;
        r5 = r2[0];
        r0 = void 0;
        r5 = Reflect.apply(r3, r0, [r5]);
        r6 = r5.default;
        r1[0] = r6;
        r5 = r2[1];
        r5 = Reflect.apply(r3, r0, [r5]);
        r5 = r5.default;
        r1[1] = r5;
        r5 = r6.installConsoleErrorReporter;
        r5 = Reflect.apply(r5, r6, []);
        r4 = r4.__fbDisableExceptionsManager;
        if (!(r4)) {
          r2 = r2[2];
          r2 = Reflect.apply(r3, r0, [r2]);
          r3 = r2.default;
          r2 = r3.setGlobalHandler;
          r1 = make4132(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4132 · handleError
  function make4132(env) {
    return H.capture(function handleError(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arg1;
              handler = 29;
              r4 = arg2;
              r3 = r1[0];
              r2 = r3.handleException;
              r2 = Reflect.apply(r2, r3, [r0, r4]);
              handler = -1;
              r2 = void 0;
              return r2;
            case 29:
              handler = -1;
              r3 = caught;
              r2 = r1[1];
              r1 = void 0;
              r1 = Reflect.apply(r2, r1, [r3]);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make134(void 0);
};
