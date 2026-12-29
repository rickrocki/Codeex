// Metro 105 · Performance
module.exports = function(H) {
  // F106
  function make106(env) {
    return H.capture(function module105(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = H.scope(env);
      r3 = metroRequire;
      r5[0] = r3;
      r4 = exports;
      r1 = dependencies;
      r5[1] = r1;
      r2 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r7, r8, [r4, r6, r2]);
      r0 = void 0;
      r4.Performance_public = r0;
      r4.default = r0;
      r2 = r1[0];
      r7 = Reflect.apply(r3, r0, [r2]);
      r6 = r7.default;
      r2 = r1[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r5[2] = r2;
      r2 = r1[0];
      r7 = Reflect.apply(r3, r0, [r2]);
      r6 = r7.default;
      r2 = r1[2];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r5[3] = r2;
      r2 = r1[0];
      r7 = Reflect.apply(r3, r0, [r2]);
      r6 = r7.default;
      r2 = r1[3];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r5[4] = r2;
      r2 = r1[0];
      r7 = Reflect.apply(r3, r0, [r2]);
      r6 = r7.default;
      r2 = r1[4];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r5[5] = r2;
      r2 = r1[0];
      r7 = Reflect.apply(r3, r0, [r2]);
      r6 = r7.default;
      r2 = r1[5];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r5[6] = r2;
      r6 = ["mark", "measure"];
      r5[7] = r6;
      r2 = r2.default;
      r6 = r2.now;
      r5[8] = r6;
      r6 = r2.reportMark;
      r5[9] = r6;
      r6 = r2.reportMeasure;
      r5[10] = r6;
      r6 = r2.getMarkTime;
      r5[11] = r6;
      r6 = r2.clearMarks;
      r5[12] = r6;
      r2 = r2.clearMeasures;
      r5[13] = r2;
      r2 = {startTime: 0, detail: void 0};
      r5[15] = r2;
      r2 = {name: "", startTime: 0, duration: 0, detail: void 0};
      r5[16] = r2;
      r2 = make3989(r5);
      r5[17] = r2;
      r2 = Symbol("#eventCounts");
      r5[18] = r2;
      r2 = make3990(r5); r6 = r2.prototype;
      r7 = r6;
      r8 = "eventCounts";
      r6 = make3991(r5);
      H.accessors(r7, r8, r6, r0, false);
      r8 = "memory";
      r6 = make3992(r5);
      H.accessors(r7, r8, r6, r0, false);
      r8 = "rnStartupTiming";
      r6 = make3993(r5);
      H.accessors(r7, r8, r6, r0, false);
      r8 = "timeOrigin";
      r6 = make3994(r5);
      H.accessors(r7, r8, r6, r0, false);
      r8 = "mark";
      r6 = make3995(r5);
      H.own(r7, r8, r6, false);
      r8 = "clearMarks";
      r6 = make3996(r5);
      H.own(r7, r8, r6, false);
      r8 = "measure";
      r6 = make3997(r5);
      H.own(r7, r8, r6, false);
      r8 = "clearMeasures";
      r6 = make3998(r5);
      H.own(r7, r8, r6, false);
      r8 = "getEntries";
      r6 = make3999(r5);
      H.own(r7, r8, r6, false);
      r8 = "getEntriesByType";
      r6 = make4000(r5);
      H.own(r7, r8, r6, false);
      r6 = "getEntriesByName";
      r5 = make4001(r5);
      H.own(r7, r6, r5, false);
      r4.default = r2;
      r5 = make4002(r0);
      r4.Performance_public = r5;
      r4 = r2.prototype;
      r5.prototype = r4;
      r1 = r1[9];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.setPlatformObject;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F3989 · getMarkTimeForMeasure
  function make3989(env) {
    return H.capture(function getMarkTimeForMeasure(arg1) {
    }, env);
  }

  // F3990 · Performance
  function make3990(env) {
    return H.capture(function Performance() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = new.target;
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r4 = r2[18];
      r5 = r2[0];
      r3 = r2[1];
      r3 = r3[6];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.EventCounts;
      r5 = void 0;
      r7 = r5;
      r3 = Reflect.construct(r3, []);
      r0 = r4 in r1;
      if (!(r0)) {
        r3 = H.isObject(r3) ? r3 : r5;
        H.own(r1, r4, r3, false);
        r2 = r2[8];
        H.own(r1, "now", r2);
        return r1;
      }
      r6 = "Cannot initialize private field twice.";
      r1 = H.invalid(r6);
    }, env);
  }

  // F3991 · get eventCounts
  function make3991(env) {
    return H.capture(function fn3991() {
      "use strict";
      const value = env[18];
      return H.readPrivate(this, value);
    }, env);
  }

  // F3992 · get memory
  function make3992(env) {
    return H.capture(function fn3992() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r1 = r0[6];
      r2 = r1.default;
      r1 = r2.getSimpleMemoryInfo;
      r1 = Reflect.apply(r1, r2, []);
      r3 = r1.hasOwnProperty;
      r2 = "hermes_heapSize";
      r2 = Reflect.apply(r3, r1, [r2]);
      if (!(r2)) {
        r2 = r0[4];
        r2 = r2.default;
        r3 = void 0;
        r5 = r3;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r3;
        return r2;
      }
      r3 = r1.hermes_heapSize;
      r1 = r1.hermes_allocatedBytes;
      r0 = r0[4];
      r2 = r0.default;
      r0 = {jsHeapSizeLimit: null, totalJSHeapSize: null, usedJSHeapSize: null};
      r0.totalJSHeapSize = r3;
      r0.usedJSHeapSize = r1;
      r1 = void 0;
      r5 = r1;
      r4 = r0;
      r0 = Reflect.construct(r2, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      return r0;
    }, env);
  }

  // F3993 · get rnStartupTiming
  function make3993(env) {
    return H.capture(function fn3993() {
      "use strict";
      const value = env[6];
      const get_default = value.default;
      const get_getReactNativeStartupTiming = get_default.getReactNativeStartupTiming;
      const value2 = Reflect.apply(get_getReactNativeStartupTiming, get_default, []);
      const get_startTime = value2.startTime;
      const get_initializeRuntimeStart = value2.initializeRuntimeStart;
      const get_executeJavaScriptBundleEntryPointStart = value2.executeJavaScriptBundleEntryPointStart;
      const get_endTime = value2.endTime;
      const value3 = env[5];
      const get_default2 = value3.default;
      const value4 = {startTime: null, initializeRuntimeStart: null, executeJavaScriptBundleEntryPointStart: null, endTime: null};
      value4.startTime = get_startTime;
      value4.initializeRuntimeStart = get_initializeRuntimeStart;
      value4.executeJavaScriptBundleEntryPointStart = get_executeJavaScriptBundleEntryPointStart;
      value4.endTime = get_endTime;
      const value5 = Reflect.construct(get_default2, [value4]);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F3994 · get timeOrigin
  function make3994(env) {
    return H.capture(function fn3994() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[14];
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r1[6];
        r3 = r2.default;
        r2 = r3.timeOrigin;
        r2 = Reflect.apply(r2, r3, []);
        r1[14] = r2;
      }
      r1 = r1[14];
      return r1;
    }, env);
  }

  // F3995 · mark
  function make3995(env) {
    return H.capture(function mark(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r1 = void 0;
            if (r4 === r1) { block = 312; continue; }
            r7 = r4;
            if (typeof r7 === "string") { block = 36; continue; }
            r3 = globalThis;
            r3 = H.globalValue("String");
            r7 = Reflect.apply(r3, r1, [r4]);
          case 36:
            r4 = arg2;
            r2 = null;
            r2 = r4 != r2;
            r8 = void 0;
            r9 = void 0;
            if (!r2) { block = 63; continue; }
            r9 = r4.startTime;
            r8 = r4.detail;
          case 63:
            r4 = env;
            if (!(r9 === r1)) { block = 80; continue; }
            r3 = r4[8];
            r5 = Reflect.apply(r3, r1, []);
            block = 134; continue;
          case 80:
            r3 = r9;
            if (typeof r3 === "number") { block = 104; continue; }
            r6 = globalThis;
            r6 = H.globalValue("Number");
            r3 = Reflect.apply(r6, r1, [r9]);
          case 104:
            r0 = 0;
            if (r3 < r0) { block = 258; continue; }
            if (!(r3 === r3)) { block = 227; continue; }
            r0 = Infinity;
            r5 = r3;
            if (r5 === r0) { block = 227; continue; }
          case 134:
            r3 = void 0;
            if (r8 === r3) { block = 154; continue; }
            r6 = r4[3];
            r6 = r6.default;
            r3 = Reflect.apply(r6, r1, [r8]);
          case 154:
            r8 = r4[15];
            r8.startTime = r5;
            r8.detail = r3;
            r6 = r4[0];
            r3 = r4[1];
            r3 = r3[7];
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.PerformanceMark;
            r6 = void 0;
            r13 = r6;
            r12 = r7;
            r11 = r8;
            r3 = Reflect.construct(r3, [r12, r11]);
            r3 = H.isObject(r3) ? r3 : r6;
            r4 = r4[9];
            r4 = Reflect.apply(r4, r1, [r7, r5, r3]);
            return r3;
          case 227:
            r3 = globalThis;
            r5 = H.globalValue("TypeError");
            r4 = void 0;
            r12 = "Failed to execute 'mark' on 'Performance': Failed to read the 'startTime' property from 'PerformanceMarkOptions': The provided double value is non-finite.";
            r13 = r4;
            r3 = Reflect.construct(r5, [r12]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 258:
            r3 = globalThis;
            r5 = H.globalValue("TypeError");
            r3 = H.globalValue("HermesInternal");
            r6 = r3.concat;
            r4 = "' cannot have a negative start time.";
            r3 = "Failed to execute 'mark' on 'Performance': '";
            r12 = Reflect.apply(r6, r3, [r7, r4]);
            r4 = void 0;
            r13 = r4;
            r3 = Reflect.construct(r5, [r12]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 312:
            r3 = globalThis;
            r5 = H.globalValue("TypeError");
            r4 = void 0;
            r12 = "Failed to execute 'mark' on 'Performance': 1 argument required, but only 0 present.";
            r13 = r4;
            r3 = Reflect.construct(r5, [r12]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
        }
      }
    }, env);
  }

  // F3996 · clearMarks
  function make3996(env) {
    return H.capture(function clearMarks(arg1) {
      "use strict";
      const value = env[12];
      value(arg1);
      return void 0;
    }, env);
  }

  // F3997 · measure
  function make3997(env) {
    return H.capture(function measure(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r2 = void 0;
            if (r5 === r2) { block = 1529; continue; }
            r8 = r5;
            if (typeof r8 === "string") { block = 36; continue; }
            r4 = globalThis;
            r4 = H.globalValue("String");
            r8 = Reflect.apply(r4, r2, [r5]);
          case 36:
            r5 = env;
            r9 = arg2;
            r10 = arg3;
            r3 = null;
            if (!(r9 == r3)) { block = 190; continue; }
            if (!(r10 === r2)) { block = 79; continue; }
            r4 = r5[8];
            r4 = Reflect.apply(r4, r2, []);
            r7 = 0;
            r6 = r4 - r7;
            r4 = void 0;
            block = 1374; continue;
          case 79:
            r11 = r5[17];
            if (typeof r11 === "function") { block = 101; continue; }
            r23 = "Trying to call a non-function";
            r11 = H.invalid(r23);
          case 101:
            r11 = r5[11];
            r11 = Reflect.apply(r11, r2, [r10]);
            if (r11 == r3) { block = 129; continue; }
            r0 = 0;
            r6 = r11 - r0;
            r4 = void 0;
            r7 = 0;
            block = 1374; continue;
          case 129:
            r11 = r5[2];
            r14 = r11.default;
            r11 = globalThis;
            r11 = H.globalValue("HermesInternal");
            r13 = r11.concat;
            r12 = "' does not exist.";
            r11 = "Failed to execute 'measure' on 'Performance': The mark '";
            r23 = Reflect.apply(r13, r11, [r10, r12]);
            r12 = void 0;
            r22 = "SyntaxError";
            r24 = r12;
            r11 = Reflect.construct(r14, [r23, r22]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 190:
            r12 = typeof r9;
            r11 = "object";
            if (r11 === r12) { block = 680; continue; }
            r11 = "string";
            if (r11 === r12) { block = 453; continue; }
            r14 = r5[17];
            r11 = globalThis;
            r12 = H.globalValue("String");
            r15 = Reflect.apply(r12, r2, [r9]);
            if (typeof r14 === "function") { block = 252; continue; }
            r23 = "Trying to call a non-function";
            r12 = H.invalid(r23);
          case 252:
            r13 = r5[11];
            r12 = Reflect.apply(r13, r2, [r15]);
            if (r12 == r3) { block = 394; continue; }
            if (!(r10 === r2)) { block = 294; continue; }
            r16 = r5[8];
            r16 = Reflect.apply(r16, r2, []);
            r6 = r16 - r12;
            r4 = void 0;
            r7 = r12;
            block = 1374; continue;
          case 294:
            if (typeof r14 === "function") { block = 312; continue; }
            r23 = "Trying to call a non-function";
            r14 = H.invalid(r23);
          case 312:
            r13 = Reflect.apply(r13, r2, [r10]);
            if (r13 == r3) { block = 335; continue; }
            r6 = r13 - r12;
            r4 = void 0;
            r7 = r12;
            block = 1374; continue;
          case 335:
            r12 = r5[2];
            r16 = r12.default;
            r12 = H.globalValue("HermesInternal");
            r14 = r12.concat;
            r13 = "' does not exist.";
            r12 = "Failed to execute 'measure' on 'Performance': The mark '";
            r23 = Reflect.apply(r14, r12, [r10, r13]);
            r13 = void 0;
            r22 = "SyntaxError";
            r24 = r13;
            r12 = Reflect.construct(r16, [r23, r22]);
            r12 = H.isObject(r12) ? r12 : r13;
            throw r12;
          case 394:
            r12 = r5[2];
            r14 = r12.default;
            r11 = H.globalValue("HermesInternal");
            r13 = r11.concat;
            r12 = "' does not exist.";
            r11 = "Failed to execute 'measure' on 'Performance': The mark '";
            r23 = Reflect.apply(r13, r11, [r15, r12]);
            r12 = void 0;
            r22 = "SyntaxError";
            r24 = r12;
            r11 = Reflect.construct(r14, [r23, r22]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 453:
            r13 = r5[17];
            if (typeof r13 === "function") { block = 475; continue; }
            r23 = "Trying to call a non-function";
            r11 = H.invalid(r23);
          case 475:
            r12 = r5[11];
            r11 = Reflect.apply(r12, r2, [r9]);
            if (r11 == r3) { block = 619; continue; }
            if (!(r10 === r2)) { block = 517; continue; }
            r14 = r5[8];
            r14 = Reflect.apply(r14, r2, []);
            r6 = r14 - r11;
            r4 = void 0;
            r7 = r11;
            block = 1374; continue;
          case 517:
            if (typeof r13 === "function") { block = 535; continue; }
            r23 = "Trying to call a non-function";
            r13 = H.invalid(r23);
          case 535:
            r12 = Reflect.apply(r12, r2, [r10]);
            if (r12 == r3) { block = 558; continue; }
            r6 = r12 - r11;
            r4 = void 0;
            r7 = r11;
            block = 1374; continue;
          case 558:
            r11 = r5[2];
            r14 = r11.default;
            r11 = globalThis;
            r11 = H.globalValue("HermesInternal");
            r13 = r11.concat;
            r12 = "' does not exist.";
            r11 = "Failed to execute 'measure' on 'Performance': The mark '";
            r23 = Reflect.apply(r13, r11, [r10, r12]);
            r12 = void 0;
            r22 = "SyntaxError";
            r24 = r12;
            r11 = Reflect.construct(r14, [r23, r22]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 619:
            r11 = r5[2];
            r14 = r11.default;
            r11 = globalThis;
            r11 = H.globalValue("HermesInternal");
            r13 = r11.concat;
            r12 = "' does not exist.";
            r11 = "Failed to execute 'measure' on 'Performance': The mark '";
            r23 = Reflect.apply(r13, r11, [r9, r12]);
            r12 = void 0;
            r22 = "SyntaxError";
            r24 = r12;
            r11 = Reflect.construct(r14, [r23, r22]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 680:
            if (!(r10 === r2)) { block = 1498; continue; }
            r11 = r9.start;
            r10 = r9.end;
            r13 = r9.duration;
            r12 = r9.detail;
            if (r11 === r2) { block = 722; continue; }
            if (r10 === r2) { block = 722; continue; }
            if (!(r13 === r2)) { block = 1467; continue; }
          case 722:
            r16 = typeof r11;
            r14 = "undefined";
            r9 = void 0;
            if (r14 === r16) { block = 968; continue; }
            r15 = "number";
            if (r15 === r16) { block = 965; continue; }
            r15 = "string";
            if (r15 === r16) { block = 869; continue; }
            r16 = r5[17];
            r15 = globalThis;
            r17 = H.globalValue("String");
            r19 = Reflect.apply(r17, r2, [r11]);
            if (typeof r16 === "function") { block = 794; continue; }
            r23 = "Trying to call a non-function";
            r16 = H.invalid(r23);
          case 794:
            r16 = r5[11];
            r9 = Reflect.apply(r16, r2, [r19]);
            if (!(r9 == r3)) { block = 968; continue; }
            r16 = r5[2];
            r18 = r16.default;
            r15 = H.globalValue("HermesInternal");
            r17 = r15.concat;
            r16 = "' does not exist.";
            r15 = "Failed to execute 'measure' on 'Performance': The mark '";
            r23 = Reflect.apply(r17, r15, [r19, r16]);
            r16 = void 0;
            r22 = "SyntaxError";
            r24 = r16;
            r15 = Reflect.construct(r18, [r23, r22]);
            r15 = H.isObject(r15) ? r15 : r16;
            throw r15;
          case 869:
            r15 = r5[17];
            if (typeof r15 === "function") { block = 891; continue; }
            r23 = "Trying to call a non-function";
            r15 = H.invalid(r23);
          case 891:
            r15 = r5[11];
            r9 = Reflect.apply(r15, r2, [r11]);
            if (!(r9 == r3)) { block = 968; continue; }
            r15 = r5[2];
            r18 = r15.default;
            r15 = globalThis;
            r15 = H.globalValue("HermesInternal");
            r17 = r15.concat;
            r16 = "' does not exist.";
            r15 = "Failed to execute 'measure' on 'Performance': The mark '";
            r23 = Reflect.apply(r17, r15, [r11, r16]);
            r16 = void 0;
            r22 = "SyntaxError";
            r24 = r16;
            r15 = Reflect.construct(r18, [r23, r22]);
            r15 = H.isObject(r15) ? r15 : r16;
            throw r15;
          case 965:
            r9 = r11;
          case 968:
            r16 = typeof r10;
            r11 = void 0;
            if (r14 === r16) { block = 1208; continue; }
            r15 = "number";
            if (r15 === r16) { block = 1205; continue; }
            r15 = "string";
            if (r15 === r16) { block = 1109; continue; }
            r16 = r5[17];
            r15 = globalThis;
            r17 = H.globalValue("String");
            r19 = Reflect.apply(r17, r2, [r10]);
            if (typeof r16 === "function") { block = 1034; continue; }
            r23 = "Trying to call a non-function";
            r16 = H.invalid(r23);
          case 1034:
            r16 = r5[11];
            r11 = Reflect.apply(r16, r2, [r19]);
            if (!(r11 == r3)) { block = 1208; continue; }
            r16 = r5[2];
            r18 = r16.default;
            r15 = H.globalValue("HermesInternal");
            r17 = r15.concat;
            r16 = "' does not exist.";
            r15 = "Failed to execute 'measure' on 'Performance': The mark '";
            r23 = Reflect.apply(r17, r15, [r19, r16]);
            r16 = void 0;
            r22 = "SyntaxError";
            r24 = r16;
            r15 = Reflect.construct(r18, [r23, r22]);
            r15 = H.isObject(r15) ? r15 : r16;
            throw r15;
          case 1109:
            r15 = r5[17];
            if (typeof r15 === "function") { block = 1131; continue; }
            r23 = "Trying to call a non-function";
            r15 = H.invalid(r23);
          case 1131:
            r15 = r5[11];
            r11 = Reflect.apply(r15, r2, [r10]);
            if (!(r11 == r3)) { block = 1208; continue; }
            r15 = r5[2];
            r18 = r15.default;
            r15 = globalThis;
            r15 = H.globalValue("HermesInternal");
            r17 = r15.concat;
            r16 = "' does not exist.";
            r15 = "Failed to execute 'measure' on 'Performance': The mark '";
            r23 = Reflect.apply(r17, r15, [r10, r16]);
            r16 = void 0;
            r22 = "SyntaxError";
            r24 = r16;
            r15 = Reflect.construct(r18, [r23, r22]);
            r15 = H.isObject(r15) ? r15 : r16;
            throw r15;
          case 1205:
            r11 = r10;
          case 1208:
            r15 = typeof r13;
            r10 = void 0;
            if (r14 === r15) { block = 1292; continue; }
            r14 = "number";
            if (r14 === r15) { block = 1289; continue; }
            r14 = globalThis;
            r15 = H.globalValue("Number");
            r16 = Reflect.apply(r15, r2, [r13]);
            r17 = H.globalValue("Number");
            r15 = r17.isFinite;
            r15 = Reflect.apply(r15, r17, [r16]);
            r10 = r16;
            if (r15) { block = 1292; continue; }
            r16 = H.globalValue("TypeError");
            r15 = void 0;
            r23 = "Failed to execute 'measure' on 'Performance': Failed to read the 'duration' property from 'PerformanceMeasureOptions': The provided double value is non-finite.";
            r24 = r15;
            r14 = Reflect.construct(r16, [r23]);
            r14 = H.isObject(r14) ? r14 : r15;
            throw r14;
          case 1289:
            r10 = r13;
          case 1292:
            if (!(r9 === r2)) { block = 1312; continue; }
            r9 = 0;
            if (r11 === r2) { block = 1312; continue; }
            r9 = 0;
            if (r10 === r2) { block = 1312; continue; }
            r9 = r11 - r10;
          case 1312:
            if (!(r10 === r2)) { block = 1342; continue; }
            if (r9 === r2) { block = 1324; continue; }
            if (!(r11 === r2)) { block = 1338; continue; }
          case 1324:
            r13 = r5[8];
            r13 = Reflect.apply(r13, r2, []);
            r10 = r13 - r9;
            block = 1342; continue;
          case 1338:
            r10 = r11 - r9;
          case 1342:
            r4 = void 0;
            r6 = r10;
            r7 = r9;
            if (r12 === r2) { block = 1374; continue; }
            r11 = r5[3];
            r11 = r11.default;
            r4 = Reflect.apply(r11, r2, [r12]);
            r6 = r10;
            r7 = r9;
          case 1374:
            r10 = r5[16];
            r10.name = r8;
            r10.startTime = r7;
            r10.duration = r6;
            r10.detail = r4;
            r9 = r5[0];
            r4 = r5[1];
            r4 = r4[7];
            r4 = Reflect.apply(r9, r2, [r4]);
            r4 = r4.PerformanceMeasure;
            r9 = void 0;
            r24 = r9;
            r23 = r10;
            r4 = Reflect.construct(r4, [r23]);
            r4 = H.isObject(r4) ? r4 : r9;
            r5 = r5[10];
            r24 = void 0;
            r23 = r8;
            r22 = r7;
            r21 = r6;
            r20 = r4;
            r5 = Reflect.apply(r5, r24, [r23, r22, r21, r20]);
            return r4;
          case 1467:
            r4 = globalThis;
            r6 = H.globalValue("TypeError");
            r5 = void 0;
            r23 = "Failed to execute 'measure' on 'Performance': If a non-empty PerformanceMeasureOptions object was passed, it must not have all of its 'start', 'duration', and 'end' properties defined";
            r24 = r5;
            r4 = Reflect.construct(r6, [r23]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 1498:
            r4 = globalThis;
            r6 = H.globalValue("TypeError");
            r5 = void 0;
            r23 = "Failed to execute 'measure' on 'Performance': If a non-empty PerformanceMeasureOptions object was passed, |end_mark| must not be passed.";
            r24 = r5;
            r4 = Reflect.construct(r6, [r23]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 1529:
            r4 = globalThis;
            r6 = H.globalValue("TypeError");
            r5 = void 0;
            r23 = "Failed to execute 'measure' on 'Performance': 1 argument required, but only 0 present.";
            r24 = r5;
            r4 = Reflect.construct(r6, [r23]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F3998 · clearMeasures
  function make3998(env) {
    return H.capture(function clearMeasures(arg1) {
      "use strict";
      const value = env[13];
      value(arg1);
      return void 0;
    }, env);
  }

  // F3999 · getEntries
  function make3999(env) {
    return H.capture(function getEntries() {
      "use strict";
      const value = env[6];
      const get_default = value.default;
      const get_getEntries = get_default.getEntries;
      const value2 = Reflect.apply(get_getEntries, get_default, []);
      const get_map = value2.map;
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[8];
      const value6 = value3(value5);
      const get_rawToPerformanceEntry = value6.rawToPerformanceEntry;
      return Reflect.apply(get_map, value2, [get_rawToPerformanceEntry]);
    }, env);
  }

  // F4000 · getEntriesByType
  function make4000(env) {
    return H.capture(function getEntriesByType(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r6 = arg1;
      r0 = null;
      if (!(r6 == r0)) {
        r3 = r1[7];
        r2 = r3.includes;
        r2 = Reflect.apply(r2, r3, [r6]);
        if (!(r2)) {
          r2 = [];
          return r2;
        }
      }
      r2 = r1[6];
      r5 = r2.default;
      r3 = r5.getEntriesByType;
      r4 = r1[0];
      r1 = r1[1];
      r2 = r1[8];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.performanceEntryTypeToRaw;
      r2 = Reflect.apply(r2, r0, [r6]);
      r3 = Reflect.apply(r3, r5, [r2]);
      r2 = r3.map;
      r1 = r1[8];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.rawToPerformanceEntry;
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F4001 · getEntriesByName
  function make4001(env) {
    return H.capture(function getEntriesByName(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r7 = arg2;
      r0 = null;
      if (!(r7 == r0)) {
        r4 = r2[7];
        r3 = r4.includes;
        r3 = Reflect.apply(r3, r4, [r7]);
        if (!(r3)) {
          r3 = [];
          return r3;
        }
      }
      r3 = r2[6];
      r6 = r3.default;
      r5 = r6.getEntriesByName;
      r1 = r7 != r0;
      r0 = void 0;
      r4 = void 0;
      if (r1) {
        r8 = r2[0];
        r3 = r2[1];
        r3 = r3[8];
        r3 = Reflect.apply(r8, r0, [r3]);
        r3 = r3.performanceEntryTypeToRaw;
        r4 = Reflect.apply(r3, r0, [r7]);
      }
      r3 = arg1;
      r4 = Reflect.apply(r5, r6, [r3, r4]);
      r3 = r4.map;
      r5 = r2[0];
      r2 = r2[1];
      r2 = r2[8];
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.rawToPerformanceEntry;
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F4002 · Performance
  function make4002(env) {
    return H.capture(function Performance() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'Performance': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make106(void 0);
};
