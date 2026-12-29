// Metro 1583 · TapGesture
module.exports = function(H) {
  // F1584
  function make1584(env) {
    return H.capture(function module1583(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.TapGesture = r0;
      r1 = dependencies;
      r4 = r1[0];
      r1 = metroRequire;
      r1 = Reflect.apply(r1, r0, [r4]);
      r1 = r1.BaseGesture;
      r1 = H.derived(make11433(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "minPointers";
      r4 = make11434(r0);
      H.own(r6, r5, r4, false);
      r5 = "numberOfTaps";
      r4 = make11435(r0);
      H.own(r6, r5, r4, false);
      r5 = "maxDistance";
      r4 = make11436(r0);
      H.own(r6, r5, r4, false);
      r5 = "maxDuration";
      r4 = make11437(r0);
      H.own(r6, r5, r4, false);
      r5 = "maxDelay";
      r4 = make11438(r0);
      H.own(r6, r5, r4, false);
      r5 = "maxDeltaX";
      r4 = make11439(r0);
      H.own(r6, r5, r4, false);
      r5 = "maxDeltaY";
      r4 = make11440(r0);
      H.own(r6, r5, r4, false);
      r3[0] = r1;
      r2.TapGesture = r1;
      return r0;
    }, env);
  }

  // F11433 · TapGesture
  function make11433(env) {
    return H.capture(function TapGesture() {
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
      value4.handlerName = "TapGestureHandler";
      const get_shouldCancelWhenOutside = value4.shouldCancelWhenOutside;
      Reflect.apply(get_shouldCancelWhenOutside, value4, [true]);
      return value4;
    }, env);
  }

  // F11434 · minPointers
  function make11434(env) {
    return H.capture(function minPointers(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.minPointers = arg1;
      return this;
    }, env);
  }

  // F11435 · numberOfTaps
  function make11435(env) {
    return H.capture(function numberOfTaps(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.numberOfTaps = arg1;
      return this;
    }, env);
  }

  // F11436 · maxDistance
  function make11436(env) {
    return H.capture(function maxDistance(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.maxDist = arg1;
      return this;
    }, env);
  }

  // F11437 · maxDuration
  function make11437(env) {
    return H.capture(function maxDuration(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.maxDurationMs = arg1;
      return this;
    }, env);
  }

  // F11438 · maxDelay
  function make11438(env) {
    return H.capture(function maxDelay(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.maxDelayMs = arg1;
      return this;
    }, env);
  }

  // F11439 · maxDeltaX
  function make11439(env) {
    return H.capture(function maxDeltaX(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.maxDeltaX = arg1;
      return this;
    }, env);
  }

  // F11440 · maxDeltaY
  function make11440(env) {
    return H.capture(function maxDeltaY(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.maxDeltaY = arg1;
      return this;
    }, env);
  }

  return make1584(void 0);
};
