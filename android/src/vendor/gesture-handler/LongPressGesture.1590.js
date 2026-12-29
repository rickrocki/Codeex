// Metro 1590 · LongPressGesture
module.exports = function(H) {
  // F1591
  function make1591(env) {
    return H.capture(function module1590(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.LongPressGesture = r0;
      r1 = dependencies;
      r4 = r1[0];
      r1 = metroRequire;
      r1 = Reflect.apply(r1, r0, [r4]);
      r1 = r1.BaseGesture;
      r1 = H.derived(make11495(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "minDuration";
      r4 = make11496(r0);
      H.own(r6, r5, r4, false);
      r5 = "maxDistance";
      r4 = make11497(r0);
      H.own(r6, r5, r4, false);
      r5 = "numberOfPointers";
      r4 = make11498(r0);
      H.own(r6, r5, r4, false);
      r3[0] = r1;
      r2.LongPressGesture = r1;
      return r0;
    }, env);
  }

  // F11495 · LongPressGesture
  function make11495(env) {
    return H.capture(function LongPressGesture() {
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
      value4.handlerName = "LongPressGestureHandler";
      const get_shouldCancelWhenOutside = value4.shouldCancelWhenOutside;
      Reflect.apply(get_shouldCancelWhenOutside, value4, [true]);
      return value4;
    }, env);
  }

  // F11496 · minDuration
  function make11496(env) {
    return H.capture(function minDuration(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.minDurationMs = arg1;
      return this;
    }, env);
  }

  // F11497 · maxDistance
  function make11497(env) {
    return H.capture(function maxDistance(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.maxDist = arg1;
      return this;
    }, env);
  }

  // F11498 · numberOfPointers
  function make11498(env) {
    return H.capture(function numberOfPointers(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.numberOfPointers = arg1;
      return this;
    }, env);
  }

  return make1591(void 0);
};
