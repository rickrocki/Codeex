// Metro 110 · PerformanceEntry
module.exports = function(H) {
  // F111
  function make111(env) {
    return H.capture(function module110(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = exports;
      r2 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.defineProperty;
      r3 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r4, r5, [r1, r3, r2]);
      r0 = void 0;
      r1.PerformanceEntry = r0;
      r1.PerformanceEntry_public = r0;
      r2 = make4027(r0); r3 = r2.prototype;
      r5 = r3;
      r4 = "name";
      r3 = make4028(r0);
      H.accessors(r5, r4, r3, r0, false);
      r4 = "entryType";
      r3 = make4029(r0);
      H.accessors(r5, r4, r3, r0, false);
      r4 = "startTime";
      r3 = make4030(r0);
      H.accessors(r5, r4, r3, r0, false);
      r4 = "duration";
      r3 = make4031(r0);
      H.accessors(r5, r4, r3, r0, false);
      r4 = "toJSON";
      r3 = make4032(r0);
      H.own(r5, r4, r3, false);
      r1.PerformanceEntry = r2;
      r3 = make4033(r0);
      r1.PerformanceEntry_public = r3;
      r1 = r2.prototype;
      r3.prototype = r1;
      r1 = dependencies;
      r3 = r1[0];
      r1 = metroRequire;
      r1 = Reflect.apply(r1, r0, [r3]);
      r1 = r1.setPlatformObject;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F4027 · PerformanceEntry
  function make4027(env) {
    return H.capture(function PerformanceEntry(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      value.__entryType = arg1;
      const get_name = arg2.name;
      value.__name = get_name;
      const get_startTime = arg2.startTime;
      value.__startTime = get_startTime;
      const get_duration = arg2.duration;
      value.__duration = get_duration;
      return value;
    }, env);
  }

  // F4028 · get name
  function make4028(env) {
    return H.capture(function fn4028() {
      "use strict";
      return this.__name;
    }, env);
  }

  // F4029 · get entryType
  function make4029(env) {
    return H.capture(function fn4029() {
      "use strict";
      return this.__entryType;
    }, env);
  }

  // F4030 · get startTime
  function make4030(env) {
    return H.capture(function fn4030() {
      "use strict";
      return this.__startTime;
    }, env);
  }

  // F4031 · get duration
  function make4031(env) {
    return H.capture(function fn4031() {
      "use strict";
      return this.__duration;
    }, env);
  }

  // F4032 · toJSON
  function make4032(env) {
    return H.capture(function toJSON() {
      "use strict";
      const value = {name: null, entryType: null, startTime: null, duration: null};
      const get___name = this.__name;
      value.name = get___name;
      const get___entryType = this.__entryType;
      value.entryType = get___entryType;
      const get___startTime = this.__startTime;
      value.startTime = get___startTime;
      const get___duration = this.__duration;
      value.duration = get___duration;
      return value;
    }, env);
  }

  // F4033 · PerformanceEntry
  function make4033(env) {
    return H.capture(function PerformanceEntry() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'PerformanceEntry': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make111(void 0);
};
