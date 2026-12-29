// Metro 696 · AbortSignal
module.exports = function(H) {
  // F697
  function make697(env) {
    return H.capture(function module696(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = H.scope(env);
      r2 = exports;
      r3 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r5, r6, [r2, r4, r3]);
      r0 = void 0;
      r2.AbortController = r0;
      r2.AbortSignal = r0;
      r1[1] = r0;
      r3 = dependencies;
      r4 = r3[0];
      r3 = metroRequire;
      r3 = Reflect.apply(r3, r0, [r4]);
      r3 = r3.EventTargetLite;
      r3 = H.derived(make6458(r1), r3); r4 = r3.prototype;
      r7 = r4;
      r5 = "abort";
      r4 = make6459(r1);
      H.own(r3, r5, r4, false);
      r6 = "timeout";
      r4 = make6460(r1);
      H.own(r3, r6, r4, false);
      r6 = "throwIfAborted";
      r4 = make6461(r0);
      H.own(r7, r6, r4, false);
      r6 = "__abort";
      r4 = make6462(r0);
      H.own(r7, r6, r4, false);
      r1[1] = r3;
      r1[2] = r3;
      r1[0] = r3;
      r2.AbortSignal = r3;
      r1 = make6463(r1); r3 = r1.prototype;
      r4 = r3;
      r3 = make6464(r0);
      H.own(r4, r5, r3, false);
      r2.AbortController = r1;
      return r0;
    }, env);
  }

  // F6458 · AbortSignal
  function make6458(env) {
    return H.capture(function AbortSignal() {
      "use strict";
      const value = env[2];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      H.own(value3, "aborted", false);
      H.own(value3, "reason", void 0);
      H.own(value3, "onabort", null);
      return value3;
    }, env);
  }

  // F6459 · abort
  function make6459(env) {
    return H.capture(function abort(arg1) {
      "use strict";
      const value = env[1];
      const value2 = Reflect.construct(value, []);
      const get___abort = value2.__abort;
      Reflect.apply(get___abort, value2, [arg1]);
      return value2;
    }, env);
  }

  // F6460 · timeout
  function make6460(env) {
    return H.capture(function timeout(arg1) {
      "use strict";
      const scope = H.scope(null);
      const value = env[1];
      const value2 = Reflect.construct(value, []);
      scope[0] = value2;
      const global_setTimeout = H.globalValue("setTimeout");
      const value3 = make20520(scope);
      global_setTimeout(value3, arg1);
      return value2;
    }, env);
  }

  // F6461 · throwIfAborted
  function make6461(env) {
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

  // F6462 · __abort
  function make6462(env) {
    return H.capture(function __abort(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = this;
      r2 = r4.aborted;
      r1 = void 0;
      if (!(r2)) {
        r2 = arg1;
        r0 = true;
        r4.aborted = r0;
        if (!(!(r2 === r1))) {
          r3 = globalThis;
          r6 = H.globalValue("Error");
          r5 = void 0;
          r7 = "[Worklets] The operation was aborted.";
          r8 = r5;
          r3 = Reflect.construct(r6, [r7]);
          r3 = H.isObject(r3) ? r3 : r5;
          r5 = "AbortError";
          r3.name = r5;
          r2 = r3;
        }
        r4.reason = r2;
        r3 = r4.__dispatch;
        r2 = "abort";
        r2 = Reflect.apply(r3, r4, [r2]);
        return r1;
      }
      return r1;
    }, env);
  }

  // F6463 · AbortController
  function make6463(env) {
    return H.capture(function AbortController() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({signal: null}, get_prototype);
      const value2 = env[0];
      const value3 = Reflect.construct(value2, []);
      value.signal = value3;
      return value;
    }, env);
  }

  // F6464 · abort
  function make6464(env) {
    return H.capture(function abort(arg1) {
      "use strict";
      const get_signal = this.signal;
      const get___abort = get_signal.__abort;
      Reflect.apply(get___abort, get_signal, [arg1]);
      return void 0;
    }, env);
  }

  // F20520
  function make20520(env) {
    return H.capture(function fn20520() {
      "use strict";
      const value = env[0];
      const get___abort = value.__abort;
      const global_Error = H.globalValue("Error");
      const value2 = Reflect.construct(global_Error, ["[Worklets] The operation timed out."]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value3.name = "TimeoutError";
      return Reflect.apply(get___abort, value, [value3]);
    }, env);
  }

  return make697(void 0);
};
