// Metro 163 · MessageEvent
module.exports = function(H) {
  // F164
  function make164(env) {
    return H.capture(function module163(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = H.derived(make4296(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "data";
      r4 = make4297(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "origin";
      r4 = make4298(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "lastEventId";
      r4 = make4299(r0);
      H.accessors(r6, r5, r4, r0, false);
      r3[0] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4296 · MessageEvent
  function make4296(env) {
    return H.capture(function MessageEvent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg2;
      r7 = new.target;
      r3 = env;
      r3 = r3[0];
      r4 = H.proto(r3);
      r5 = void 0;
      r10 = arg1;
      r11 = r5;
      r9 = r6;
      r3 = Reflect.construct(r4, [r10, r9], r7);
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r1 = null;
      r2 = r6 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.data;
      }
      r3 = H.isObject(r3) ? r3 : r5;
      r3._data = r4;
      r4 = globalThis;
      r7 = H.globalValue("String");
      r2 = r6 == r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6.origin;
      }
      if (!(!(r5 == r1))) {
        r5 = "";
      }
      r5 = Reflect.apply(r7, r0, [r5]);
      r3._origin = r5;
      r5 = H.globalValue("String");
      r2 = r6 == r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.lastEventId;
      }
      if (!(!(r4 == r1))) {
        r4 = "";
      }
      r4 = Reflect.apply(r5, r0, [r4]);
      r3._lastEventId = r4;
      return r3;
    }, env);
  }

  // F4297 · get data
  function make4297(env) {
    return H.capture(function fn4297() {
      "use strict";
      return this._data;
    }, env);
  }

  // F4298 · get origin
  function make4298(env) {
    return H.capture(function fn4298() {
      "use strict";
      return this._origin;
    }, env);
  }

  // F4299 · get lastEventId
  function make4299(env) {
    return H.capture(function fn4299() {
      "use strict";
      return this._lastEventId;
    }, env);
  }

  return make164(void 0);
};
