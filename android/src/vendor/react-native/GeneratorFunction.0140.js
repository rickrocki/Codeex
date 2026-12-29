// Metro 140 · GeneratorFunction
module.exports = function(H) {
  // F141
  function make141(env) {
    return H.capture(function module140(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r0 = global;
              r1[0] = r0;
              r3 = metroRequire;
              r1[1] = r3;
              r2 = dependencies;
              r1[2] = r2;
              r0 = void 0;
              r4 = void 0;
              handler = 60;
              r5 = r2[0];
              r8 = Reflect.apply(r3, r0, [r5]);
              r7 = r8.hasNativeConstructor;
              r6 = "GeneratorFunction";
              r5 = make4149(r0);
              r4 = Reflect.apply(r7, r8, [r5, r6]);
              block = 64; continue;
            case 60:
              handler = -1;
              r5 = caught;
              r4 = false;
            case 64:
              handler = -1;
              if (r4) { block = 97; continue; }
              r2 = r2[1];
              r4 = Reflect.apply(r3, r0, [r2]);
              r3 = r4.polyfillGlobal;
              r2 = "regeneratorRuntime";
              r1 = make4150(r1);
              r1 = Reflect.apply(r3, r4, [r2, r1]);
            case 97:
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

  // F4149
  function make4149(env) {
    return H.capture(function fn4149() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make19414(scope));
    }, env);
  }

  // F4150
  function make4150(env) {
    return H.capture(function fn4150() {
      "use strict";
      const value = env[0];
      delete value["regeneratorRuntime"];
      const value2 = env[1];
      const value3 = env[2];
      const value4 = value3[2];
      return value2(value4);
    }, env);
  }

  // F19414 · ?anon_0_
  function make19414(env) {
    return H.capture(function fn19414() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make141(void 0);
};
