// Metro 229 · LegacySyntheticEvent
module.exports = function(H) {
  // F230
  function make230(env) {
    return H.capture(function module229(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = H.derived(make4569(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "nativeEvent";
      r4 = make4570(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "dispatchConfig";
      r4 = make4571(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "persist";
      r4 = make4572(r0);
      H.own(r6, r5, r4, false);
      r5 = "isDefaultPrevented";
      r4 = make4573(r0);
      H.own(r6, r5, r4, false);
      r5 = "isPropagationStopped";
      r4 = make4574(r0);
      H.own(r6, r5, r4, false);
      r3[0] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4569 · LegacySyntheticEvent
  function make4569(env) {
    return H.capture(function LegacySyntheticEvent(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg4;
      r6 = new.target;
      r1 = env;
      r1 = r1[0];
      r5 = H.proto(r1);
      r3 = void 0;
      r7 = arg2;
      r8 = arg1;
      r9 = r3;
      r1 = Reflect.construct(r5, [r8, r7], r6);
      r1 = H.isObject(r1) ? r1 : r3;
      r3 = H.EMPTY;
      if (r3 !== H.EMPTY) H.invalid('Repeated super call');
      r3 = arg3;
      r1._nativeEvent = r3;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = null;
      }
      r1._dispatchConfig = r2;
      return r1;
    }, env);
  }

  // F4570 · get nativeEvent
  function make4570(env) {
    return H.capture(function fn4570() {
      "use strict";
      return this._nativeEvent;
    }, env);
  }

  // F4571 · get dispatchConfig
  function make4571(env) {
    return H.capture(function fn4571() {
      "use strict";
      return this._dispatchConfig;
    }, env);
  }

  // F4572 · persist
  function make4572(env) {
    return H.capture(function persist() {
      "use strict";
      return void 0;
    }, env);
  }

  // F4573 · isDefaultPrevented
  function make4573(env) {
    return H.capture(function isDefaultPrevented() {
      "use strict";
      return this.defaultPrevented;
    }, env);
  }

  // F4574 · isPropagationStopped
  function make4574(env) {
    return H.capture(function isPropagationStopped() {
      "use strict";
      return this.cancelBubble;
    }, env);
  }

  return make230(void 0);
};
