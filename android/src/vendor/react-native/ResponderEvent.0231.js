// Metro 231 · ResponderEvent
module.exports = function(H) {
  // F232
  function make232(env) {
    return H.capture(function module231(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r1 = r1.default;
      r1 = H.derived(make4580(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "touchHistory";
      r4 = make4581(r0);
      H.accessors(r6, r5, r4, r0, false);
      r3[0] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4580 · ResponderEvent
  function make4580(env) {
    return H.capture(function ResponderEvent(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      const get_target = new.target;
      const value = env[0];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1, arg2, arg3, arg4], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4._touchHistory = arg5;
      return value4;
    }, env);
  }

  // F4581 · get touchHistory
  function make4581(env) {
    return H.capture(function fn4581() {
      "use strict";
      return this._touchHistory;
    }, env);
  }

  return make232(void 0);
};
