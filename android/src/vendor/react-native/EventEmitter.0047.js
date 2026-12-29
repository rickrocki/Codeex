// Metro 47 · EventEmitter
module.exports = function(H) {
  // F48
  function make48(env) {
    return H.capture(function module47(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r2 = exports;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = Symbol("#registry");
      r3[0] = r1;
      r1 = make3281(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "addListener";
      r4 = make3282(r3);
      H.own(r5, r6, r4, false);
      r6 = "emit";
      r4 = make3283(r3);
      H.own(r5, r6, r4, false);
      r6 = "removeAllListeners";
      r4 = make3284(r3);
      H.own(r5, r6, r4, false);
      r4 = "listenerCount";
      r3 = make3285(r3);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F3281 · EventEmitter
  function make3281(env) {
    return H.capture(function EventEmitter() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = new.target;
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r2 = env;
      r3 = r2[0];
      r0 = r3 in r1;
      if (!(r0)) {
        r0 = void 0;
        H.own(r1, r3, r0, false);
        r2 = globalThis;
        r4 = H.globalValue("Object");
        r2 = r4.create;
        r0 = null;
        r2 = Reflect.apply(r2, r4, [r0]);
        H.setPrivate(r1, r3, r2);
        return r1;
      }
      r5 = "Cannot initialize private field twice.";
      r1 = H.invalid(r5);
    }, env);
  }

  // F3282 · addListener
  function make3282(env) {
    return H.capture(function addListener(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg2;
      if (!(!(typeof r4 === "function"))) {
        r2 = this;
        r1 = env;
        r5 = arg1;
        r1 = r1[0];
        r2 = H.readPrivate(r2, r1);
        r3 = r2[r5];
        r0 = null;
        if (!(!(r3 == r0))) {
          r1 = globalThis;
          r1 = H.globalValue("Set");
          r6 = void 0;
          r8 = r6;
          r1 = Reflect.construct(r1, []);
          r1 = H.isObject(r1) ? r1 : r6;
          r2[r5] = r1;
          r3 = r1;
        }
        r2 = H.scope(null);
        r5 = arg3;
        r2[0] = r3;
        r1 = {context: null, listener: null, remove: null};
        r1.context = r5;
        r1.listener = r4;
        r4 = make19275(r2);
        r1.remove = r4;
        r2[1] = r1;
        r2 = r3.add;
        r2 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r7 = "EventEmitter.addListener(...): 2nd argument must be a function.";
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F3283 · emit
  function make3283(env) {
    return H.capture(function emit(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = 1;
              r3 = H.rest(arguments, r8);
              r0 = env;
              r1 = r0[0];
              r0 = this;
              r1 = H.readPrivate(r0, r1);
              r0 = arg1;
              r2 = r1[r0];
              r0 = null;
              if (r2 == r0) { block = 107; continue; }
              r0 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.from;
              r0 = Reflect.apply(r0, r1, [r2]);
              r2 = r0;
              r1 = H.begin(r2);
              r0 = void 0;
            case 61:
              handler = -1;
              r4 = r2;
              step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
              r5 = r1;
              if (r5 === r0) { block = 107; continue; }
              handler = 100;
              r6 = r4.listener;
              r5 = r6.apply;
              r4 = r4.context;
              r4 = Reflect.apply(r5, r6, [r4, r3]);
              block = 61; continue;
            case 100:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 107:
              handler = -1;
              r0 = void 0;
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

  // F3284 · removeAllListeners
  function make3284(env) {
    return H.capture(function removeAllListeners(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = this;
      r2 = env;
      r5 = arg1;
      r0 = null;
      if (!(r5 == r0)) {
        r3 = r2[0];
        r3 = H.readPrivate(r4, r3);
        r1 = delete r3[r5];
      } else {
        r3 = r2[0];
        r2 = globalThis;
        r5 = H.globalValue("Object");
        r2 = r5.create;
        r2 = Reflect.apply(r2, r5, [r0]);
        H.setPrivate(r4, r3, r2);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3285 · listenerCount
  function make3285(env) {
    return H.capture(function listenerCount(arg1) {
      "use strict";
      var r0, r1, r2;
      r1 = env;
      r2 = r1[0];
      r1 = this;
      r2 = H.readPrivate(r1, r2);
      r1 = arg1;
      r2 = r2[r1];
      r0 = null;
      r0 = r2 == r0;
      r1 = 0;
      if (!(r0)) {
        r1 = r2.size;
      }
      return r1;
    }, env);
  }

  // F19275 · remove
  function make19275(env) {
    return H.capture(function remove() {
      "use strict";
      const value = env[0];
      const get_delete = value.delete;
      const value2 = env[1];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make48(void 0);
};
