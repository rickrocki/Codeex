// Metro 174 · AbortSignal
module.exports = function(H) {
  // F175
  function make175(env) {
    return H.capture(function module174(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = H.scope(env);
      r7 = metroRequire;
      r1[0] = r7;
      r5 = exports;
      r3 = dependencies;
      r1[1] = r3;
      r2 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r8, r9, [r5, r6, r4]);
      r0 = void 0;
      r5.AbortSignal = r0;
      r5.AbortSignal_public = r0;
      r4 = make4371(r1);
      r5.abortSignal = r4;
      r4 = make4370(r1);
      r5.createAbortSignal = r4;
      r4 = r3[0];
      r8 = Reflect.apply(r7, r0, [r4]);
      r6 = r8.default;
      r4 = r3[1];
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = Reflect.apply(r6, r8, [r4]);
      r1[2] = r4;
      r4 = r3[0];
      r8 = Reflect.apply(r7, r0, [r4]);
      r6 = r8.default;
      r4 = r3[2];
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = Reflect.apply(r6, r8, [r4]);
      r1[3] = r4;
      r4 = r3[0];
      r6 = Reflect.apply(r7, r0, [r4]);
      r4 = r6.default;
      r3 = r3[3];
      r3 = Reflect.apply(r7, r0, [r3]);
      r4 = Reflect.apply(r4, r6, [r3]);
      r3 = H.globalValue("Symbol");
      r8 = "aborted";
      r3 = Reflect.apply(r3, r0, [r8]);
      r1[4] = r3;
      r7 = H.globalValue("Symbol");
      r6 = "reason";
      r7 = Reflect.apply(r7, r0, [r6]);
      r1[5] = r7;
      r1[8] = r0;
      r4 = r4.default;
      r4 = H.derived(make4372(r1), r4); r7 = r4.prototype;
      r10 = "abort";
      r9 = make4373(r1);
      H.own(r4, r10, r9, false);
      r10 = "timeout";
      r9 = make4374(r1);
      H.own(r4, r10, r9, false);
      r10 = "any";
      r9 = make4375(r1);
      H.own(r4, r10, r9, false);
      r3 = H.keyOf(r3);
      r1[10] = r3;
      r3 = make4376(r1);
      H.accessors(r7, r8, r3, r0, false);
      r3 = make4377(r1);
      H.accessors(r7, r6, r3, r0, false);
      r6 = "onabort";
      r3 = make4378(r1);
      H.accessors(r7, r6, r3, r0, false);
      r3 = make4379(r1);
      H.accessors(r7, r6, r0, r3, false);
      r6 = "throwIfAborted";
      r3 = make4380(r0);
      H.own(r7, r6, r3, false);
      r1[8] = r4;
      r1[9] = r4;
      r1[6] = r4;
      r5.AbortSignal = r4;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperties;
      r6 = r4.prototype;
      r3 = {aborted: null, reason: null, onabort: null, throwIfAborted: null};
      r9 = {enumerable: true};
      r3.aborted = r9;
      r9 = {enumerable: true};
      r3.reason = r9;
      r9 = {enumerable: true};
      r3.onabort = r9;
      r9 = {enumerable: true};
      r3.throwIfAborted = r9;
      r3 = Reflect.apply(r7, r8, [r6, r3]);
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = r4.prototype;
      r3 = H.globalValue("Symbol");
      r6 = r3.toStringTag;
      r3 = {configurable: true, value: "AbortSignal"};
      r3 = Reflect.apply(r8, r9, [r7, r6, r3]);
      r3 = make4381(r0);
      r5.AbortSignal_public = r3;
      r1[7] = r3;
      r3 = H.globalValue("Object");
      r2 = r3.getOwnPropertyNames;
      r3 = Reflect.apply(r2, r3, [r4]);
      r2 = r3.forEach;
      r1 = make4382(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F4370 · createAbortSignal
  function make4370(env) {
    return H.capture(function createAbortSignal() {
      const value = env[6];
      return Reflect.construct(value, []);
    }, env);
  }

  // F4371 · abortSignal
  function make4371(env) {
    return H.capture(function abortSignal() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r5 = arguments[0];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r3 = r2[2];
        r7 = r3.default;
        r4 = void 0;
        r8 = "AbortError";
        r9 = "signal is aborted without reason";
        r10 = r4;
        r3 = Reflect.construct(r7, [r9, r8]);
        r5 = H.isObject(r3) ? r3 : r4;
      }
      r4 = arguments[1];
      r3 = r2[4];
      r6 = r4[r3];
      r1 = false;
      if (!(!(r6 === r1))) {
        r1 = true;
        r4[r3] = r1;
        r3 = r2[5];
        r4[r3] = r5;
        r5 = r2[0];
        r3 = r2[1];
        r3 = r3[6];
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.dispatchTrustedEvent;
        r2 = r2[3];
        r6 = r2.default;
        r5 = void 0;
        r9 = "abort";
        r10 = r5;
        r2 = Reflect.construct(r6, [r9]);
        r2 = H.isObject(r2) ? r2 : r5;
        r2 = Reflect.apply(r3, r0, [r4, r2]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F4372 · AbortSignal
  function make4372(env) {
    return H.capture(function AbortSignal() {
      "use strict";
      const value = env[9];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const value4 = env[10];
      H.own(value3, value4, false, true);
      return value3;
    }, env);
  }

  // F4373 · abort
  function make4373(env) {
    return H.capture(function abort(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r5 = arg1;
      r2 = r3[6];
      r4 = void 0;
      r0 = void 0;
      r11 = void 0;
      r2 = Reflect.construct(r2, []);
      if (!(!(r5 === r0))) {
        r4 = r3[2];
        r8 = r4.default;
        r6 = void 0;
        r9 = "AbortError";
        r10 = "signal is aborted without reason";
        r11 = r6;
        r4 = Reflect.construct(r8, [r10, r9]);
        r5 = H.isObject(r4) ? r4 : r6;
      }
      r4 = r3[4];
      r6 = r2[r4];
      r1 = false;
      if (!(!(r6 === r1))) {
        r1 = true;
        r2[r4] = r1;
        r4 = r3[5];
        r2[r4] = r5;
        r5 = r3[0];
        r4 = r3[1];
        r4 = r4[6];
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r4.dispatchTrustedEvent;
        r3 = r3[3];
        r6 = r3.default;
        r5 = void 0;
        r10 = "abort";
        r11 = r5;
        r3 = Reflect.construct(r6, [r10]);
        r3 = H.isObject(r3) ? r3 : r5;
        r3 = Reflect.apply(r4, r0, [r2, r3]);
      }
      return r2;
    }, env);
  }

  // F4374 · timeout
  function make4374(env) {
    return H.capture(function timeout(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r0 = 0;
      if (!(r5 >= r0)) {
        r2 = globalThis;
        r4 = H.globalValue("TypeError");
        r3 = void 0;
        r7 = "Failed to execute 'timeout' on 'AbortSignal': The provided value has to be a non-negative number.";
        r8 = r3;
        r2 = Reflect.construct(r4, [r7]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r2 = env;
      r3 = H.scope(env);
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[4];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.AbortController;
      r4 = void 0;
      r8 = r4;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r4;
      r3[0] = r2;
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r3 = make19511(r3);
      r3 = Reflect.apply(r4, r1, [r3, r5]);
      r2 = r2.signal;
      return r2;
    }, env);
  }

  // F4375 · any
  function make4375(env) {
    return H.capture(function any(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arg1;
            r7 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r5 = Reflect.apply(r5, r6, [r12]);
            if (r5) { block = 53; continue; }
            r8 = H.globalValue("TypeError");
            r6 = void 0;
            r17 = "The signals value must be an instance of Array";
            r18 = r6;
            r5 = Reflect.construct(r8, [r17]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 53:
            r6 = env;
            r5 = r12.length;
            r1 = 0;
            r4 = r1 < r5;
            r3 = 1;
            r0 = 0;
            if (!r4) { block = 149; continue; }
          case 75:
            r8 = r12[r0];
            r5 = r6[8];
            r4 = r8 instanceof r5;
            r2 = r0;
            if (r4) { block = 136; continue; }
            r9 = H.globalValue("TypeError");
            r8 = void 0;
            r10 = "]\" argument must be an instance of AbortSignal";
            r5 = "The \"signals[";
            r5 = r5 + r2;
            r17 = r5 + r10;
            r18 = r8;
            r5 = Reflect.construct(r9, [r17]);
            r5 = H.isObject(r5) ? r5 : r8;
            throw r5;
          case 136:
            r0 = r2 + r3;
            r5 = r12.length;
            if (r0 < r5) { block = 75; continue; }
          case 149:
            r5 = r12.length;
            r4 = r1 < r5;
            r0 = 0;
            if (!r4) { block = 195; continue; }
          case 163:
            r5 = r12[r0];
            r7 = r5.aborted;
            r2 = r0;
            if (r7) { block = 356; continue; }
            r0 = r2 + r3;
            r7 = r12.length;
            if (r0 < r7) { block = 163; continue; }
          case 195:
            r11 = H.scope(null);
            r8 = r6[0];
            r7 = r6[1];
            r7 = r7[4];
            r4 = void 0;
            r7 = Reflect.apply(r8, r4, [r7]);
            r7 = r7.AbortController;
            r8 = void 0;
            r18 = r8;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r8;
            r11[0] = r7;
            r10 = [];
            r11[1] = r10;
            r8 = make19512(r11);
            r11[2] = r8;
            r8 = r12.length;
            r4 = r1 < r8;
            r9 = "abort";
            r0 = 0;
            r1 = 0;
            if (!r4) { block = 349; continue; }
          case 282:
            r8 = H.scope(r11);
            r15 = r12[r0];
            r8[0] = r15;
            r14 = make30483(r8);
            r8[1] = r14;
            r13 = r15.addEventListener;
            r13 = Reflect.apply(r13, r15, [r9, r14]);
            r13 = r10.push;
            r8 = make30484(r8);
            r8 = Reflect.apply(r13, r10, [r8]);
            r0 = r1 + r3;
            r8 = r12.length;
            r1 = r0;
            if (r1 < r8) { block = 282; continue; }
          case 349:
            r7 = r7.signal;
            return r7;
          case 356:
            r7 = r6[8];
            r6 = r7.abort;
            r5 = r5.reason;
            r5 = Reflect.apply(r6, r7, [r5]);
            return r5;
        }
      }
    }, env);
  }

  // F4376 · get aborted
  function make4376(env) {
    return H.capture(function fn4376() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = this;
      r2 = env;
      r2 = r2[4];
      r2 = r1[r2];
      if (!(!(typeof r2 === "boolean"))) {
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r4 = "null";
      r0 = null;
      if (!(r1 === r0)) {
        r4 = typeof r1;
      }
      r2 = void 0;
      r1 = "Expected 'this' to be an 'AbortSignal' object, but got ";
      r5 = r1 + r4;
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4377 · get reason
  function make4377(env) {
    return H.capture(function fn4377() {
      "use strict";
      const value = env[5];
      return this[value];
    }, env);
  }

  // F4378 · get onabort
  function make4378(env) {
    return H.capture(function fn4378() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "abort");
    }, env);
  }

  // F4379 · set onabort
  function make4379(env) {
    return H.capture(function fn4379(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "abort", arg1);
      return void 0;
    }, env);
  }

  // F4380 · throwIfAborted
  function make4380(env) {
    return H.capture(function throwIfAborted() {
      "use strict";
      var r0, r1, r2;
      r1 = this;
      r2 = r1.aborted;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r1 = r1.reason;
      throw r1;
    }, env);
  }

  // F4381 · AbortSignal
  function make4381(env) {
    return H.capture(function AbortSignal() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'AbortSignal': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F4382
  function make4382(env) {
    return H.capture(function fn4382(arg1) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = env[7];
      const global_Object2 = H.globalValue("Object");
      const get_getOwnPropertyDescriptor = global_Object2.getOwnPropertyDescriptor;
      const value2 = env[6];
      const value3 = Reflect.apply(get_getOwnPropertyDescriptor, global_Object2, [value2, arg1]);
      Reflect.apply(get_defineProperty, global_Object, [value, arg1, value3]);
      return void 0;
    }, env);
  }

  // F19511
  function make19511(env) {
    return H.capture(function fn19511() {
      "use strict";
      const value = env[0];
      const get_abort = value.abort;
      const get_p = env.p;
      const value2 = get_p[2];
      const get_default = value2.default;
      const value3 = Reflect.construct(get_default, ["signal timed out", "TimeoutError"]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      return Reflect.apply(get_abort, value, [value4]);
    }, env);
  }

  // F19512 · cleanup
  function make19512(env) {
    return H.capture(function cleanup() {
      "use strict";
    }, env);
  }

  // F30482
  function make30482(env) {
    return H.capture(function fn30482(arg1) {
      "use strict";
      return arg1();
    }, env);
  }

  // F30483 · onAbort
  function make30483(env) {
    return H.capture(function onAbort() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p;
      r4 = r1[0];
      r3 = r4.abort;
      r2 = env;
      r2 = r2[0];
      r2 = r2.reason;
      r2 = Reflect.apply(r3, r4, [r2]);
      r2 = r1[2];
      if (!(typeof r2 === "function")) {
        r5 = "Trying to call a non-function";
        r2 = H.invalid(r5);
      }
      r3 = r1[1];
      r2 = r3.forEach;
      r0 = void 0;
      r1 = make30482(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F30484
  function make30484(env) {
    return H.capture(function fn30484() {
      "use strict";
      const value = env[0];
      const get_removeEventListener = value.removeEventListener;
      const value2 = env[1];
      return Reflect.apply(get_removeEventListener, value, ["abort", value2]);
    }, env);
  }

  return make175(void 0);
};
