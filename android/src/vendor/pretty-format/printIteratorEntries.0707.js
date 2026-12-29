// Metro 707 · printIteratorEntries
module.exports = function(H) {
  // F708
  function make708(env) {
    return H.capture(function module707(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.printIteratorEntries = make6529(void 0);
      exports.printIteratorValues = make6530(void 0);
      exports.printListItems = make6531(void 0);
      exports.printObjectProperties = make6532(scope);
      scope[0] = make6533(void 0);
      return void 0;
    }, env);
  }

  // F6529 · printIteratorEntries
  function make6529(env) {
    return H.capture(function printIteratorEntries(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = arg4;
            r18 = arg5;
            r17 = arg6;
            r16 = arguments[6];
            r3 = void 0;
            if (!(r16 === r3)) { block = 24; continue; }
            r16 = ": ";
          case 24:
            r15 = arg1;
            r4 = r15.next;
            r9 = Reflect.apply(r4, r15, []);
            r5 = r9.done;
            r4 = "";
            if (r5) { block = 303; continue; }
            r5 = arg2;
            r7 = arg3;
            r6 = r5.spacingOuter;
            r10 = r6 + "";
            r8 = r5.indent;
            r14 = r7 + r8;
            r8 = r9.done;
            r2 = 1;
            r13 = ",";
            r12 = globalThis;
            r11 = r9;
            r0 = 0;
            r6 = r10;
            if (r8) { block = 289; continue; }
          case 106:
            r9 = r10 + r14;
            r8 = r5.maxWidth;
            r20 = r11;
            r1 = r0;
            if (r1 === r8) { block = 279; continue; }
            r8 = r20.value;
            r27 = r8[0];
            r28 = void 0;
            r26 = r5;
            r25 = r14;
            r24 = r19;
            r23 = r18;
            r8 = Reflect.apply(r17, r28, [r27, r26, r25, r24, r23]);
            r20 = r20.value;
            r27 = r20[1];
            r26 = r5;
            r25 = r14;
            r24 = r19;
            r23 = r18;
            r20 = Reflect.apply(r17, r28, [r27, r26, r25, r24, r23]);
            r8 = r8 + r16;
            r8 = r8 + r20;
            r8 = r9 + r8;
            r20 = r15.next;
            r21 = Reflect.apply(r20, r15, []);
            r20 = r21.done;
            if (r20) { block = 238; continue; }
            r22 = r5.spacingInner;
            r20 = H.globalValue("HermesInternal");
            r20 = r20.concat;
            r20 = Reflect.apply(r20, r13, [r22]);
            r20 = r8 + r20;
            block = 253; continue;
          case 238:
            r22 = r5.min;
            r20 = r8;
            if (r22) { block = 253; continue; }
            r20 = r8 + r13;
          case 253:
            r0 = r1 + r2;
            r8 = r21.done;
            r10 = r20;
            r11 = r21;
            r6 = r10;
            if (r8) { block = 289; continue; }
            block = 106; continue;
          case 279:
            r8 = "…";
            r6 = r9 + r8;
          case 289:
            r5 = r5.spacingOuter;
            r5 = r5 + r7;
            r4 = r6 + r5;
          case 303:
            return r4;
        }
      }
    }, env);
  }

  // F6530 · printIteratorValues
  function make6530(env) {
    return H.capture(function printIteratorValues(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r18 = arg1;
            r17 = arg4;
            r16 = arg5;
            r15 = arg6;
            r4 = r18.next;
            r9 = Reflect.apply(r4, r18, []);
            r5 = r9.done;
            r4 = "";
            if (r5) { block = 245; continue; }
            r5 = arg2;
            r7 = arg3;
            r6 = r5.spacingOuter;
            r10 = r6 + "";
            r8 = r5.indent;
            r14 = r7 + r8;
            r8 = r9.done;
            r2 = 1;
            r13 = ",";
            r12 = globalThis;
            r11 = r9;
            r0 = 0;
            r6 = r10;
            if (r8) { block = 231; continue; }
          case 91:
            r9 = r10 + r14;
            r19 = r5.maxWidth;
            r8 = r11;
            r1 = r0;
            if (r1 === r19) { block = 221; continue; }
            r26 = r8.value;
            r27 = void 0;
            r25 = r5;
            r24 = r14;
            r23 = r17;
            r22 = r16;
            r8 = Reflect.apply(r15, r27, [r26, r25, r24, r23, r22]);
            r8 = r9 + r8;
            r19 = r18.next;
            r20 = Reflect.apply(r19, r18, []);
            r19 = r20.done;
            if (r19) { block = 183; continue; }
            r21 = r5.spacingInner;
            r19 = H.globalValue("HermesInternal");
            r19 = r19.concat;
            r19 = Reflect.apply(r19, r13, [r21]);
            r19 = r8 + r19;
            block = 198; continue;
          case 183:
            r21 = r5.min;
            r19 = r8;
            if (r21) { block = 198; continue; }
            r19 = r8 + r13;
          case 198:
            r0 = r1 + r2;
            r8 = r20.done;
            r10 = r19;
            r11 = r20;
            r6 = r10;
            if (r8) { block = 231; continue; }
            block = 91; continue;
          case 221:
            r8 = "…";
            r6 = r9 + r8;
          case 231:
            r5 = r5.spacingOuter;
            r5 = r5 + r7;
            r4 = r6 + r5;
          case 245:
            return r4;
        }
      }
    }, env);
  }

  // F6531 · printListItems
  function make6531(env) {
    return H.capture(function printListItems(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = arg1;
            r18 = arg4;
            r17 = arg5;
            r16 = arg6;
            r7 = r19.length;
            r6 = "";
            if (!r7) { block = 237; continue; }
            r7 = arg2;
            r9 = arg3;
            r8 = r7.spacingOuter;
            r12 = r8 + "";
            r10 = r7.indent;
            r15 = r9 + r10;
            r10 = r19.length;
            r0 = 0;
            r4 = r0 < r10;
            r2 = 1;
            r14 = globalThis;
            r13 = ",";
            r8 = r12;
            if (!r4) { block = 223; continue; }
          case 83:
            r11 = r12 + r15;
            r10 = r7.maxWidth;
            r1 = r0;
            if (r1 === r10) { block = 213; continue; }
            r4 = r1 in r19;
            r21 = r11;
            if (!r4) { block = 136; continue; }
            r27 = r19[r1];
            r28 = void 0;
            r26 = r7;
            r25 = r15;
            r24 = r18;
            r23 = r17;
            r10 = Reflect.apply(r16, r28, [r27, r26, r25, r24, r23]);
            r21 = r11 + r10;
          case 136:
            r10 = r19.length;
            r3 = r10 - r2;
            if (r1 < r3) { block = 166; continue; }
            r10 = r7.min;
            r20 = r21;
            if (r10) { block = 192; continue; }
            r20 = r21 + r13;
            block = 192; continue;
          case 166:
            r22 = r7.spacingInner;
            r10 = H.globalValue("HermesInternal");
            r10 = r10.concat;
            r10 = Reflect.apply(r10, r13, [r22]);
            r20 = r21 + r10;
          case 192:
            r0 = r1 + r2;
            r10 = r19.length;
            r12 = r20;
            r8 = r12;
            if (r0 < r10) { block = 83; continue; }
            block = 223; continue;
          case 213:
            r10 = "…";
            r8 = r11 + r10;
          case 223:
            r7 = r7.spacingOuter;
            r7 = r7 + r9;
            r6 = r8 + r7;
          case 237:
            return r6;
        }
      }
    }, env);
  }

  // F6532 · printObjectProperties
  function make6532(env) {
    return H.capture(function printObjectProperties(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg2;
            r21 = arg4;
            r20 = arg5;
            r19 = arg6;
            r6 = env;
            r6 = r6[0];
            r10 = r7.compareKeys;
            if (typeof r6 === "function") { block = 43; continue; }
            r29 = "Trying to call a non-function";
            r6 = H.invalid(r29);
          case 43:
            r18 = arg1;
            r6 = H.scope(null);
            r6[0] = r18;
            r17 = globalThis;
            r9 = H.globalValue("Object");
            r8 = r9.keys;
            r9 = Reflect.apply(r8, r9, [r18]);
            r4 = null;
            r16 = r9;
            if (r10 === r4) { block = 93; continue; }
            r8 = r9.sort;
            r16 = Reflect.apply(r8, r9, [r10]);
          case 93:
            r6[1] = r16;
            r8 = H.globalValue("Object");
            r8 = r8.getOwnPropertySymbols;
            if (!r8) { block = 144; continue; }
            r9 = H.globalValue("Object");
            r8 = r9.getOwnPropertySymbols;
            r9 = Reflect.apply(r8, r9, [r18]);
            r8 = r9.forEach;
            r6 = make20553(r6);
            r6 = Reflect.apply(r8, r9, [r6]);
          case 144:
            r8 = r16.length;
            r15 = "";
            r6 = r15;
            if (!r8) { block = 385; continue; }
            r9 = arg3;
            r8 = r7.spacingOuter;
            r11 = r8 + "";
            r10 = r7.indent;
            r14 = r9 + r10;
            r10 = r16.length;
            r0 = 0;
            r5 = r0 < r10;
            r1 = 1;
            r13 = ",";
            r12 = ": ";
            r8 = r11;
            if (!r5) { block = 371; continue; }
          case 219:
            r22 = r16[r0];
            r30 = void 0;
            r29 = r22;
            r28 = r7;
            r27 = r14;
            r26 = r21;
            r25 = r20;
            r10 = Reflect.apply(r19, r30, [r29, r28, r27, r26, r25]);
            r29 = r18[r22];
            r28 = r7;
            r27 = r14;
            r26 = r21;
            r25 = r20;
            r23 = Reflect.apply(r19, r30, [r29, r28, r27, r26, r25]);
            r22 = r14 + r10;
            r10 = H.globalValue("HermesInternal");
            r10 = r10.concat;
            r10 = Reflect.apply(r10, r15, [r22, r12, r23]);
            r23 = r11 + r10;
            r10 = r16.length;
            r3 = r10 - r1;
            r2 = r0;
            if (r2 < r3) { block = 323; continue; }
            r10 = r7.min;
            r22 = r23;
            if (r10) { block = 349; continue; }
            r22 = r23 + r13;
            block = 349; continue;
          case 323:
            r24 = r7.spacingInner;
            r10 = H.globalValue("HermesInternal");
            r10 = r10.concat;
            r10 = Reflect.apply(r10, r13, [r24]);
            r22 = r23 + r10;
          case 349:
            r0 = r2 + r1;
            r10 = r16.length;
            r11 = r22;
            r8 = r11;
            if (r0 < r10) { block = 219; continue; }
          case 371:
            r7 = r7.spacingOuter;
            r7 = r7 + r9;
            r6 = r8 + r7;
          case 385:
            return r6;
        }
      }
    }, env);
  }

  // F6533 · getKeysOfEnumerableProperties
  function make6533(env) {
    return H.capture(function getKeysOfEnumerableProperties(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F20553
  function make20553(env) {
    return H.capture(function fn20553(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = arg1;
      r2 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.getOwnPropertyDescriptor;
      r2 = r1[0];
      r2 = Reflect.apply(r4, r5, [r2, r3]);
      r2 = r2.enumerable;
      if (r2) {
        r2 = r1[1];
        r1 = r2.push;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make708(void 0);
};
