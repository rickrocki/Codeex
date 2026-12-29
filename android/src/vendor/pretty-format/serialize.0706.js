// Metro 706 · serialize
module.exports = function(H) {
  // F707
  function make707(env) {
    return H.capture(function module706(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = H.scope(env);
      r3 = metroRequire;
      r2[0] = r3;
      r3 = exports;
      r4 = dependencies;
      r2[1] = r4;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r3, r6, r5]);
      r1 = void 0;
      r3.default = r1;
      r3.serialize = r1;
      r3.test = r1;
      r5 = H.globalValue("globalThis");
      r7 = r5["jest-symbol-do-not-touch"];
      if (!(r7)) {
        r4 = H.globalValue("globalThis");
        r7 = r4.Symbol;
      }
      r0 = 1267621;
      r4 = r0;
      if (!(!(typeof r7 === "function"))) {
        r5 = r7.for;
        r4 = r0;
        if (r5) {
          r6 = r7.for;
          r5 = "jest.asymmetricMatcher";
          r4 = Reflect.apply(r6, r7, [r5]);
        }
      }
      r2[2] = r4;
      r4 = " ";
      r2[3] = r4;
      r5 = make6527(r2);
      r3.serialize = r5;
      r4 = make6528(r2);
      r3.test = r4;
      r2 = {serialize: null, test: null};
      r2.serialize = r5;
      r2.test = r4;
      r3.default = r2;
      return r1;
    }, env);
  }

  // F6527 · serialize
  function make6527(env) {
    return H.capture(function serialize(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r2 = env;
      r1 = arg1;
      r9 = arg2;
      r8 = arg3;
      r3 = arg4;
      r6 = arg5;
      r5 = arg6;
      r4 = r1.toString;
      r4 = Reflect.apply(r4, r1, []);
      r7 = "ArrayContaining";
      if (!(r4 === r7)) {
        r7 = "ArrayNotContaining";
        if (!(r4 === r7)) {
          r7 = "ObjectContaining";
          if (!(r4 === r7)) {
            r7 = "ObjectNotContaining";
            if (!(r4 === r7)) {
              r7 = "StringMatching";
              if (!(r4 === r7)) {
                r7 = "StringNotMatching";
                if (!(r4 === r7)) {
                  r7 = "StringContaining";
                  if (!(r4 === r7)) {
                    r7 = "StringNotContaining";
                    if (!(r4 === r7)) {
                      r7 = r1.toAsymmetricMatcher;
                      if (!(!(typeof r7 === "function"))) {
                        r7 = r1.toAsymmetricMatcher;
                        r7 = Reflect.apply(r7, r1, []);
                        return r7;
                      }
                      r7 = globalThis;
                      r11 = H.globalValue("Error");
                      r10 = r1.constructor;
                      r13 = r10.name;
                      r7 = H.globalValue("HermesInternal");
                      r12 = r7.concat;
                      r10 = " does not implement toAsymmetricMatcher()";
                      r7 = "Asymmetric matcher ";
                      r20 = Reflect.apply(r12, r7, [r13, r10]);
                      r10 = void 0;
                      r21 = r10;
                      r7 = Reflect.construct(r11, [r20]);
                      r7 = H.isObject(r7) ? r7 : r10;
                      throw r7;
                    }
                  }
                  r7 = r2[3];
                  r10 = r4 + r7;
                  r20 = r1.sample;
                  r21 = void 0;
                  r19 = r9;
                  r18 = r8;
                  r17 = r3;
                  r16 = r6;
                  r7 = Reflect.apply(r5, r21, [r20, r19, r18, r17, r16]);
                  r7 = r10 + r7;
                  return r7;
                }
              }
              r7 = r2[3];
              r10 = r4 + r7;
              r20 = r1.sample;
              r21 = void 0;
              r19 = r9;
              r18 = r8;
              r17 = r3;
              r16 = r6;
              r7 = Reflect.apply(r5, r21, [r20, r19, r18, r17, r16]);
              r7 = r10 + r7;
              return r7;
            }
          }
          r11 = H.inc(r3);
          r7 = r9.maxDepth;
          if (!(r11 > r7)) {
            r7 = r2[3];
            r14 = r4 + r7;
            r10 = r2[0];
            r7 = r2[1];
            r7 = r7[0];
            r0 = void 0;
            r7 = Reflect.apply(r10, r0, [r7]);
            r10 = r7.printObjectProperties;
            r20 = r1.sample;
            r21 = void 0;
            r19 = r9;
            r18 = r8;
            r17 = r11;
            r16 = r6;
            r15 = r5;
            r18 = Reflect.apply(r10, r21, [r20, r19, r18, r17, r16, r15]);
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r12 = r7.concat;
            r17 = "}";
            r19 = "{";
            r21 = "";
            r20 = r14;
            r7 = Reflect.apply(r12, r21, [r20, r19, r18, r17]);
            return r7;
          }
          r7 = globalThis;
          r7 = H.globalValue("HermesInternal");
          r11 = r7.concat;
          r10 = "]";
          r7 = "[";
          r7 = Reflect.apply(r11, r7, [r4, r10]);
          return r7;
        }
      }
      r3 = H.inc(r3);
      r7 = r9.maxDepth;
      if (!(r3 > r7)) {
        r7 = r2[3];
        r7 = r4 + r7;
        r10 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r10, r0, [r2]);
        r2 = r2.printListItems;
        r20 = r1.sample;
        r21 = void 0;
        r19 = r9;
        r18 = r8;
        r17 = r3;
        r16 = r6;
        r15 = r5;
        r18 = Reflect.apply(r2, r21, [r20, r19, r18, r17, r16, r15]);
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r5 = r1.concat;
        r17 = "]";
        r19 = "[";
        r21 = "";
        r20 = r7;
        r1 = Reflect.apply(r5, r21, [r20, r19, r18, r17]);
        return r1;
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = "]";
      r1 = "[";
      r1 = Reflect.apply(r3, r1, [r4, r2]);
      return r1;
    }, env);
  }

  // F6528 · test
  function make6528(env) {
    return H.capture(function test(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = r3;
      if (r1) {
        r2 = env;
        r3 = r3.$$typeof;
        r2 = r2[2];
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  return make707(void 0);
};
