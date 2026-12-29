// Metro 713 · serialize
module.exports = function(H) {
  // F714
  function make714(env) {
    return H.capture(function module713(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r7 = metroRequire;
            r4[0] = r7;
            r5 = exports;
            r6 = dependencies;
            r4[1] = r6;
            r8 = make6557(r4);
            r4[3] = r8;
            r15 = globalThis;
            r11 = H.globalValue("Object");
            r10 = r11.defineProperty;
            r9 = "__esModule";
            r8 = {value: true};
            r8 = Reflect.apply(r10, r11, [r5, r9, r8]);
            r3 = void 0;
            r5.default = r3;
            r5.serialize = r3;
            r5.test = r3;
            r6 = r6[0];
            r8 = Reflect.apply(r7, r3, [r6]);
            if (!r8) { block = 110; continue; }
            r7 = r8.__esModule;
            r6 = r8;
            if (r7) { block = 398; continue; }
          case 110:
            r2 = null;
            if (r8 === r2) { block = 385; continue; }
            if (typeof r8 === "object") { block = 135; continue; }
            if (!(typeof r8 === "function")) { block = 385; continue; }
          case 135:
            r7 = r4[3];
            r9 = Reflect.apply(r7, r3, [r3]);
            if (!r9) { block = 163; continue; }
            r7 = r9.has;
            r7 = Reflect.apply(r7, r9, [r8]);
            if (r7) { block = 373; continue; }
          case 163:
            r7 = H.globalValue("Object");
            r14 = r7.defineProperty;
            if (!r14) { block = 189; continue; }
            r7 = H.globalValue("Object");
            r14 = r7.getOwnPropertyDescriptor;
          case 189:
            r7 = {};
            r12 = r8;
            r10 = "default";
            r13 = H.keys(r12); r0 = 0; r1 = r13 && r13.length;
            if (r13 === void 0) { block = 345; continue; }
          case 209:
            r11 = r13[r0++];
            if (r11 === void 0) { block = 345; continue; }
            r19 = r11;
            if (r19 === r10) { block = 209; continue; }
            r16 = H.globalValue("Object");
            r16 = r16.prototype;
            r17 = r16.hasOwnProperty;
            r16 = r17.call;
            if (r16 === Function.prototype.call) { block = 262; continue; }
            r16 = Reflect.apply(r16, r17, [r8, r19]);
            block = 267; continue;
          case 262:
            r16 = Reflect.apply(r17, r8, [r19]);
          case 267:
            if (!r16) { block = 209; continue; }
            r18 = null;
            if (!r14) { block = 293; continue; }
            r17 = H.globalValue("Object");
            r16 = r17.getOwnPropertyDescriptor;
            r18 = Reflect.apply(r16, r17, [r8, r19]);
          case 293:
            if (!r18) { block = 312; continue; }
            r16 = r18.get;
            if (r16) { block = 322; continue; }
            r16 = r18.set;
            if (r16) { block = 322; continue; }
          case 312:
            r16 = r8[r19];
            r7[r19] = r16;
            block = 209; continue;
          case 322:
            r17 = H.globalValue("Object");
            r16 = r17.defineProperty;
            r16 = Reflect.apply(r16, r17, [r7, r19, r18]);
            block = 209; continue;
          case 345:
            r7.default = r8;
            r6 = r7;
            if (!r9) { block = 398; continue; }
            r10 = r9.set;
            r10 = Reflect.apply(r10, r9, [r8, r7]);
            r6 = r7;
            block = 398; continue;
          case 373:
            r7 = r9.get;
            r6 = Reflect.apply(r7, r9, [r8]);
            block = 398; continue;
          case 385:
            r7 = {default: null};
            r7.default = r8;
            r6 = r7;
          case 398:
            r4[2] = r6;
            r6 = make6558(r4);
            r4[4] = r6;
            r6 = make6559(r4);
            r4[5] = r6;
            r6 = make6560(r3);
            r4[6] = r6;
            r7 = make6561(r4);
            r5.serialize = r7;
            r6 = make6562(r4);
            r5.test = r6;
            r4 = {serialize: null, test: null};
            r4.serialize = r7;
            r4.test = r6;
            r5.default = r4;
            return r3;
        }
      }
    }, env);
  }

  // F6557 · _getRequireWildcardCache
  function make6557(env) {
    return H.capture(function _getRequireWildcardCache(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = globalThis;
      r1 = r2.WeakMap;
      if (!(!(typeof r1 === "function"))) {
        r5 = env;
        r4 = H.scope(null);
        r3 = arg1;
        r1 = H.globalValue("WeakMap");
        r6 = void 0;
        r7 = r6;
        r1 = Reflect.construct(r1, []);
        r1 = H.isObject(r1) ? r1 : r6;
        r4[0] = r1;
        r2 = H.globalValue("WeakMap");
        r6 = void 0;
        r7 = r6;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r6;
        r4[1] = r2;
        r4 = make20560(r4);
        r5[3] = r4;
        if (r3) {
          r1 = r2;
        }
        return r1;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F6558 · getChildren
  function make6558(env) {
    return H.capture(function getChildren(arg1) {
      "use strict";
    }, env);
  }

  // F6559 · getType
  function make6559(env) {
    return H.capture(function getType(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r1 = r4.type;
            if (typeof r1 === "string") { block = 386; continue; }
            if (typeof r1 === "function") { block = 363; continue; }
            r2 = env;
            r3 = r2[2];
            r2 = r3.isFragment;
            r2 = Reflect.apply(r2, r3, [r4]);
            if (r2) { block = 355; continue; }
            r2 = r3.isSuspense;
            r2 = Reflect.apply(r2, r3, [r4]);
            if (r2) { block = 347; continue; }
            if (!(typeof r1 === "object")) { block = 141; continue; }
            r0 = null;
            if (r1 === r0) { block = 141; continue; }
            r2 = r3.isContextProvider;
            r2 = Reflect.apply(r2, r3, [r4]);
            if (r2) { block = 339; continue; }
            r2 = r3.isContextConsumer;
            r2 = Reflect.apply(r2, r3, [r4]);
            if (r2) { block = 331; continue; }
            r2 = r3.isForwardRef;
            r2 = Reflect.apply(r2, r3, [r4]);
            if (r2) { block = 234; continue; }
            r2 = r3.isMemo;
            r2 = Reflect.apply(r2, r3, [r4]);
            if (r2) { block = 147; continue; }
          case 141:
            r2 = "UNDEFINED";
            return r2;
          case 147:
            r6 = r1.displayName;
            if (r6) { block = 167; continue; }
            r2 = r1.type;
            r6 = r2.displayName;
          case 167:
            if (r6) { block = 180; continue; }
            r2 = r1.type;
            r6 = r2.name;
          case 180:
            if (r6) { block = 187; continue; }
            r6 = "";
          case 187:
            r2 = "Memo";
            r3 = "";
            if (r6 === r3) { block = 232; continue; }
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r4 = ")";
            r3 = "Memo(";
            r2 = Reflect.apply(r5, r3, [r6, r4]);
          case 232:
            return r2;
          case 234:
            r2 = r1.displayName;
            if (r2) { block = 323; continue; }
            r2 = r1.render;
            r6 = r2.displayName;
            if (r6) { block = 269; continue; }
            r2 = r1.render;
            r6 = r2.name;
          case 269:
            if (r6) { block = 276; continue; }
            r6 = "";
          case 276:
            r2 = "ForwardRef";
            r3 = "";
            if (r6 === r3) { block = 321; continue; }
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r4 = ")";
            r3 = "ForwardRef(";
            r2 = Reflect.apply(r5, r3, [r6, r4]);
          case 321:
            return r2;
          case 323:
            r2 = r1.displayName;
            return r2;
          case 331:
            r2 = "Context.Consumer";
            return r2;
          case 339:
            r2 = "Context.Provider";
            return r2;
          case 347:
            r2 = "React.Suspense";
            return r2;
          case 355:
            r2 = "React.Fragment";
            return r2;
          case 363:
            r2 = r1.displayName;
            if (r2) { block = 377; continue; }
            r2 = r1.name;
          case 377:
            if (r2) { block = 384; continue; }
            r2 = "Unknown";
          case 384:
            return r2;
          case 386:
            return r1;
        }
      }
    }, env);
  }

  // F6560 · getPropKeys
  function make6560(env) {
    return H.capture(function getPropKeys(arg1) {
      "use strict";
    }, env);
  }

  // F6561 · serialize
  function make6561(env) {
    return H.capture(function serialize(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = arg1;
            r6 = arg2;
            r3 = arg4;
            r15 = H.inc(r3);
            r3 = r6.maxDepth;
            if (r15 > r3) { block = 365; continue; }
            r11 = r4[0];
            r3 = r4[1];
            r5 = r3[1];
            r1 = void 0;
            r5 = Reflect.apply(r11, r1, [r5]);
            r10 = r5.printElement;
            r5 = r4[5];
            r0 = 0;
            r9 = Reflect.apply(r5, r0, [r7]);
            r5 = r3[1];
            r5 = Reflect.apply(r11, r1, [r5]);
            r18 = r5.printProps;
            r5 = r4[6];
            if (typeof r5 === "function") { block = 101; continue; }
            r26 = "Trying to call a non-function";
            r5 = H.invalid(r26);
          case 101:
            r8 = arg3;
            r14 = arg5;
            r13 = arg6;
            r5 = H.scope(null);
            r19 = r7.props;
            r5[0] = r19;
            r16 = globalThis;
            r17 = H.globalValue("Object");
            r12 = r17.keys;
            r17 = Reflect.apply(r12, r17, [r19]);
            r12 = r17.filter;
            r5 = make20562(r5);
            r12 = Reflect.apply(r12, r17, [r5]);
            r5 = r12.sort;
            r26 = Reflect.apply(r5, r12, []);
            r25 = r7.props;
            r5 = r6.indent;
            r23 = r8 + r5;
            r27 = void 0;
            r24 = r6;
            r22 = r15;
            r21 = r14;
            r20 = r13;
            r5 = Reflect.apply(r18, r27, [r26, r25, r24, r23, r22, r21, r20]);
            r3 = r3[1];
            r3 = Reflect.apply(r11, r1, [r3]);
            r12 = r3.printChildren;
            r3 = r4[4];
            r11 = r7.props;
            r17 = r11.children;
            if (typeof r3 === "function") { block = 247; continue; }
            r26 = "Trying to call a non-function";
            r3 = H.invalid(r26);
          case 247:
            r3 = H.scope(env);
            r11 = [];
            r3[0] = r11;
            r18 = H.globalValue("Array");
            r16 = r18.isArray;
            r16 = Reflect.apply(r16, r18, [r17]);
            if (r16) { block = 301; continue; }
            r2 = null;
            if (r17 == r2) { block = 316; continue; }
            r2 = false;
            if (r17 === r2) { block = 316; continue; }
            r16 = r11.push;
            r16 = Reflect.apply(r16, r11, [r17]);
            block = 316; continue;
          case 301:
            r16 = r17.forEach;
            r3 = make20561(r3);
            r3 = Reflect.apply(r16, r17, [r3]);
          case 316:
            r3 = r6.indent;
            r24 = r8 + r3;
            r27 = void 0;
            r26 = r11;
            r25 = r6;
            r23 = r15;
            r22 = r14;
            r21 = r13;
            r24 = Reflect.apply(r12, r27, [r26, r25, r24, r23, r22, r21]);
            r26 = r9;
            r25 = r5;
            r23 = r6;
            r22 = r8;
            r3 = Reflect.apply(r10, r27, [r26, r25, r24, r23, r22]);
            block = 407; continue;
          case 365:
            r8 = r4[0];
            r5 = r4[1];
            r5 = r5[1];
            r1 = void 0;
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.printElementAsLeaf;
            r4 = r4[5];
            r0 = 0;
            r4 = Reflect.apply(r4, r0, [r7]);
            r3 = Reflect.apply(r5, r1, [r4, r6]);
          case 407:
            return r3;
        }
      }
    }, env);
  }

  // F6562 · test
  function make6562(env) {
    return H.capture(function test(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = null;
      r1 = r4 != r0;
      if (r1) {
        r2 = env;
        r3 = r2[2];
        r2 = r3.isElement;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F20560 · _getRequireWildcardCache
  function make20560(env) {
    return H.capture(function _getRequireWildcardCache(arg1) {
      "use strict";
      var r0, r1;
      r1 = env;
      r0 = arg1;
      if (!(r0)) {
        r0 = r1[0];
      } else {
        r0 = r1[1];
      }
      return r0;
    }, env);
  }

  // F20561
  function make20561(env) {
    return H.capture(function fn20561(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env.p;
            r3 = r2[4];
            r4 = env;
            r5 = r4[0];
            if (typeof r3 === "function") { block = 32; continue; }
            r7 = "Trying to call a non-function";
            r3 = H.invalid(r7);
          case 32:
            r1 = void 0;
            if (!(r5 === r1)) { block = 42; continue; }
            r5 = [];
          case 42:
            r4 = arg1;
            r2 = H.scope(r2);
            r2[0] = r5;
            r3 = globalThis;
            r6 = H.globalValue("Array");
            r3 = r6.isArray;
            r3 = Reflect.apply(r3, r6, [r4]);
            if (r3) { block = 101; continue; }
            r0 = null;
            if (r4 == r0) { block = 116; continue; }
            r0 = false;
            if (r4 === r0) { block = 116; continue; }
            r3 = r5.push;
            r3 = Reflect.apply(r3, r5, [r4]);
            block = 116; continue;
          case 101:
            r3 = r4.forEach;
            r2 = make20561(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
          case 116:
            return r1;
        }
      }
    }, env);
  }

  // F20562
  function make20562(env) {
    return H.capture(function fn20562(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "children";
      r0 = r3 !== r2;
      if (r0) {
        r2 = env;
        r2 = r2[0];
        r2 = r2[r3];
        r1 = void 0;
        r0 = r2 !== r1;
      }
      return r0;
    }, env);
  }

  return make714(void 0);
};
