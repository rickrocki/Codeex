// Metro 111 · PerformanceMark
module.exports = function(H) {
  // F112
  function make112(env) {
    return H.capture(function module111(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = H.scope(env);
      r4 = metroRequire;
      r3 = exports;
      r2 = dependencies;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r3, r6, r5]);
      r0 = void 0;
      r3.PerformanceMark = r0;
      r3.PerformanceMeasure = r0;
      r3.PerformanceMeasure_public = r0;
      r5 = r2[0];
      r7 = Reflect.apply(r4, r0, [r5]);
      r6 = r7.default;
      r5 = r2[1];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r5 = r5.default;
      r5 = r5.now;
      r1[0] = r5;
      r5 = r2[2];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.PerformanceEntry;
      r5 = H.derived(make4034(r1), r5); r6 = r5.prototype;
      r8 = r6;
      r6 = "detail";
      r7 = make4035(r0);
      H.accessors(r8, r6, r7, r0, false);
      r1[1] = r5;
      r7 = make4036(r1);
      r3.PerformanceMark = r7;
      r5 = r5.prototype;
      r7.prototype = r5;
      r2 = r2[2];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.PerformanceEntry;
      r2 = H.derived(make4037(r1), r2); r4 = r2.prototype;
      r5 = r4;
      r4 = make4038(r0);
      H.accessors(r5, r6, r4, r0, false);
      r1[2] = r2;
      r1 = make4039(r0);
      r3.PerformanceMeasure = r1;
      r2 = r2.prototype;
      r1.prototype = r2;
      r2 = make4040(r0);
      r3.PerformanceMeasure_public = r2;
      r1 = r1.prototype;
      r2.prototype = r1;
      return r0;
    }, env);
  }

  // F4034 · PerformanceMarkTemplate
  function make4034(env) {
    return H.capture(function PerformanceMarkTemplate(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r6 = arg2;
      r3 = r4[1];
      r8 = H.proto(r3);
      r7 = {name: null, startTime: null, duration: 0};
      r3 = arg1;
      r7.name = r3;
      r1 = null;
      r2 = r6 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = r6.startTime;
      }
      if (!(!(r3 == r1))) {
        r4 = r4[0];
        r3 = Reflect.apply(r4, r0, []);
      }
      r4 = new.target;
      r7.startTime = r3;
      r5 = void 0;
      r10 = "mark";
      r11 = r5;
      r9 = r7;
      r3 = Reflect.construct(r8, [r10, r9], r4);
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r2 = r6 == r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.detail;
      }
      if (!(!(r4 == r1))) {
        r4 = null;
      }
      r3 = H.isObject(r3) ? r3 : r5;
      r3.__detail = r4;
      return r3;
    }, env);
  }

  // F4035 · get detail
  function make4035(env) {
    return H.capture(function fn4035() {
      "use strict";
      return this.__detail;
    }, env);
  }

  // F4036 · PerformanceMark
  function make4036(env) {
    return H.capture(function PerformanceMark(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = H.thisArg(this);
      r6 = arg2;
      r4 = "mark";
      r5.__entryType = r4;
      r4 = arg1;
      r5.__name = r4;
      r1 = null;
      r3 = r6 == r1;
      r2 = void 0;
      r4 = void 0;
      if (!(r3)) {
        r4 = r6.startTime;
      }
      if (!(!(r4 == r1))) {
        r7 = env;
        r7 = r7[0];
        r4 = Reflect.apply(r7, r2, []);
      }
      r5.__startTime = r4;
      r0 = 0;
      r5.__duration = r0;
      r3 = r6 == r1;
      r4 = void 0;
      if (!(r3)) {
        r4 = r6.detail;
      }
      if (!(!(r4 == r1))) {
        r4 = null;
      }
      r5.__detail = r4;
      return r2;
    }, env);
  }

  // F4037 · PerformanceMeasureTemplate
  function make4037(env) {
    return H.capture(function PerformanceMeasureTemplate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r6 = new.target;
      r2 = env;
      r2 = r2[2];
      r3 = H.proto(r2);
      r4 = void 0;
      r8 = "measure";
      r9 = r4;
      r7 = r5;
      r2 = Reflect.construct(r3, [r8, r7], r6);
      r3 = H.EMPTY;
      if (r3 !== H.EMPTY) H.invalid('Repeated super call');
      r0 = null;
      r1 = r5 == r0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r5.detail;
      }
      if (!(!(r3 == r0))) {
        r3 = null;
      }
      r2 = H.isObject(r2) ? r2 : r4;
      r2.__detail = r3;
      return r2;
    }, env);
  }

  // F4038 · get detail
  function make4038(env) {
    return H.capture(function fn4038() {
      "use strict";
      return this.__detail;
    }, env);
  }

  // F4039 · PerformanceMeasure
  function make4039(env) {
    return H.capture(function PerformanceMeasure(arg1) {
      var r0, r1, r2, r3;
      r2 = H.thisArg(this);
      r1 = arg1;
      r3 = "measure";
      r2.__entryType = r3;
      r3 = r1.name;
      r2.__name = r3;
      r3 = r1.startTime;
      r2.__startTime = r3;
      r3 = r1.duration;
      r2.__duration = r3;
      r1 = r1.detail;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      r2.__detail = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4040 · PerformanceMeasure
  function make4040(env) {
    return H.capture(function PerformanceMeasure() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'PerformanceMeasure': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make112(void 0);
};
