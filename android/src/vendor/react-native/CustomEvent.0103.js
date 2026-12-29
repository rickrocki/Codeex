// Metro 103 · CustomEvent
module.exports = function(H) {
  // F104
  function make104(env) {
    return H.capture(function module103(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = H.derived(make3986(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "detail";
      r4 = make3987(r0);
      H.accessors(r6, r5, r4, r0, false);
      r3[0] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F3986 · CustomEvent
  function make3986(env) {
    return H.capture(function CustomEvent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg2;
      r5 = new.target;
      r1 = env;
      r1 = r1[0];
      r2 = H.proto(r1);
      r3 = void 0;
      r7 = arg1;
      r8 = r3;
      r6 = r4;
      r1 = Reflect.construct(r2, [r7, r6], r5);
      r2 = H.EMPTY;
      if (r2 !== H.EMPTY) H.invalid('Repeated super call');
      r0 = null;
      r0 = r4 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r4.detail;
      }
      r1 = H.isObject(r1) ? r1 : r3;
      r1._detail = r2;
      return r1;
    }, env);
  }

  // F3987 · get detail
  function make3987(env) {
    return H.capture(function fn3987() {
      "use strict";
      return this._detail;
    }, env);
  }

  return make104(void 0);
};
