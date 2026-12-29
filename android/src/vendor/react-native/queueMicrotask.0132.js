// Metro 132 · queueMicrotask
module.exports = function(H) {
  // F133
  function make133(env) {
    return H.capture(function module132(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const scope = H.scope(env);
      exports.default = make4131(scope);
      return void 0;
    }, env);
  }

  // F4131 · queueMicrotask
  function make4131(env) {
    return H.capture(function queueMicrotask(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = void 0;
      r2 = void 0;
      r2 = arguments.length;
      r0 = 1;
      if (!(r2 < r0)) {
        r4 = arg1;
        if (!(!(typeof r4 === "function"))) {
          r5 = env;
          r3 = r5[0];
          if (!(r3)) {
            r2 = globalThis;
            r6 = H.globalValue("Promise");
            r2 = r6.resolve;
            r2 = Reflect.apply(r2, r6, []);
            r5[0] = r2;
            r3 = r2;
          }
          r2 = r3.then;
          r4 = Reflect.apply(r2, r3, [r4]);
          r3 = r4.catch;
          r2 = make19409(r1);
          r2 = Reflect.apply(r3, r4, [r2]);
          return r1;
        }
        r2 = globalThis;
        r4 = H.globalValue("TypeError");
        r3 = void 0;
        r7 = "The argument to queueMicrotask must be a function.";
        r8 = r3;
        r2 = Reflect.construct(r4, [r7]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("TypeError");
      r3 = void 0;
      r7 = "queueMicrotask must be called with at least one argument (a function to call)";
      r8 = r3;
      r2 = Reflect.construct(r4, [r7]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F19409
  function make19409(env) {
    return H.capture(function fn19409(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const value = make30451(scope);
      return global_setTimeout(value, 0);
    }, env);
  }

  // F30451
  function make30451(env) {
    return H.capture(function fn30451() {
      "use strict";
      const value = env[0];
      throw value;
    }, env);
  }

  return make133(void 0);
};
