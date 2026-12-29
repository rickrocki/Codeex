// Metro 330 · elementsThatOverlapOffsets
module.exports = function(H) {
  // F331
  function make331(env) {
    return H.capture(function module330(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_elementsThatOverlapOffsets = make5108(void 0);
      scope[2] = fn_elementsThatOverlapOffsets;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.computeWindowedRenderLimits = make5110(scope);
      exports.elementsThatOverlapOffsets = fn_elementsThatOverlapOffsets;
      exports.keyExtractor = make5111(void 0);
      exports.newRangeCount = make5109(void 0);
      return void 0;
    }, env);
  }

  // F5108 · elementsThatOverlapOffsets
  function make5108(env) {
    return H.capture(function elementsThatOverlapOffsets(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = arg3;
            r15 = arguments[3];
            r8 = void 0;
            if (!(r15 === r8)) { block = 15; continue; }
            r15 = 1;
          case 15:
            r14 = arg1;
            r13 = arg2;
            r10 = r13.getItemCount;
            r9 = r13.data;
            r12 = Reflect.apply(r10, r13, [r9]);
            r9 = [];
            r10 = r14.length;
            r6 = 0;
            r8 = r6 < r10;
            r2 = 1;
            r11 = globalThis;
            r3 = 2;
            r4 = 0;
            if (!r8) { block = 226; continue; }
          case 68:
            r17 = r14[r4];
            r1 = r12 - r2;
            r5 = r4;
            r10 = 0;
            if (!(r10 <= r1)) { block = 210; continue; }
          case 88:
            r19 = H.globalValue("Math");
            r18 = r19.floor;
            r0 = r1 - r10;
            r0 = r0 / r3;
            r18 = Reflect.apply(r18, r19, [r0]);
            r20 = r10 + r18;
            r18 = r16.getCellMetricsApprox;
            r18 = Reflect.apply(r18, r16, [r20, r13]);
            r19 = r18.offset;
            r21 = r19 * r15;
            r19 = r18.offset;
            r18 = r18.length;
            r18 = r19 + r18;
            r18 = r18 * r15;
            r0 = r1;
            r19 = r10;
            if (!(r20 === r6)) { block = 169; continue; }
            if (r17 < r21) { block = 193; continue; }
          case 169:
            if (r20 === r6) { block = 177; continue; }
            if (r17 <= r21) { block = 193; continue; }
          case 177:
            if (r17 > r18) { block = 187; continue; }
            r9[r5] = r20;
            block = 210; continue;
          case 187:
            r18 = r20 + r2;
            block = 200; continue;
          case 193:
            r0 = r20 - r2;
            r18 = r19;
          case 200:
            r1 = r0;
            r10 = r18;
            if (r10 <= r1) { block = 88; continue; }
          case 210:
            r4 = r5 + r2;
            r10 = r14.length;
            if (r4 < r10) { block = 68; continue; }
          case 226:
            return r9;
        }
      }
    }, env);
  }

  // F5109 · newRangeCount
  function make5109(env) {
    return H.capture(function newRangeCount(arg1, arg2) {
      "use strict";
      const get_last = arg2.last;
      const get_first = arg2.first;
      const value = get_last - get_first;
      const value2 = value + 1;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_min = global_Math2.min;
      const get_last2 = arg2.last;
      const get_last3 = arg1.last;
      const value3 = Reflect.apply(get_min, global_Math2, [get_last2, get_last3]);
      const value4 = 1 + value3;
      const global_Math3 = H.globalValue("Math");
      const get_max2 = global_Math3.max;
      const get_first2 = arg2.first;
      const get_first3 = arg1.first;
      const value5 = Reflect.apply(get_max2, global_Math3, [get_first2, get_first3]);
      const value6 = value4 - value5;
      const value7 = Reflect.apply(get_max, global_Math, [0, value6]);
      return value2 - value7;
    }, env);
  }

  // F5110 · computeWindowedRenderLimits
  function make5110(env) {
    return H.capture(function computeWindowedRenderLimits(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r21 = arg1;
            r15 = r21.getItemCount;
            r14 = r21.data;
            r15 = Reflect.apply(r15, r21, [r14]);
            r5 = 0;
            if (r15 === r5) { block = 1064; continue; }
            r16 = arg6;
            r23 = r16.offset;
            r14 = r16.velocity;
            r17 = r16.visibleLength;
            r20 = r16.zoomScale;
            r12 = void 0;
            if (!(r20 === r12)) { block = 63; continue; }
            r20 = 1;
          case 63:
            r18 = arg3;
            r16 = globalThis;
            r22 = H.globalValue("Math");
            r19 = r22.max;
            r24 = Reflect.apply(r19, r22, [r5, r23]);
            r23 = r24 + r17;
            r4 = 1;
            r2 = r18 - r4;
            r1 = r2 * r17;
            r6 = r14 > r4;
            r28 = "after";
            r27 = r28;
            if (r6) { block = 138; continue; }
            r2 = -1;
            r6 = r14 < r2;
            r14 = "none";
            if (!r6) { block = 135; continue; }
            r14 = "before";
          case 135:
            r27 = r14;
          case 138:
            r18 = arg2;
            r19 = arg5;
            r17 = H.globalValue("Math");
            r14 = r17.max;
            r2 = 0.5;
            r2 = r2 * r1;
            r1 = r24 - r2;
            r25 = Reflect.apply(r14, r17, [r5, r1]);
            r22 = H.globalValue("Math");
            r17 = r22.max;
            r14 = r23 + r2;
            r22 = Reflect.apply(r17, r22, [r5, r14]);
            r14 = r19.getCellMetricsApprox;
            r2 = r15 - r4;
            r14 = Reflect.apply(r14, r19, [r2, r21]);
            r14 = r14.offset;
            r14 = r14 * r20;
            if (r14 < r25) { block = 1019; continue; }
            r26 = env;
            r17 = r26[2];
            r14 = [];
            r14[0] = r25;
            r14[1] = r24;
            r14[2] = r23;
            r14[3] = r22;
            r37 = void 0;
            r36 = r14;
            r35 = r21;
            r34 = r19;
            r33 = r20;
            r14 = Reflect.apply(r17, r37, [r36, r35, r34, r33]);
            r19 = r14;
            r17 = H.begin(r19);
            r14 = r19;
            step = H.next(r17); if (step) { r20 = step.value; } else { r17 = r20 = void 0; };
            r14 = r17;
            r6 = r14 === r12;
            r14 = void 0;
            if (r6) { block = 305; continue; }
            r14 = r20;
          case 305:
            r22 = void 0;
            if (r6) { block = 338; continue; }
            r20 = r19;
            step = H.next(r17); if (step) { r20 = step.value; } else { r17 = r20 = void 0; };
            r21 = r17;
            r8 = r21 === r12;
            r22 = void 0;
            r6 = r8;
            if (r8) { block = 338; continue; }
            r22 = r20;
            r6 = r8;
          case 338:
            r21 = void 0;
            if (r6) { block = 371; continue; }
            r20 = r19;
            step = H.next(r17); if (step) { r20 = step.value; } else { r17 = r20 = void 0; };
            r23 = r17;
            r8 = r23 === r12;
            r21 = void 0;
            r6 = r8;
            if (r8) { block = 371; continue; }
            r21 = r20;
            r6 = r8;
          case 371:
            r24 = void 0;
            if (r6) { block = 401; continue; }
            step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
            r20 = r17;
            r8 = r20 === r12;
            r24 = void 0;
            r6 = r8;
            if (r8) { block = 401; continue; }
            r24 = r19;
            r6 = r8;
          case 401:
            if (r6) { block = 407; continue; }
            H.close(r17, false);
          case 407:
            r6 = null;
            r8 = r14 == r6;
            r25 = 0;
            if (r8) { block = 421; continue; }
            r25 = r14;
          case 421:
            if (!(r22 == r6)) { block = 442; continue; }
            r17 = H.globalValue("Math");
            r14 = r17.max;
            r22 = Reflect.apply(r14, r17, [r5, r25]);
          case 442:
            if (!(r24 == r6)) { block = 450; continue; }
            r24 = r15 - r4;
          case 450:
            if (!(r21 == r6)) { block = 479; continue; }
            r17 = H.globalValue("Math");
            r14 = r17.min;
            r19 = r22 + r18;
            r2 = r19 - r4;
            r21 = Reflect.apply(r14, r17, [r24, r2]);
          case 479:
            r20 = arg4;
            r23 = {first: null, last: null};
            r23.first = r22;
            r23.last = r21;
            r17 = r23.last;
            r14 = r23.first;
            r14 = r17 - r14;
            r2 = r14 + r4;
            r17 = H.globalValue("Math");
            r14 = r17.max;
            r31 = H.globalValue("Math");
            r30 = r31.min;
            r29 = r23.last;
            r19 = r20.last;
            r19 = Reflect.apply(r30, r31, [r29, r19]);
            r29 = r4 + r19;
            r32 = H.globalValue("Math");
            r31 = r32.max;
            r30 = r23.first;
            r19 = r20.first;
            r19 = Reflect.apply(r31, r32, [r30, r19]);
            r1 = r29 - r19;
            r14 = Reflect.apply(r14, r17, [r5, r1]);
            r2 = r2 - r14;
            r14 = "before";
          case 607:
            r3 = r2;
            r17 = r21;
            r19 = r22;
            if (!(r19 <= r25)) { block = 627; continue; }
            if (r17 >= r24) { block = 880; continue; }
          case 627:
            r11 = r3 >= r18;
            r30 = r26[0];
            r29 = r26[1];
            r29 = r29[0];
            r29 = Reflect.apply(r30, r12, [r29]);
            r30 = r29.ReactNativeFeatureFlags;
            r29 = r30.fixVirtualizeListCollapseWindowSize;
            r29 = Reflect.apply(r29, r30, []);
            r30 = r20.first;
            r9 = r19 <= r30;
            if (r29) { block = 718; continue; }
            r8 = r9;
            if (r9) { block = 693; continue; }
            r29 = r20.last;
            r8 = r19 > r29;
          case 693:
            r29 = r20.last;
            r6 = r17 >= r29;
            if (r6) { block = 716; continue; }
            r29 = r20.first;
            r6 = r17 < r29;
          case 716:
            block = 731; continue;
          case 718:
            r29 = r20.last;
            r6 = r17 >= r29;
            r8 = r9;
          case 731:
            r9 = r19 > r25;
            if (!r9) { block = 750; continue; }
            r7 = !r11;
            if (!r11) { block = 747; continue; }
            r7 = !r8;
          case 747:
            r9 = r7;
          case 750:
            r7 = r17 < r24;
            if (!r7) { block = 769; continue; }
            r10 = !r11;
            if (!r11) { block = 766; continue; }
            r10 = !r6;
          case 766:
            r7 = r10;
          case 769:
            if (!r11) { block = 778; continue; }
            if (r9) { block = 778; continue; }
            if (!r7) { block = 880; continue; }
          case 778:
            r0 = r3;
            r29 = r19;
            if (!r9) { block = 819; continue; }
            if (!(r27 === r28)) { block = 803; continue; }
            if (!r7) { block = 803; continue; }
            r0 = r3;
            r29 = r19;
            if (r6) { block = 819; continue; }
          case 803:
            r1 = r3;
            if (!r8) { block = 813; continue; }
            r1 = r3 + r4;
          case 813:
            r29 = H.dec(r19);
            r0 = r1;
          case 819:
            r2 = r0;
            r21 = r17;
            r22 = r29;
            if (!r7) { block = 607; continue; }
            if (!(r27 === r14)) { block = 856; continue; }
            if (!r9) { block = 856; continue; }
            r2 = r0;
            r21 = r17;
            r22 = r29;
            if (r8) { block = 607; continue; }
          case 856:
            r1 = r0;
            if (!r6) { block = 866; continue; }
            r1 = r0 + r4;
          case 866:
            r21 = H.inc(r17);
            r2 = r1;
            r22 = r29;
            block = 607; continue;
          case 880:
            if (!(r17 >= r19)) { block = 920; continue; }
            if (!(r19 >= r5)) { block = 920; continue; }
            if (!(r17 < r15)) { block = 920; continue; }
            if (!(r19 >= r25)) { block = 920; continue; }
            if (!(r17 <= r24)) { block = 920; continue; }
            r14 = r23.first;
            if (!(r19 <= r14)) { block = 920; continue; }
            r14 = r23.last;
            if (r17 >= r14) { block = 1003; continue; }
          case 920:
            r21 = H.globalValue("Error");
            r22 = H.globalValue("JSON");
            r20 = r22.stringify;
            r14 = {first: null, last: null, itemCount: null, overscanFirst: null, overscanLast: null, visible: null};
            r14.first = r19;
            r14.last = r17;
            r14.itemCount = r15;
            r14.overscanFirst = r25;
            r14.overscanLast = r24;
            r14.visible = r23;
            r20 = Reflect.apply(r20, r22, [r14]);
            r14 = "Bad window calculation ";
            r36 = r14 + r20;
            r20 = void 0;
            r37 = r20;
            r14 = Reflect.construct(r21, [r36]);
            r14 = H.isObject(r14) ? r14 : r20;
            throw r14;
          case 1003:
            r14 = {first: null, last: null};
            r14.first = r19;
            r14.last = r17;
            return r14;
          case 1019:
            r14 = {first: null, last: null};
            r17 = H.globalValue("Math");
            r16 = r17.max;
            r2 = r15 - r4;
            r2 = r2 - r18;
            r16 = Reflect.apply(r16, r17, [r5, r2]);
            r14.first = r16;
            r4 = r15 - r4;
            r14.last = r4;
            return r14;
          case 1064:
            r14 = {first: 0, last: -1};
            return r14;
        }
      }
    }, env);
  }

  // F5111 · keyExtractor
  function make5111(env) {
    return H.capture(function keyExtractor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!(typeof r2 === "object")) { block = 31; continue; }
            r0 = null;
            r1 = r2 == r0;
            r3 = void 0;
            if (r1) { block = 27; continue; }
            r3 = r2.key;
          case 27:
            if (!(r3 == r0)) { block = 86; continue; }
          case 31:
            if (!(typeof r2 === "object")) { block = 59; continue; }
            r0 = null;
            r1 = r2 == r0;
            r3 = void 0;
            if (r1) { block = 55; continue; }
            r3 = r2.id;
          case 55:
            if (!(r3 == r0)) { block = 79; continue; }
          case 59:
            r4 = arg2;
            r3 = globalThis;
            r3 = H.globalValue("String");
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r4]);
            return r3;
          case 79:
            r3 = r2.id;
            return r3;
          case 86:
            r2 = r2.key;
            return r2;
        }
      }
    }, env);
  }

  return make331(void 0);
};
