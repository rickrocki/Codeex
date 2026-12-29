// Metro 154 · NativeEventEmitter
module.exports = function(H) {
  // F155
  function make155(env) {
    return H.capture(function module154(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r6 = metroRequire;
      r2 = exports;
      r1 = dependencies;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r2, r5, r4]);
      r0 = void 0;
      r2.default = r0;
      r4 = r1[0];
      r7 = Reflect.apply(r6, r0, [r4]);
      r5 = r7.default;
      r4 = r1[1];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = Reflect.apply(r5, r7, [r4]);
      r4 = r1[0];
      r7 = Reflect.apply(r6, r0, [r4]);
      r5 = r7.default;
      r4 = r1[2];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = Reflect.apply(r5, r7, [r4]);
      r3[0] = r4;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[3];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r3[1] = r1;
      r1 = make4266(r0); r4 = r1.prototype;
      r5 = r4;
      r6 = "addListener";
      r4 = make4267(r3);
      H.own(r5, r6, r4, false);
      r6 = "emit";
      r4 = make4268(r3);
      H.own(r5, r6, r4, false);
      r6 = "removeAllListeners";
      r4 = make4269(r3);
      H.own(r5, r6, r4, false);
      r4 = "listenerCount";
      r3 = make4270(r3);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4266 · NativeEventEmitter
  function make4266(env) {
    return H.capture(function NativeEventEmitter(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = new.target;
            r3 = r3.prototype;
            r4 = arg1;
            r0 = !r4;
            r1 = !r0;
            if (!r1) { block = 30; continue; }
            r5 = r4.addListener;
            r1 = typeof r5 === "function";
          case 30:
            r0 = !r4;
            r0 = !r0;
            if (!r0) { block = 50; continue; }
            r5 = r4.removeListeners;
            r0 = typeof r5 === "function";
          case 50:
            r3 = H.objectOf(r3);
            if (!r4) { block = 62; continue; }
            if (!r1) { block = 62; continue; }
            if (r0) { block = 70; continue; }
          case 62:
            r0 = null;
            r0 = r4 != r0;
            block = 76; continue;
          case 70:
            r3._nativeModule = r4;
          case 76:
            return r3;
        }
      }
    }, env);
  }

  // F4267 · addListener
  function make4267(env) {
    return H.capture(function addListener(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = this;
      r2 = H.scope(null);
      r2[1] = r1;
      r6 = arg1;
      r3 = r1._nativeModule;
      r0 = null;
      if (!(r3 == r0)) {
        r1 = r3.addListener;
        r1 = Reflect.apply(r1, r3, [r6]);
      }
      r1 = env;
      r5 = arg2;
      r4 = arg3;
      r1 = r1[0];
      r3 = r1.default;
      r1 = r3.addListener;
      r1 = Reflect.apply(r1, r3, [r6, r5, r4]);
      r2[0] = r1;
      r1 = {remove: null};
      r2 = make19463(r2);
      r1.remove = r2;
      return r1;
    }, env);
  }

  // F4268 · emit
  function make4268(env) {
    return H.capture(function emit(arg1) {
      "use strict";
      const value = H.rest(arguments, 1);
      const value2 = env[0];
      const get_default = value2.default;
      const get_emit = get_default.emit;
      const value3 = [];
      value3[0] = arg1;
      H.append(value3, value, 1);
      Reflect.apply(get_emit, get_default, value3);
      return void 0;
    }, env);
  }

  // F4269 · removeAllListeners
  function make4269(env) {
    return H.capture(function removeAllListeners(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r8 = this;
      r3 = env;
      r5 = arg1;
      r4 = r3[1];
      r6 = r4.default;
      r1 = null;
      r0 = r5 != r1;
      r4 = "`NativeEventEmitter.removeAllListener()` requires a non-null argument.";
      r2 = void 0;
      r4 = Reflect.apply(r6, r2, [r0, r4]);
      r7 = r8._nativeModule;
      if (!(r7 == r1)) {
        r6 = r7.removeListeners;
        r4 = r8.listenerCount;
        r4 = Reflect.apply(r4, r8, [r5]);
        r4 = Reflect.apply(r6, r7, [r4]);
      }
      r3 = r3[0];
      r4 = r3.default;
      r3 = r4.removeAllListeners;
      r3 = Reflect.apply(r3, r4, [r5]);
      return r2;
    }, env);
  }

  // F4270 · listenerCount
  function make4270(env) {
    return H.capture(function listenerCount(arg1) {
      "use strict";
      const value = env[0];
      const get_default = value.default;
      const get_listenerCount = get_default.listenerCount;
      return Reflect.apply(get_listenerCount, get_default, [arg1]);
    }, env);
  }

  // F19463 · remove
  function make19463(env) {
    return H.capture(function remove() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r1 = null;
      if (!(r3 == r1)) {
        r3 = r2[1];
        r4 = r3._nativeModule;
        if (!(r4 == r1)) {
          r3 = r4.removeListeners;
          r0 = 1;
          r3 = Reflect.apply(r3, r4, [r0]);
        }
        r4 = r2[0];
        r3 = r4.remove;
        r3 = Reflect.apply(r3, r4, []);
        r2[0] = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make155(void 0);
};
