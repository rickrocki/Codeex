// Metro 1589 · FlingGesture
module.exports = function(H) {
  // F1590
  function make1590(env) {
    return H.capture(function module1589(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.FlingGesture = r0;
      r1 = dependencies;
      r4 = r1[0];
      r1 = metroRequire;
      r1 = Reflect.apply(r1, r0, [r4]);
      r1 = r1.BaseGesture;
      r1 = H.derived(make11492(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "numberOfPointers";
      r4 = make11493(r0);
      H.own(r6, r5, r4, false);
      r5 = "direction";
      r4 = make11494(r0);
      H.own(r6, r5, r4, false);
      r3[0] = r1;
      r2.FlingGesture = r1;
      return r0;
    }, env);
  }

  // F11492 · FlingGesture
  function make11492(env) {
    return H.capture(function FlingGesture() {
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
      value4.handlerName = "FlingGestureHandler";
      return value4;
    }, env);
  }

  // F11493 · numberOfPointers
  function make11493(env) {
    return H.capture(function numberOfPointers(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.numberOfPointers = arg1;
      return this;
    }, env);
  }

  // F11494 · direction
  function make11494(env) {
    return H.capture(function direction(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.direction = arg1;
      return this;
    }, env);
  }

  return make1590(void 0);
};
