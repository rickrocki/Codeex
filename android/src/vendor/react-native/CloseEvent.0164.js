// Metro 164 · CloseEvent
module.exports = function(H) {
  // F165
  function make165(env) {
    return H.capture(function module164(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = H.derived(make4300(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "wasClean";
      r4 = make4301(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "code";
      r4 = make4302(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "reason";
      r4 = make4303(r0);
      H.accessors(r6, r5, r4, r0, false);
      r3[0] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4300 · CloseEvent
  function make4300(env) {
    return H.capture(function CloseEvent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arg2;
      r7 = new.target;
      r4 = env;
      r4 = r4[0];
      r5 = H.proto(r4);
      r9 = void 0;
      r12 = arg1;
      r13 = r9;
      r11 = r6;
      r4 = Reflect.construct(r5, [r12, r11], r7);
      r5 = H.EMPTY;
      if (r5 !== H.EMPTY) H.invalid('Repeated super call');
      r7 = globalThis;
      r8 = H.globalValue("Boolean");
      r2 = null;
      r3 = r6 == r2;
      r1 = void 0;
      r5 = void 0;
      if (!(r3)) {
        r5 = r6.wasClean;
      }
      r4 = H.isObject(r4) ? r4 : r9;
      r5 = Reflect.apply(r8, r1, [r5]);
      r4._wasClean = r5;
      r8 = H.globalValue("Number");
      r3 = r6 == r2;
      r5 = void 0;
      if (!(r3)) {
        r5 = r6.code;
      }
      r5 = Reflect.apply(r8, r1, [r5]);
      if (!(r5)) {
        r5 = 0;
      }
      r4._code = r5;
      r3 = r6 == r2;
      r5 = void 0;
      if (!(r3)) {
        r5 = r6.reason;
      }
      r2 = r5 != r2;
      r5 = "";
      if (r2) {
        r7 = H.globalValue("String");
        r6 = r6.reason;
        r5 = Reflect.apply(r7, r1, [r6]);
      }
      r4._reason = r5;
      return r4;
    }, env);
  }

  // F4301 · get wasClean
  function make4301(env) {
    return H.capture(function fn4301() {
      "use strict";
      return this._wasClean;
    }, env);
  }

  // F4302 · get code
  function make4302(env) {
    return H.capture(function fn4302() {
      "use strict";
      return this._code;
    }, env);
  }

  // F4303 · get reason
  function make4303(env) {
    return H.capture(function fn4303() {
      "use strict";
      return this._reason;
    }, env);
  }

  return make165(void 0);
};
