// Metro 114 · PerformanceResourceTiming
module.exports = function(H) {
  // F115
  function make115(env) {
    return H.capture(function module114(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = H.scope(env);
      r3 = exports;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r2 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r3, r2, r1]);
      r0 = void 0;
      r3.PerformanceResourceTiming = r0;
      r3.PerformanceResourceTiming_public = r0;
      r1 = dependencies;
      r2 = r1[0];
      r1 = metroRequire;
      r1 = Reflect.apply(r1, r0, [r2]);
      r1 = r1.PerformanceEntry;
      r2 = Symbol("#fetchStart");
      r4[0] = r2;
      r2 = Symbol("#requestStart");
      r4[1] = r2;
      r2 = Symbol("#connectStart");
      r4[2] = r2;
      r2 = Symbol("#connectEnd");
      r4[3] = r2;
      r2 = Symbol("#responseStart");
      r4[4] = r2;
      r2 = Symbol("#responseEnd");
      r4[5] = r2;
      r2 = Symbol("#responseStatus");
      r4[6] = r2;
      r2 = Symbol("#contentType");
      r4[7] = r2;
      r2 = Symbol("#encodedBodySize");
      r4[8] = r2;
      r2 = Symbol("#decodedBodySize");
      r4[9] = r2;
      r1 = H.derived(make4050(r4), r1); r2 = r1.prototype;
      r6 = "fetchStart";
      r5 = make4051(r4);
      H.accessors(r2, r6, r5, r0, false);
      r6 = "requestStart";
      r5 = make4052(r4);
      H.accessors(r2, r6, r5, r0, false);
      r6 = "connectStart";
      r5 = make4053(r4);
      H.accessors(r2, r6, r5, r0, false);
      r6 = "connectEnd";
      r5 = make4054(r4);
      H.accessors(r2, r6, r5, r0, false);
      r6 = "responseStart";
      r5 = make4055(r4);
      H.accessors(r2, r6, r5, r0, false);
      r6 = "responseEnd";
      r5 = make4056(r4);
      H.accessors(r2, r6, r5, r0, false);
      r6 = "responseStatus";
      r5 = make4057(r4);
      H.accessors(r2, r6, r5, r0, false);
      r6 = "contentType";
      r5 = make4058(r4);
      H.accessors(r2, r6, r5, r0, false);
      r6 = "encodedBodySize";
      r5 = make4059(r4);
      H.accessors(r2, r6, r5, r0, false);
      r6 = "decodedBodySize";
      r5 = make4060(r4);
      H.accessors(r2, r6, r5, r0, false);
      r6 = "toJSON";
      r5 = make4061(r4);
      H.own(r2, r6, r5, false);
      r4[11] = r1;
      r4[10] = r2;
      r3.PerformanceResourceTiming = r1;
      r2 = make4062(r0);
      r3.PerformanceResourceTiming_public = r2;
      r1 = r1.prototype;
      r2.prototype = r1;
      return r0;
    }, env);
  }

  // F4050 · PerformanceResourceTiming
  function make4050(env) {
    return H.capture(function PerformanceResourceTiming(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r2 = arg1;
      r6 = new.target;
      r1 = r3[11];
      r5 = H.proto(r1);
      r4 = void 0;
      r15 = "resource";
      r16 = r4;
      r14 = r2;
      r1 = Reflect.construct(r5, [r15, r14], r6);
      r1 = H.isObject(r1) ? r1 : r4;
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r13 = r3[0];
      r0 = r13 in r1;
      if (!(r0)) {
        r0 = void 0;
        H.own(r1, r13, r0, false);
        r12 = r3[1];
        H.own(r1, r12, r0, false);
        r11 = r3[2];
        H.own(r1, r11, r0, false);
        r10 = r3[3];
        H.own(r1, r10, r0, false);
        r9 = r3[4];
        H.own(r1, r9, r0, false);
        r8 = r3[5];
        H.own(r1, r8, r0, false);
        r7 = r3[6];
        H.own(r1, r7, r0, false);
        r6 = r3[7];
        H.own(r1, r6, r0, false);
        r5 = r3[8];
        H.own(r1, r5, r0, false);
        r3 = r3[9];
        H.own(r1, r3, r0, false);
        r4 = r2.fetchStart;
        H.setPrivate(r1, r13, r4);
        r4 = r2.requestStart;
        H.setPrivate(r1, r12, r4);
        r4 = r2.connectStart;
        H.setPrivate(r1, r11, r4);
        r4 = r2.connectEnd;
        H.setPrivate(r1, r10, r4);
        r4 = r2.responseStart;
        H.setPrivate(r1, r9, r4);
        r4 = r2.responseEnd;
        H.setPrivate(r1, r8, r4);
        r4 = r2.responseStatus;
        H.setPrivate(r1, r7, r4);
        r4 = r2.contentType;
        H.setPrivate(r1, r6, r4);
        r4 = r2.encodedBodySize;
        H.setPrivate(r1, r5, r4);
        r2 = r2.decodedBodySize;
        H.setPrivate(r1, r3, r2);
        return r1;
      }
      r15 = "Cannot initialize private field twice.";
      r1 = H.invalid(r15);
    }, env);
  }

  // F4051 · get fetchStart
  function make4051(env) {
    return H.capture(function fn4051() {
      "use strict";
      const value = env[0];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4052 · get requestStart
  function make4052(env) {
    return H.capture(function fn4052() {
      "use strict";
      const value = env[1];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4053 · get connectStart
  function make4053(env) {
    return H.capture(function fn4053() {
      "use strict";
      const value = env[2];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4054 · get connectEnd
  function make4054(env) {
    return H.capture(function fn4054() {
      "use strict";
      const value = env[3];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4055 · get responseStart
  function make4055(env) {
    return H.capture(function fn4055() {
      "use strict";
      const value = env[4];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4056 · get responseEnd
  function make4056(env) {
    return H.capture(function fn4056() {
      "use strict";
      const value = env[5];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4057 · get responseStatus
  function make4057(env) {
    return H.capture(function fn4057() {
      "use strict";
      const value = env[6];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4058 · get contentType
  function make4058(env) {
    return H.capture(function fn4058() {
      "use strict";
      const value = env[7];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4059 · get encodedBodySize
  function make4059(env) {
    return H.capture(function fn4059() {
      "use strict";
      const value = env[8];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4060 · get decodedBodySize
  function make4060(env) {
    return H.capture(function fn4060() {
      "use strict";
      const value = env[9];
      return H.readPrivate(this, value);
    }, env);
  }

  // F4061 · toJSON
  function make4061(env) {
    return H.capture(function toJSON() {
      "use strict";
      const value = {};
      const value2 = env[10];
      const value3 = H.proto(value2);
      const value4 = Reflect.get(value3, "toJSON", this);
      const value5 = Reflect.apply(value4, this, []);
      H.spread(value, value5);
      const value6 = env[0];
      const value7 = H.readPrivate(this, value6);
      H.own(value, "fetchStart", value7);
      const value8 = env[1];
      const value9 = H.readPrivate(this, value8);
      H.own(value, "requestStart", value9);
      const value10 = env[2];
      const value11 = H.readPrivate(this, value10);
      H.own(value, "connectStart", value11);
      const value12 = env[3];
      const value13 = H.readPrivate(this, value12);
      H.own(value, "connectEnd", value13);
      const value14 = env[4];
      const value15 = H.readPrivate(this, value14);
      H.own(value, "responseStart", value15);
      const value16 = env[5];
      const value17 = H.readPrivate(this, value16);
      H.own(value, "responseEnd", value17);
      const value18 = env[6];
      const value19 = H.readPrivate(this, value18);
      H.own(value, "responseStatus", value19);
      const get_contentType = this.contentType;
      H.own(value, "contentType", get_contentType);
      const get_encodedBodySize = this.encodedBodySize;
      H.own(value, "encodedBodySize", get_encodedBodySize);
      const get_decodedBodySize = this.decodedBodySize;
      H.own(value, "decodedBodySize", get_decodedBodySize);
      return value;
    }, env);
  }

  // F4062 · PerformanceResourceTiming
  function make4062(env) {
    return H.capture(function PerformanceResourceTiming() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'PerformanceResourceTiming': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make115(void 0);
};
