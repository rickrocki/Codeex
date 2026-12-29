// Metro 126 · clearImmediate
module.exports = function(H) {
  // F127
  function make127(env) {
    return H.capture(function module126(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = global;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearImmediate = make4112(scope);
      exports.setImmediate = make4111(scope);
      scope[1] = 1;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      return void 0;
    }, env);
  }

  // F4111 · setImmediate
  function make4111(env) {
    return H.capture(function setImmediate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = void 0;
      r4 = void 0;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r0 = 1;
      r7 = r0;
      r5 = H.rest(arguments, r7);
      r3[1] = r5;
      r3[2] = r1;
      r4 = arguments.length;
      if (!(r4 < r0)) {
        if (!(!(typeof r2 === "function"))) {
          r4 = env;
          r2 = r4[1];
          r2 = H.numeric(r2);
          r5 = H.inc(r2);
          r4[1] = r5;
          r3[2] = r2;
          r6 = r4[2];
          r5 = r6.has;
          r5 = Reflect.apply(r5, r6, [r2]);
          if (r5) {
            r5 = r6.delete;
            r5 = Reflect.apply(r5, r6, [r2]);
          }
          r5 = r4[0];
          r4 = r5.queueMicrotask;
          r3 = make19398(r3);
          r3 = Reflect.apply(r4, r5, [r3]);
          return r2;
        }
        r2 = globalThis;
        r4 = H.globalValue("TypeError");
        r3 = void 0;
        r7 = "The first argument to setImmediate must be a function.";
        r8 = r3;
        r2 = Reflect.construct(r4, [r7]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("TypeError");
      r3 = void 0;
      r7 = "setImmediate must be called with at least one argument (a function to call)";
      r8 = r3;
      r2 = Reflect.construct(r4, [r7]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F4112 · clearImmediate
  function make4112(env) {
    return H.capture(function clearImmediate(arg1) {
      "use strict";
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return void 0;
    }, env);
  }

  // F19398
  function make19398(env) {
    return H.capture(function fn19398() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = env.p;
      r3 = r2[2];
      r4 = r3.has;
      r2 = r1[2];
      r4 = Reflect.apply(r4, r3, [r2]);
      if (!(r4)) {
        r5 = r1[0];
        r4 = r5.apply;
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r4, r5, [r0, r1]);
      } else {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make127(void 0);
};
