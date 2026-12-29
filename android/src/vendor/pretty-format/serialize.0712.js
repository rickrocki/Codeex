// Metro 712 · serialize
module.exports = function(H) {
  // F713
  function make713(env) {
    return H.capture(function module712(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.serialize = void 0;
      exports.test = void 0;
      scope[2] = "@@__IMMUTABLE_ITERABLE__@@";
      scope[3] = "@@__IMMUTABLE_LIST__@@";
      scope[4] = "@@__IMMUTABLE_KEYED__@@";
      scope[5] = "@@__IMMUTABLE_MAP__@@";
      scope[6] = "@@__IMMUTABLE_ORDERED__@@";
      scope[7] = "@@__IMMUTABLE_RECORD__@@";
      scope[8] = "@@__IMMUTABLE_SEQ__@@";
      scope[9] = "@@__IMMUTABLE_SET__@@";
      scope[10] = "@@__IMMUTABLE_STACK__@@";
      scope[11] = make6549(void 0);
      scope[12] = make6550(void 0);
      scope[13] = " ";
      scope[14] = "…";
      scope[15] = make6551(scope);
      scope[16] = make6552(scope);
      scope[17] = make6553(scope);
      scope[18] = make6554(scope);
      const fn_serialize = make6555(scope);
      exports.serialize = fn_serialize;
      const fn_test = make6556(scope);
      exports.test = fn_test;
      const value2 = {serialize: null, test: null};
      value2.serialize = fn_serialize;
      value2.test = fn_test;
      exports.default = value2;
      return void 0;
    }, env);
  }

  // F6549 · getImmutableName
  function make6549(env) {
    return H.capture(function getImmutableName(arg1) {
      "use strict";
    }, env);
  }

  // F6550 · printAsLeaf
  function make6550(env) {
    return H.capture(function printAsLeaf(arg1) {
      "use strict";
    }, env);
  }

  // F6551 · printImmutableEntries
  function make6551(env) {
    return H.capture(function printImmutableEntries(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      "use strict";
    }, env);
  }

  // F6552 · printImmutableRecord
  function make6552(env) {
    return H.capture(function printImmutableRecord(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
    }, env);
  }

  // F6553 · printImmutableSeq
  function make6553(env) {
    return H.capture(function printImmutableSeq(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
    }, env);
  }

  // F6554 · printImmutableValues
  function make6554(env) {
    return H.capture(function printImmutableValues(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      "use strict";
    }, env);
  }

  // F6555 · serialize
  function make6555(env) {
    return H.capture(function serialize(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r13 = arg1;
            r12 = arg2;
            r11 = arg3;
            r2 = arg4;
            r10 = arg5;
            r8 = arg6;
            r4 = r3[5];
            r4 = r13[r4];
            if (r4) { block = 1658; continue; }
            r4 = r3[3];
            r4 = r13[r4];
            if (r4) { block = 1368; continue; }
            r4 = r3[9];
            r4 = r13[r4];
            if (r4) { block = 1069; continue; }
            r4 = r3[10];
            r4 = r13[r4];
            if (r4) { block = 783; continue; }
            r4 = r3[8];
            r4 = r13[r4];
            if (r4) { block = 363; continue; }
            r4 = r3[16];
            if (typeof r4 === "function") { block = 113; continue; }
            r24 = "Trying to call a non-function";
            r4 = H.invalid(r24);
          case 113:
            r4 = r3[11];
            r7 = r13._name;
            if (r7) { block = 132; continue; }
            r7 = "Record";
          case 132:
            if (typeof r4 === "function") { block = 150; continue; }
            r24 = "Trying to call a non-function";
            r4 = H.invalid(r24);
          case 150:
            r5 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r4 = "Immutable.";
            r9 = Reflect.apply(r6, r4, [r7]);
            r7 = H.inc(r2);
            r4 = r12.maxDepth;
            if (r7 > r4) { block = 312; continue; }
            r4 = r3[13];
            r16 = r9 + r4;
            r6 = r3[0];
            r4 = r3[1];
            r4 = r4[0];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r6 = r4.printIteratorEntries;
            r14 = H.scope(null);
            r14[0] = r13;
            r0 = 0;
            r14[1] = r0;
            r4 = {next: null};
            r14 = make20559(r14);
            r4.next = r14;
            r25 = void 0;
            r24 = r4;
            r23 = r12;
            r22 = r11;
            r21 = r7;
            r20 = r10;
            r19 = r8;
            r22 = Reflect.apply(r6, r25, [r24, r23, r22, r21, r20, r19]);
            r4 = H.globalValue("HermesInternal");
            r14 = r4.concat;
            r21 = "}";
            r23 = "{";
            r25 = "";
            r24 = r16;
            r4 = Reflect.apply(r14, r25, [r24, r23, r22, r21]);
            block = 361; continue;
          case 312:
            r6 = r3[12];
            if (typeof r6 === "function") { block = 334; continue; }
            r24 = "Trying to call a non-function";
            r6 = H.invalid(r24);
          case 334:
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r6 = "]";
            r5 = "[";
            r4 = Reflect.apply(r7, r5, [r9, r6]);
          case 361:
            return r4;
          case 363:
            r4 = r3[17];
            if (typeof r4 === "function") { block = 385; continue; }
            r24 = "Trying to call a non-function";
            r4 = H.invalid(r24);
          case 385:
            r4 = r3[11];
            if (typeof r4 === "function") { block = 407; continue; }
            r24 = "Trying to call a non-function";
            r4 = H.invalid(r24);
          case 407:
            r5 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r6 = "Seq";
            r4 = "Immutable.";
            r9 = Reflect.apply(r7, r4, [r6]);
            r14 = H.inc(r2);
            r4 = r12.maxDepth;
            if (r14 > r4) { block = 732; continue; }
            r4 = r3[4];
            r4 = r13[r4];
            r6 = r3[13];
            r17 = r9 + r6;
            r6 = r13._iter;
            if (r4) { block = 620; continue; }
            if (r6) { block = 525; continue; }
            r4 = r13._array;
            if (r4) { block = 525; continue; }
            r4 = r13._collection;
            if (r4) { block = 525; continue; }
            r4 = r13._iterable;
            if (r4) { block = 525; continue; }
            r18 = r3[14];
            block = 580; continue;
          case 525:
            r7 = r3[0];
            r4 = r3[1];
            r4 = r4[0];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r7 = r4.printIteratorValues;
            r4 = r13.values;
            r24 = Reflect.apply(r4, r13, []);
            r25 = void 0;
            r23 = r12;
            r22 = r11;
            r21 = r14;
            r20 = r10;
            r19 = r8;
            r18 = Reflect.apply(r7, r25, [r24, r23, r22, r21, r20, r19]);
          case 580:
            r4 = H.globalValue("HermesInternal");
            r16 = r4.concat;
            r21 = "]";
            r23 = "[";
            r25 = "";
            r24 = r17;
            r22 = r18;
            r4 = Reflect.apply(r16, r25, [r24, r23, r22, r21]);
            block = 781; continue;
          case 620:
            if (r6) { block = 640; continue; }
            r6 = r13._object;
            if (r6) { block = 640; continue; }
            r16 = r3[14];
            block = 695; continue;
          case 640:
            r7 = r3[0];
            r6 = r3[1];
            r6 = r6[0];
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r6.printIteratorEntries;
            r6 = r13.entries;
            r24 = Reflect.apply(r6, r13, []);
            r25 = void 0;
            r23 = r12;
            r22 = r11;
            r21 = r14;
            r20 = r10;
            r19 = r8;
            r16 = Reflect.apply(r7, r25, [r24, r23, r22, r21, r20, r19]);
          case 695:
            r6 = H.globalValue("HermesInternal");
            r15 = r6.concat;
            r21 = "}";
            r23 = "{";
            r25 = "";
            r24 = r17;
            r22 = r16;
            r4 = Reflect.apply(r15, r25, [r24, r23, r22, r21]);
            block = 781; continue;
          case 732:
            r6 = r3[12];
            if (typeof r6 === "function") { block = 754; continue; }
            r24 = "Trying to call a non-function";
            r6 = H.invalid(r24);
          case 754:
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r6 = "]";
            r5 = "[";
            r4 = Reflect.apply(r7, r5, [r9, r6]);
          case 781:
            return r4;
          case 783:
            r4 = r3[18];
            if (typeof r4 === "function") { block = 805; continue; }
            r24 = "Trying to call a non-function";
            r4 = H.invalid(r24);
          case 805:
            r7 = H.inc(r2);
            r4 = r12.maxDepth;
            if (r7 > r4) { block = 968; continue; }
            r4 = r3[11];
            if (typeof r4 === "function") { block = 843; continue; }
            r24 = "Trying to call a non-function";
            r4 = H.invalid(r24);
          case 843:
            r4 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r9 = r5.concat;
            r6 = "Stack";
            r5 = "Immutable.";
            r6 = Reflect.apply(r9, r5, [r6]);
            r5 = r3[13];
            r14 = r6 + r5;
            r6 = r3[0];
            r5 = r3[1];
            r5 = r5[0];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.printIteratorValues;
            r5 = r13.values;
            r24 = Reflect.apply(r5, r13, []);
            r25 = void 0;
            r23 = r12;
            r22 = r11;
            r21 = r7;
            r20 = r10;
            r19 = r8;
            r22 = Reflect.apply(r6, r25, [r24, r23, r22, r21, r20, r19]);
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r21 = "]";
            r23 = "[";
            r25 = "";
            r24 = r14;
            r4 = Reflect.apply(r7, r25, [r24, r23, r22, r21]);
            block = 1067; continue;
          case 968:
            r6 = r3[12];
            r5 = r3[11];
            if (typeof r5 === "function") { block = 994; continue; }
            r24 = "Trying to call a non-function";
            r5 = H.invalid(r24);
          case 994:
            r5 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r14 = r7.concat;
            r9 = "Stack";
            r7 = "Immutable.";
            r9 = Reflect.apply(r14, r7, [r9]);
            if (typeof r6 === "function") { block = 1040; continue; }
            r24 = "Trying to call a non-function";
            r6 = H.invalid(r24);
          case 1040:
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r6 = "]";
            r5 = "[";
            r4 = Reflect.apply(r7, r5, [r9, r6]);
          case 1067:
            return r4;
          case 1069:
            r4 = r3[18];
            r5 = r3[6];
            r5 = r13[r5];
            r14 = "Set";
            if (!r5) { block = 1094; continue; }
            r14 = "OrderedSet";
          case 1094:
            if (typeof r4 === "function") { block = 1112; continue; }
            r24 = "Trying to call a non-function";
            r4 = H.invalid(r24);
          case 1112:
            r7 = H.inc(r2);
            r4 = r12.maxDepth;
            if (r7 > r4) { block = 1271; continue; }
            r4 = r3[11];
            if (typeof r4 === "function") { block = 1150; continue; }
            r24 = "Trying to call a non-function";
            r4 = H.invalid(r24);
          case 1150:
            r4 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "Immutable.";
            r6 = Reflect.apply(r6, r5, [r14]);
            r5 = r3[13];
            r15 = r6 + r5;
            r6 = r3[0];
            r5 = r3[1];
            r5 = r5[0];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.printIteratorValues;
            r5 = r13.values;
            r24 = Reflect.apply(r5, r13, []);
            r25 = void 0;
            r23 = r12;
            r22 = r11;
            r21 = r7;
            r20 = r10;
            r19 = r8;
            r22 = Reflect.apply(r6, r25, [r24, r23, r22, r21, r20, r19]);
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r21 = "]";
            r23 = "[";
            r25 = "";
            r24 = r15;
            r4 = Reflect.apply(r7, r25, [r24, r23, r22, r21]);
            block = 1366; continue;
          case 1271:
            r6 = r3[12];
            r5 = r3[11];
            if (typeof r5 === "function") { block = 1297; continue; }
            r24 = "Trying to call a non-function";
            r5 = H.invalid(r24);
          case 1297:
            r5 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r9 = r7.concat;
            r7 = "Immutable.";
            r9 = Reflect.apply(r9, r7, [r14]);
            if (typeof r6 === "function") { block = 1339; continue; }
            r24 = "Trying to call a non-function";
            r6 = H.invalid(r24);
          case 1339:
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r6 = "]";
            r5 = "[";
            r4 = Reflect.apply(r7, r5, [r9, r6]);
          case 1366:
            return r4;
          case 1368:
            r4 = r3[18];
            if (typeof r4 === "function") { block = 1390; continue; }
            r24 = "Trying to call a non-function";
            r4 = H.invalid(r24);
          case 1390:
            r7 = H.inc(r2);
            r4 = r12.maxDepth;
            if (r7 > r4) { block = 1555; continue; }
            r4 = r3[11];
            if (typeof r4 === "function") { block = 1428; continue; }
            r24 = "Trying to call a non-function";
            r4 = H.invalid(r24);
          case 1428:
            r4 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r9 = r5.concat;
            r6 = "List";
            r5 = "Immutable.";
            r6 = Reflect.apply(r9, r5, [r6]);
            r5 = r3[13];
            r14 = r6 + r5;
            r6 = r3[0];
            r5 = r3[1];
            r5 = r5[0];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.printIteratorValues;
            r5 = r13.values;
            r24 = Reflect.apply(r5, r13, []);
            r25 = void 0;
            r23 = r12;
            r22 = r11;
            r21 = r7;
            r20 = r10;
            r19 = r8;
            r22 = Reflect.apply(r6, r25, [r24, r23, r22, r21, r20, r19]);
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r21 = "]";
            r23 = "[";
            r25 = "";
            r24 = r14;
            r4 = Reflect.apply(r7, r25, [r24, r23, r22, r21]);
            block = 1656; continue;
          case 1555:
            r6 = r3[12];
            r5 = r3[11];
            if (typeof r5 === "function") { block = 1581; continue; }
            r24 = "Trying to call a non-function";
            r5 = H.invalid(r24);
          case 1581:
            r5 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r14 = r7.concat;
            r9 = "List";
            r7 = "Immutable.";
            r9 = Reflect.apply(r14, r7, [r9]);
            if (typeof r6 === "function") { block = 1629; continue; }
            r24 = "Trying to call a non-function";
            r6 = H.invalid(r24);
          case 1629:
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r6 = "]";
            r5 = "[";
            r4 = Reflect.apply(r7, r5, [r9, r6]);
          case 1656:
            return r4;
          case 1658:
            r4 = r3[15];
            r5 = r3[6];
            r5 = r13[r5];
            r7 = "Map";
            if (!r5) { block = 1683; continue; }
            r7 = "OrderedMap";
          case 1683:
            if (typeof r4 === "function") { block = 1701; continue; }
            r24 = "Trying to call a non-function";
            r4 = H.invalid(r24);
          case 1701:
            r6 = H.inc(r2);
            r2 = r12.maxDepth;
            if (r6 > r2) { block = 1860; continue; }
            r2 = r3[11];
            if (typeof r2 === "function") { block = 1739; continue; }
            r24 = "Trying to call a non-function";
            r2 = H.invalid(r24);
          case 1739:
            r2 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r5 = r4.concat;
            r4 = "Immutable.";
            r5 = Reflect.apply(r5, r4, [r7]);
            r4 = r3[13];
            r9 = r5 + r4;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[0];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.printIteratorEntries;
            r4 = r13.entries;
            r24 = Reflect.apply(r4, r13, []);
            r25 = void 0;
            r23 = r12;
            r22 = r11;
            r21 = r6;
            r20 = r10;
            r19 = r8;
            r22 = Reflect.apply(r5, r25, [r24, r23, r22, r21, r20, r19]);
            r2 = H.globalValue("HermesInternal");
            r6 = r2.concat;
            r21 = "}";
            r23 = "{";
            r25 = "";
            r24 = r9;
            r2 = Reflect.apply(r6, r25, [r24, r23, r22, r21]);
            block = 1955; continue;
          case 1860:
            r4 = r3[12];
            r3 = r3[11];
            if (typeof r3 === "function") { block = 1886; continue; }
            r24 = "Trying to call a non-function";
            r3 = H.invalid(r24);
          case 1886:
            r3 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "Immutable.";
            r6 = Reflect.apply(r6, r5, [r7]);
            if (typeof r4 === "function") { block = 1928; continue; }
            r24 = "Trying to call a non-function";
            r4 = H.invalid(r24);
          case 1928:
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r4 = "]";
            r3 = "[";
            r2 = Reflect.apply(r5, r3, [r6, r4]);
          case 1955:
            return r2;
        }
      }
    }, env);
  }

  // F6556 · test
  function make6556(env) {
    return H.capture(function test(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r4 = arg1;
      r2 = r4;
      if (r2) {
        r3 = env;
        r5 = r3[2];
        r5 = r4[r5];
        r1 = true;
        r0 = r5 === r1;
        if (!(r0)) {
          r3 = r3[7];
          r3 = r4[r3];
          r0 = r3 === r1;
        }
        r2 = r0;
      }
      return r2;
    }, env);
  }

  // F20559 · next
  function make20559(env) {
    return H.capture(function next() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r0 = r3[1];
      r6 = r3[0];
      r2 = r6._keys;
      r2 = r2.length;
      if (!(r0 < r2)) {
        r2 = {done: true, value: void 0};
        return r2;
      }
      r2 = r6._keys;
      r0 = r3[1];
      r1 = 1;
      r1 = r0 + r1;
      r3[1] = r1;
      r5 = r2[r0];
      r2 = {done: false, value: null};
      r3 = [];
      r3[0] = r5;
      r4 = r6.get;
      r4 = Reflect.apply(r4, r6, [r5]);
      r3[1] = r4;
      r2.value = r3;
      return r2;
    }, env);
  }

  return make713(void 0);
};
