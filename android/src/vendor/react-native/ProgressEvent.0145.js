// Metro 145 · ProgressEvent
module.exports = function(H) {
  // F146
  function make146(env) {
    return H.capture(function module145(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = H.derived(make4225(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "lengthComputable";
      r4 = make4226(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "loaded";
      r4 = make4227(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "total";
      r4 = make4228(r0);
      H.accessors(r6, r5, r4, r0, false);
      r3[0] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4225 · ProgressEvent
  function make4225(env) {
    return H.capture(function ProgressEvent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = arg2;
      r6 = new.target;
      r4 = env;
      r4 = r4[0];
      r5 = H.proto(r4);
      r9 = void 0;
      r12 = arg1;
      r13 = r9;
      r11 = r7;
      r4 = Reflect.construct(r5, [r12, r11], r6);
      r5 = H.EMPTY;
      if (r5 !== H.EMPTY) H.invalid('Repeated super call');
      r5 = globalThis;
      r8 = H.globalValue("Boolean");
      r2 = null;
      r3 = r7 == r2;
      r1 = void 0;
      r6 = void 0;
      if (!(r3)) {
        r6 = r7.lengthComputable;
      }
      r4 = H.isObject(r4) ? r4 : r9;
      r6 = Reflect.apply(r8, r1, [r6]);
      r4._lengthComputable = r6;
      r8 = H.globalValue("Number");
      r3 = r7 == r2;
      r6 = void 0;
      if (!(r3)) {
        r6 = r7.loaded;
      }
      r6 = Reflect.apply(r8, r1, [r6]);
      if (!(r6)) {
        r6 = 0;
      }
      r4._loaded = r6;
      r6 = H.globalValue("Number");
      r2 = r7 == r2;
      r5 = void 0;
      if (!(r2)) {
        r5 = r7.total;
      }
      r5 = Reflect.apply(r6, r1, [r5]);
      if (!(r5)) {
        r5 = 0;
      }
      r4._total = r5;
      return r4;
    }, env);
  }

  // F4226 · get lengthComputable
  function make4226(env) {
    return H.capture(function fn4226() {
      "use strict";
      return this._lengthComputable;
    }, env);
  }

  // F4227 · get loaded
  function make4227(env) {
    return H.capture(function fn4227() {
      "use strict";
      return this._loaded;
    }, env);
  }

  // F4228 · get total
  function make4228(env) {
    return H.capture(function fn4228() {
      "use strict";
      return this._total;
    }, env);
  }

  return make146(void 0);
};
