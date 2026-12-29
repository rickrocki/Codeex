// Metro 109 · PerformanceEventTiming
module.exports = function(H) {
  // F110
  function make110(env) {
    return H.capture(function module109(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = H.scope(env);
      r1 = global;
      r2[0] = r1;
      r4 = metroRequire;
      r3 = exports;
      r1 = dependencies;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r3, r6, r5]);
      r0 = void 0;
      r3.EventCounts = r0;
      r3.EventCounts_public = r0;
      r3.PerformanceEventTiming = r0;
      r3.PerformanceEventTiming_public = r0;
      r5 = r1[0];
      r7 = Reflect.apply(r4, r0, [r5]);
      r6 = r7.default;
      r5 = r1[1];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r2[1] = r5;
      r1 = r1[2];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.PerformanceEntry;
      r4 = Symbol("#processingStart");
      r2[3] = r4;
      r4 = Symbol("#processingEnd");
      r2[4] = r4;
      r4 = Symbol("#interactionId");
      r2[5] = r4;
      r1 = H.derived(make4012(r2), r1); r4 = r1.prototype;
      r6 = "processingStart";
      r5 = make4013(r2);
      H.accessors(r4, r6, r5, r0, false);
      r6 = "processingEnd";
      r5 = make4014(r2);
      H.accessors(r4, r6, r5, r0, false);
      r6 = "interactionId";
      r5 = make4015(r2);
      H.accessors(r4, r6, r5, r0, false);
      r6 = "toJSON";
      r5 = make4016(r2);
      H.own(r4, r6, r5, false);
      r2[7] = r1;
      r2[6] = r4;
      r3.PerformanceEventTiming = r1;
      r4 = make4017(r0);
      r3.PerformanceEventTiming_public = r4;
      r1 = r1.prototype;
      r4.prototype = r1;
      r1 = make4018(r0); r4 = r1.prototype;
      r5 = r4;
      r6 = "size";
      r4 = make4019(r2);
      H.accessors(r5, r6, r4, r0, false);
      r6 = "entries";
      r4 = make4020(r2);
      H.own(r5, r6, r4, false);
      r6 = "forEach";
      r4 = make4021(r2);
      H.own(r5, r6, r4, false);
      r6 = "get";
      r4 = make4022(r2);
      H.own(r5, r6, r4, false);
      r6 = "has";
      r4 = make4023(r2);
      H.own(r5, r6, r4, false);
      r6 = "keys";
      r4 = make4024(r2);
      H.own(r5, r6, r4, false);
      r4 = "values";
      r2 = make4025(r2);
      H.own(r5, r4, r2, false);
      r3.EventCounts = r1;
      r2 = make4026(r0);
      r3.EventCounts_public = r2;
      r1 = r1.prototype;
      r2.prototype = r1;
      return r0;
    }, env);
  }

  // F4012 · PerformanceEventTiming
  function make4012(env) {
    return H.capture(function PerformanceEventTiming(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r3 = arg1;
      r7 = new.target;
      r2 = r4[7];
      r6 = H.proto(r2);
      r5 = void 0;
      r9 = "event";
      r10 = r5;
      r8 = r3;
      r2 = Reflect.construct(r6, [r9, r8], r7);
      r2 = H.isObject(r2) ? r2 : r5;
      r5 = H.EMPTY;
      if (r5 !== H.EMPTY) H.invalid('Repeated super call');
      r7 = r4[3];
      r1 = r7 in r2;
      if (!(r1)) {
        r1 = void 0;
        H.own(r2, r7, r1, false);
        r6 = r4[4];
        H.own(r2, r6, r1, false);
        r4 = r4[5];
        H.own(r2, r4, r1, false);
        r5 = r3.processingStart;
        r1 = null;
        if (!(!(r5 == r1))) {
          r5 = 0;
        }
        H.setPrivate(r2, r7, r5);
        r5 = r3.processingEnd;
        if (!(!(r5 == r1))) {
          r5 = 0;
        }
        H.setPrivate(r2, r6, r5);
        r3 = r3.interactionId;
        if (!(!(r3 == r1))) {
          r3 = 0;
        }
        H.setPrivate(r2, r4, r3);
        return r2;
      }
      r9 = "Cannot initialize private field twice.";
      r2 = H.invalid(r9);
    }, env);
  }

  // F4013 · get processingStart
  function make4013(env) {
    return H.capture(function fn4013() {
      "use strict";
      const value = env[3];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4014 · get processingEnd
  function make4014(env) {
    return H.capture(function fn4014() {
      "use strict";
      const value = env[4];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4015 · get interactionId
  function make4015(env) {
    return H.capture(function fn4015() {
      "use strict";
      const value = env[5];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4016 · toJSON
  function make4016(env) {
    return H.capture(function toJSON() {
      "use strict";
      const value = {};
      const value2 = env[6];
      const value3 = H.proto(value2);
      const value4 = Reflect.get(value3, "toJSON", this);
      const value5 = Reflect.apply(value4, this, []);
      H.spread(value, value5);
      const value6 = env[3];
      const value7 = H.readPrivate(this, value6);
      H.own(value, "processingStart", value7);
      const value8 = env[4];
      const value9 = H.readPrivate(this, value8);
      H.own(value, "processingEnd", value9);
      const value10 = env[5];
      const value11 = H.readPrivate(this, value10);
      H.own(value, "interactionId", value11);
      return value;
    }, env);
  }

  // F4017 · PerformanceEventTiming
  function make4017(env) {
    return H.capture(function PerformanceEventTiming() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'PerformanceEventTiming': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F4018 · EventCounts
  function make4018(env) {
    return H.capture(function EventCounts() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      return H.objectOf(get_prototype);
    }, env);
  }

  // F4019 · get size
  function make4019(env) {
    return H.capture(function fn4019() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[2];
      if (!(r1)) {
        r2 = globalThis;
        r5 = H.globalValue("Map");
        r2 = r3[1];
        r4 = r2.default;
        r2 = r4.getEventCounts;
        r2 = Reflect.apply(r2, r4, []);
        r0 = null;
        if (!(!(r2 == r0))) {
          r2 = [];
        }
        r4 = void 0;
        r7 = r4;
        r6 = r2;
        r2 = Reflect.construct(r5, [r6]);
        r2 = H.isObject(r2) ? r2 : r4;
        r3[2] = r2;
        r5 = r3[0];
        r4 = r5.queueMicrotask;
        r3 = make19380(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
        r1 = r2;
      }
      r1 = r1.size;
      return r1;
    }, env);
  }

  // F4020 · entries
  function make4020(env) {
    return H.capture(function entries() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[2];
      if (!(r2)) {
        r1 = globalThis;
        r5 = H.globalValue("Map");
        r1 = r3[1];
        r4 = r1.default;
        r1 = r4.getEventCounts;
        r1 = Reflect.apply(r1, r4, []);
        r0 = null;
        if (!(!(r1 == r0))) {
          r1 = [];
        }
        r4 = void 0;
        r7 = r4;
        r6 = r1;
        r1 = Reflect.construct(r5, [r6]);
        r1 = H.isObject(r1) ? r1 : r4;
        r3[2] = r1;
        r5 = r3[0];
        r4 = r5.queueMicrotask;
        r3 = make19380(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
        r2 = r1;
      }
      r1 = r2.entries;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F4021 · forEach
  function make4021(env) {
    return H.capture(function forEach(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      if (!(r3)) {
        r1 = globalThis;
        r5 = H.globalValue("Map");
        r1 = r2[1];
        r4 = r1.default;
        r1 = r4.getEventCounts;
        r1 = Reflect.apply(r1, r4, []);
        r0 = null;
        if (!(!(r1 == r0))) {
          r1 = [];
        }
        r4 = void 0;
        r7 = r4;
        r6 = r1;
        r1 = Reflect.construct(r5, [r6]);
        r1 = H.isObject(r1) ? r1 : r4;
        r2[2] = r1;
        r5 = r2[0];
        r4 = r5.queueMicrotask;
        r2 = make19380(r2);
        r2 = Reflect.apply(r4, r5, [r2]);
        r3 = r1;
      }
      r2 = arg1;
      r1 = r3.forEach;
      r1 = Reflect.apply(r1, r3, [r2]);
      return r1;
    }, env);
  }

  // F4022 · get
  function make4022(env) {
    return H.capture(function get(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      if (!(r3)) {
        r1 = globalThis;
        r5 = H.globalValue("Map");
        r1 = r2[1];
        r4 = r1.default;
        r1 = r4.getEventCounts;
        r1 = Reflect.apply(r1, r4, []);
        r0 = null;
        if (!(!(r1 == r0))) {
          r1 = [];
        }
        r4 = void 0;
        r7 = r4;
        r6 = r1;
        r1 = Reflect.construct(r5, [r6]);
        r1 = H.isObject(r1) ? r1 : r4;
        r2[2] = r1;
        r5 = r2[0];
        r4 = r5.queueMicrotask;
        r2 = make19380(r2);
        r2 = Reflect.apply(r4, r5, [r2]);
        r3 = r1;
      }
      r2 = arg1;
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r2]);
      return r1;
    }, env);
  }

  // F4023 · has
  function make4023(env) {
    return H.capture(function has(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      if (!(r3)) {
        r1 = globalThis;
        r5 = H.globalValue("Map");
        r1 = r2[1];
        r4 = r1.default;
        r1 = r4.getEventCounts;
        r1 = Reflect.apply(r1, r4, []);
        r0 = null;
        if (!(!(r1 == r0))) {
          r1 = [];
        }
        r4 = void 0;
        r7 = r4;
        r6 = r1;
        r1 = Reflect.construct(r5, [r6]);
        r1 = H.isObject(r1) ? r1 : r4;
        r2[2] = r1;
        r5 = r2[0];
        r4 = r5.queueMicrotask;
        r2 = make19380(r2);
        r2 = Reflect.apply(r4, r5, [r2]);
        r3 = r1;
      }
      r2 = arg1;
      r1 = r3.has;
      r1 = Reflect.apply(r1, r3, [r2]);
      return r1;
    }, env);
  }

  // F4024 · keys
  function make4024(env) {
    return H.capture(function keys() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[2];
      if (!(r2)) {
        r1 = globalThis;
        r5 = H.globalValue("Map");
        r1 = r3[1];
        r4 = r1.default;
        r1 = r4.getEventCounts;
        r1 = Reflect.apply(r1, r4, []);
        r0 = null;
        if (!(!(r1 == r0))) {
          r1 = [];
        }
        r4 = void 0;
        r7 = r4;
        r6 = r1;
        r1 = Reflect.construct(r5, [r6]);
        r1 = H.isObject(r1) ? r1 : r4;
        r3[2] = r1;
        r5 = r3[0];
        r4 = r5.queueMicrotask;
        r3 = make19380(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
        r2 = r1;
      }
      r1 = r2.keys;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F4025 · values
  function make4025(env) {
    return H.capture(function values() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[2];
      if (!(r2)) {
        r1 = globalThis;
        r5 = H.globalValue("Map");
        r1 = r3[1];
        r4 = r1.default;
        r1 = r4.getEventCounts;
        r1 = Reflect.apply(r1, r4, []);
        r0 = null;
        if (!(!(r1 == r0))) {
          r1 = [];
        }
        r4 = void 0;
        r7 = r4;
        r6 = r1;
        r1 = Reflect.construct(r5, [r6]);
        r1 = H.isObject(r1) ? r1 : r4;
        r3[2] = r1;
        r5 = r3[0];
        r4 = r5.queueMicrotask;
        r3 = make19380(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
        r2 = r1;
      }
      r1 = r2.values;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F4026 · EventCounts
  function make4026(env) {
    return H.capture(function EventCounts() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'EventCounts': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F19380
  function make19380(env) {
    return H.capture(function fn19380() {
      env[2] = null;
      return void 0;
    }, env);
  }

  return make110(void 0);
};
