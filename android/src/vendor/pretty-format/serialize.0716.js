// Metro 716 · serialize
module.exports = function(H) {
  // F717
  function make717(env) {
    return H.capture(function module716(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r0 = 245830487;
      r4 = r0;
      if (!(!(typeof r7 === "function"))) {
        r5 = r7.for;
        r4 = r0;
        if (r5) {
          r6 = r7.for;
          r5 = "react.test.json";
          r4 = Reflect.apply(r6, r7, [r5]);
        }
      }
      r2[2] = r4;
      r4 = make6579(r1);
      r2[3] = r4;
      r5 = make6580(r2);
      r3.serialize = r5;
      r4 = make6581(r2);
      r3.test = r4;
      r2 = {serialize: null, test: null};
      r2.serialize = r5;
      r2.test = r4;
      r3.default = r2;
      return r1;
    }, env);
  }

  // F6579 · getPropKeys
  function make6579(env) {
    return H.capture(function getPropKeys(arg1) {
      "use strict";
    }, env);
  }

  // F6580 · serialize
  function make6580(env) {
    return H.capture(function serialize(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      r3 = env;
      r2 = arg1;
      r4 = arg2;
      r1 = arg4;
      r14 = H.inc(r1);
      r1 = r4.maxDepth;
      if (!(r14 > r1)) {
        r8 = arg3;
        r13 = arg5;
        r12 = arg6;
        r10 = r3[0];
        r9 = r3[1];
        r1 = r9[0];
        r0 = void 0;
        r1 = Reflect.apply(r10, r0, [r1]);
        r7 = r1.printElement;
        r6 = r2.type;
        r11 = r2.props;
        r5 = "";
        r1 = r5;
        if (r11) {
          r11 = r9[0];
          r11 = Reflect.apply(r10, r0, [r11]);
          r17 = r11.printProps;
          r11 = r3[3];
          if (!(typeof r11 === "function")) {
            r26 = "Trying to call a non-function";
            r11 = H.invalid(r26);
          }
          r11 = H.scope(null);
          r19 = r2.props;
          r11[0] = r19;
          if (!(r19)) {
            r16 = [];
          } else {
            r15 = globalThis;
            r18 = H.globalValue("Object");
            r15 = r18.keys;
            r18 = Reflect.apply(r15, r18, [r19]);
            r15 = r18.filter;
            r11 = make20563(r11);
            r15 = Reflect.apply(r15, r18, [r11]);
            r11 = r15.sort;
            r16 = Reflect.apply(r11, r15, []);
          }
          r25 = r2.props;
          r11 = r4.indent;
          r23 = r8 + r11;
          r27 = void 0;
          r26 = r16;
          r24 = r4;
          r22 = r14;
          r21 = r13;
          r20 = r12;
          r1 = Reflect.apply(r17, r27, [r26, r25, r24, r23, r22, r21, r20]);
        }
        r11 = r2.children;
        if (r11) {
          r9 = r9[0];
          r9 = Reflect.apply(r10, r0, [r9]);
          r11 = r9.printChildren;
          r26 = r2.children;
          r9 = r4.indent;
          r24 = r8 + r9;
          r27 = void 0;
          r25 = r4;
          r23 = r14;
          r22 = r13;
          r21 = r12;
          r5 = Reflect.apply(r11, r27, [r26, r25, r24, r23, r22, r21]);
        }
        r27 = void 0;
        r26 = r6;
        r25 = r1;
        r24 = r5;
        r23 = r4;
        r22 = r8;
        r1 = Reflect.apply(r7, r27, [r26, r25, r24, r23, r22]);
      } else {
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[0];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.printElementAsLeaf;
        r2 = r2.type;
        r1 = Reflect.apply(r3, r0, [r2, r4]);
      }
      return r1;
    }, env);
  }

  // F6581 · test
  function make6581(env) {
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

  // F20563
  function make20563(env) {
    return H.capture(function fn20563(arg1) {
      "use strict";
      const value = env[0];
      const value2 = value[arg1];
      return value2 !== void 0;
    }, env);
  }

  return make717(void 0);
};
