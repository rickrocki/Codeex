// Metro 281 · PressabilityPerformanceEventEmitter
module.exports = function(H) {
  // F282
  function make282(env) {
    return H.capture(function module281(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = exports;
      r1 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.defineProperty;
      r3 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r4, r5, [r2, r3, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = make4724(r0); r3 = r1.prototype;
      r5 = r3;
      r4 = "addListener";
      r3 = make4725(r0);
      H.own(r5, r4, r3, false);
      r4 = "removeListener";
      r3 = make4726(r0);
      H.own(r5, r4, r3, false);
      r4 = "emitEvent";
      r3 = make4727(r0);
      H.own(r5, r4, r3, false);
      r1 = r1.prototype;
      r1 = Object.setPrototypeOf({_listeners: null}, r1);
      r3 = [];
      r1._listeners = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4724 · PressabilityPerformanceEventEmitter
  function make4724(env) {
    return H.capture(function PressabilityPerformanceEventEmitter() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({_listeners: null}, get_prototype);
      const value2 = [];
      value._listeners = value2;
      return value;
    }, env);
  }

  // F4725 · addListener
  function make4725(env) {
    return H.capture(function addListener(arg1) {
      "use strict";
      const get__listeners = this._listeners;
      const get_push = get__listeners.push;
      Reflect.apply(get_push, get__listeners, [arg1]);
      return void 0;
    }, env);
  }

  // F4726 · removeListener
  function make4726(env) {
    return H.capture(function removeListener(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = this;
      r5 = r2._listeners;
      r4 = r5.indexOf;
      r3 = arg1;
      r4 = Reflect.apply(r4, r5, [r3]);
      r0 = -1;
      if (!(!(r4 > r0))) {
        r3 = r2._listeners;
        r2 = r3.splice;
        r0 = 1;
        r2 = Reflect.apply(r2, r3, [r4, r0]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4727 · emitEvent
  function make4727(env) {
    return H.capture(function emitEvent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = this;
      r2 = r3._listeners;
      r2 = r2.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r2 = H.scope(env);
        r4 = arg1;
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, []);
        r2[0] = r4;
        r4 = r3._listeners;
        r3 = r4.forEach;
        r2 = make19578(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19578
  function make19578(env) {
    return H.capture(function fn19578(arg1) {
      "use strict";
      const value = env[0];
      return arg1(value);
    }, env);
  }

  return make282(void 0);
};
