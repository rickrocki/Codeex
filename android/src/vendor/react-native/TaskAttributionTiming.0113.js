// Metro 113 · TaskAttributionTiming
module.exports = function(H) {
  // F114
  function make114(env) {
    return H.capture(function module113(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r2 = metroRequire;
      r3 = exports;
      r1 = dependencies;
      r5 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r3, r7, r6]);
      r0 = void 0;
      r3.PerformanceLongTaskTiming = r0;
      r3.PerformanceLongTaskTiming_public = r0;
      r3.TaskAttributionTiming = r0;
      r3.TaskAttributionTiming_public = r0;
      r6 = r1[0];
      r6 = Reflect.apply(r2, r0, [r6]);
      r7 = r6.PerformanceEntry;
      r6 = H.derived(make4044(r4), r7);
      r4[1] = r6;
      r3.TaskAttributionTiming = r6;
      r7 = make4045(r0);
      r3.TaskAttributionTiming_public = r7;
      r6 = r6.prototype;
      r7.prototype = r6;
      r7 = H.globalValue("Object");
      r6 = r7.preventExtensions;
      r5 = [];
      r5 = Reflect.apply(r6, r7, [r5]);
      r4[0] = r5;
      r1 = r1[0];
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.PerformanceEntry;
      r1 = H.derived(make4046(r4), r1); r2 = r1.prototype;
      r6 = "attribution";
      r5 = make4047(r4);
      H.accessors(r2, r6, r5, r0, false);
      r6 = "toJSON";
      r5 = make4048(r4);
      H.own(r2, r6, r5, false);
      r4[3] = r1;
      r4[2] = r2;
      r3.PerformanceLongTaskTiming = r1;
      r2 = make4049(r0);
      r3.PerformanceLongTaskTiming_public = r2;
      r1 = r1.prototype;
      r2.prototype = r1;
      return r0;
    }, env);
  }

  // F4044 · TaskAttributionTiming
  function make4044(env) {
    return H.capture(function TaskAttributionTiming() {
      "use strict";
      const value = env[1];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F4045 · TaskAttributionTiming
  function make4045(env) {
    return H.capture(function TaskAttributionTiming() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'TaskAttributionTiming': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F4046 · PerformanceLongTaskTiming
  function make4046(env) {
    return H.capture(function PerformanceLongTaskTiming(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[3];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, ["longtask", arg1], get_target);
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      return H.isObject(value3) ? value3 : void 0;
    }, env);
  }

  // F4047 · get attribution
  function make4047(env) {
    return H.capture(function fn4047() {
      "use strict";
      return env[0];
    }, env);
  }

  // F4048 · toJSON
  function make4048(env) {
    return H.capture(function toJSON() {
      "use strict";
      const value = {};
      const value2 = env[2];
      const value3 = H.proto(value2);
      const value4 = Reflect.get(value3, "toJSON", this);
      const value5 = Reflect.apply(value4, this, []);
      H.spread(value, value5);
      const get_attribution = this.attribution;
      H.own(value, "attribution", get_attribution);
      return value;
    }, env);
  }

  // F4049 · PerformanceLongTaskTiming
  function make4049(env) {
    return H.capture(function PerformanceLongTaskTiming() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'PerformanceLongTaskTiming': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make114(void 0);
};
