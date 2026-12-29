// Metro 1592 · NativeGesture
module.exports = function(H) {
  // F1593
  function make1593(env) {
    return H.capture(function module1592(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.NativeGesture = r0;
      r1 = dependencies;
      r4 = r1[0];
      r1 = metroRequire;
      r1 = Reflect.apply(r1, r0, [r4]);
      r1 = r1.BaseGesture;
      r1 = H.derived(make11504(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "shouldActivateOnStart";
      r4 = make11505(r0);
      H.own(r6, r5, r4, false);
      r5 = "disallowInterruption";
      r4 = make11506(r0);
      H.own(r6, r5, r4, false);
      r3[0] = r1;
      r2.NativeGesture = r1;
      return r0;
    }, env);
  }

  // F11504 · NativeGesture
  function make11504(env) {
    return H.capture(function NativeGesture() {
      "use strict";
      const get_target = new.target;
      const value = env[0];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const value5 = {};
      H.own(value4, "config", value5);
      value4.handlerName = "NativeViewGestureHandler";
      return value4;
    }, env);
  }

  // F11505 · shouldActivateOnStart
  function make11505(env) {
    return H.capture(function shouldActivateOnStart(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.shouldActivateOnStart = arg1;
      return this;
    }, env);
  }

  // F11506 · disallowInterruption
  function make11506(env) {
    return H.capture(function disallowInterruption(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.disallowInterruption = arg1;
      return this;
    }, env);
  }

  return make1593(void 0);
};
