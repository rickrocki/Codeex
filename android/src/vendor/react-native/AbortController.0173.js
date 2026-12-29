// Metro 173 · AbortController
module.exports = function(H) {
  // F174
  function make174(env) {
    return H.capture(function module173(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = H.scope(env);
      r1 = metroRequire;
      r4[0] = r1;
      r3 = exports;
      r1 = dependencies;
      r4[1] = r1;
      r1 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r6, r7, [r3, r5, r2]);
      r0 = void 0;
      r3.AbortController = r0;
      r5 = H.globalValue("Symbol");
      r2 = "aborted";
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[2] = r2;
      r2 = make4367(r4); r5 = r2.prototype;
      r6 = r5;
      r7 = "signal";
      r5 = make4368(r4);
      H.accessors(r6, r7, r5, r0, false);
      r5 = "abort";
      r4 = make4369(r4);
      H.own(r6, r5, r4, false);
      r3.AbortController = r2;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperties;
      r4 = r2.prototype;
      r3 = {signal: null, abort: null};
      r7 = {enumerable: true};
      r3.signal = r7;
      r7 = {enumerable: true};
      r3.abort = r7;
      r3 = Reflect.apply(r5, r6, [r4, r3]);
      r5 = H.globalValue("Object");
      r4 = r5.defineProperty;
      r3 = r2.prototype;
      r1 = H.globalValue("Symbol");
      r2 = r1.toStringTag;
      r1 = {configurable: true, value: "AbortController"};
      r1 = Reflect.apply(r4, r5, [r3, r2, r1]);
      return r0;
    }, env);
  }

  // F4367 · AbortController
  function make4367(env) {
    return H.capture(function AbortController() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      const value2 = env[2];
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[0];
      const value6 = value3(value5);
      const get_createAbortSignal = value6.createAbortSignal;
      const value7 = Reflect.apply(get_createAbortSignal, value6, []);
      value[value2] = value7;
      return value;
    }, env);
  }

  // F4368 · get signal
  function make4368(env) {
    return H.capture(function fn4368() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = this;
      r2 = env;
      r2 = r2[2];
      r2 = r1[r2];
      r0 = null;
      if (!(r2 == r0)) {
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r4 = "Expected 'this' to be an 'AbortController' object, but got ";
      r1 = typeof r1;
      r5 = r4 + r1;
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4369 · abort
  function make4369(env) {
    return H.capture(function abort(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = this;
      r3 = env;
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[0];
      r0 = void 0;
      r6 = Reflect.apply(r5, r0, [r4]);
      r5 = r6.abortSignal;
      r3 = r3[2];
      r4 = r2[r3];
      r1 = null;
      if (!(r4 == r1)) {
        r3 = arg1;
        r3 = Reflect.apply(r5, r6, [r3, r4]);
        return r0;
      }
      r3 = globalThis;
      r4 = H.globalValue("TypeError");
      r3 = void 0;
      r5 = "Expected 'this' to be an 'AbortController' object, but got ";
      r2 = typeof r2;
      r8 = r5 + r2;
      r9 = r3;
      r2 = Reflect.construct(r4, [r8]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  return make174(void 0);
};
