// Metro 2681 · liveRowRange
module.exports = function(H) {
  // F2682
  function make2682(env) {
    return H.capture(function module2681(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.liveRowRange = make17936(void 0);
      exports.locateRow = make17937(void 0);
      return void 0;
    }, env);
  }

  // F17936 · liveRowRange
  function make17936(env) {
    return H.capture(function liveRowRange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = arg1;
            r13 = {start: 0, end: 0};
            if (r14) { block = 18; continue; }
            return r13;
          case 18:
            r21 = r14.offsetY;
            r22 = r14.viewportHeight;
            r19 = r14.heights;
            r18 = globalThis;
            r16 = H.globalValue("Array");
            r15 = r16.isArray;
            r15 = Reflect.apply(r15, r16, [r19]);
            if (!r15) { block = 566; continue; }
            r15 = r19.length;
            r9 = 0;
            if (r15 === r9) { block = 566; continue; }
            r16 = H.globalValue("Number");
            r15 = r16.isFinite;
            r15 = Reflect.apply(r15, r16, [r21]);
            if (!r15) { block = 564; continue; }
            if (r21 < r9) { block = 564; continue; }
            r16 = H.globalValue("Number");
            r15 = r16.isFinite;
            r15 = Reflect.apply(r15, r16, [r22]);
            if (!r15) { block = 562; continue; }
            if (r22 <= r9) { block = 562; continue; }
            r20 = r14.aheadScreens;
            r16 = H.globalValue("Number");
            r15 = r16.isFinite;
            r16 = Reflect.apply(r15, r16, [r20]);
            r11 = 1;
            r15 = r11;
            if (!r16) { block = 180; continue; }
            r17 = H.globalValue("Math");
            r16 = r17.max;
            r15 = Reflect.apply(r16, r17, [r9, r20]);
          case 180:
            r16 = r14.totalHeight;
            if (!(typeof r16 === "number")) { block = 216; continue; }
            r17 = H.globalValue("Number");
            r14 = r17.isFinite;
            r14 = Reflect.apply(r14, r17, [r16]);
            r20 = r16;
            if (r14) { block = 296; continue; }
          case 216:
            r14 = r19.length;
            r12 = r9 < r14;
            r3 = 0;
            r16 = 0;
            r20 = 0;
            if (!r12) { block = 296; continue; }
          case 234:
            r23 = r19[r3];
            r17 = H.globalValue("Number");
            r14 = r17.isFinite;
            r24 = Reflect.apply(r14, r17, [r23]);
            r10 = r3;
            r14 = r16;
            r17 = r14;
            if (!r24) { block = 277; continue; }
            r17 = r14;
            if (!(r23 > r9)) { block = 277; continue; }
            r17 = r14 + r23;
          case 277:
            r3 = r10 + r11;
            r14 = r19.length;
            r16 = r17;
            r20 = r16;
            if (r3 < r14) { block = 234; continue; }
          case 296:
            if (r20 <= r9) { block = 560; continue; }
            r17 = H.globalValue("Math");
            r16 = r17.min;
            r24 = H.globalValue("Math");
            r23 = r24.max;
            r14 = r20 - r22;
            r14 = Reflect.apply(r23, r24, [r9, r14]);
            r14 = Reflect.apply(r16, r17, [r21, r14]);
            r21 = r15 * r22;
            r17 = H.globalValue("Math");
            r16 = r17.max;
            r15 = r14 - r21;
            r17 = Reflect.apply(r16, r17, [r9, r15]);
            r16 = H.globalValue("Math");
            r15 = r16.min;
            r14 = r14 + r22;
            r14 = r14 + r21;
            r16 = Reflect.apply(r15, r16, [r20, r14]);
            r14 = r19.length;
            r12 = r9 < r14;
            r6 = -1;
            r4 = 0;
            r5 = 0;
            r15 = 0;
            r3 = 0;
            r10 = r6;
            if (!r12) { block = 538; continue; }
          case 420:
            r21 = r19[r4];
            r20 = H.globalValue("Number");
            r14 = r20.isFinite;
            r22 = Reflect.apply(r14, r20, [r21]);
            r8 = r4;
            r0 = r5;
            r7 = r6;
            r14 = r15;
            r20 = 0;
            if (!r22) { block = 469; continue; }
            r12 = r21 > r9;
            r20 = 0;
            if (!r12) { block = 469; continue; }
            r20 = r21;
          case 469:
            r20 = r14 + r20;
            r1 = r0;
            r2 = r7;
            if (r20 <= r17) { block = 510; continue; }
            r1 = r0;
            r2 = r7;
            if (r14 >= r16) { block = 510; continue; }
            r0 = r7;
            if (!(r7 < r9)) { block = 503; continue; }
            r0 = r8;
          case 503:
            r1 = r8 + r11;
            r2 = r0;
          case 510:
            r4 = r8 + r11;
            r14 = r19.length;
            r5 = r1;
            r6 = r2;
            r15 = r20;
            r3 = r5;
            r10 = r6;
            if (r4 < r14) { block = 420; continue; }
          case 538:
            if (r10 < r9) { block = 558; continue; }
            r14 = {start: null, end: null};
            r14.start = r10;
            r14.end = r3;
            return r14;
          case 558:
            return r13;
          case 560:
            return r13;
          case 562:
            return r13;
          case 564:
            return r13;
          case 566:
            return r13;
        }
      }
    }, env);
  }

  // F17937 · locateRow
  function make17937(env) {
    return H.capture(function locateRow(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r9 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r5 = Reflect.apply(r5, r6, [r8]);
            if (!r5) { block = 234; continue; }
            r5 = r8.length;
            r0 = 0;
            if (r5 === r0) { block = 234; continue; }
            r12 = arg3;
            r10 = H.globalValue("Math");
            r7 = r10.min;
            r11 = H.globalValue("Math");
            r6 = r11.max;
            r13 = H.globalValue("Number");
            r5 = r13.isFinite;
            r13 = Reflect.apply(r5, r13, [r12]);
            r5 = 0;
            if (!r13) { block = 90; continue; }
            r5 = r12;
          case 90:
            r12 = arg2;
            r6 = Reflect.apply(r6, r11, [r0, r5]);
            r11 = H.globalValue("Math");
            r5 = r11.max;
            r5 = Reflect.apply(r5, r11, [r0, r12]);
            r7 = Reflect.apply(r7, r10, [r6, r5]);
            r5 = r8.length;
            r2 = 1;
            r1 = r5 - r2;
            r3 = 2;
            r5 = 0;
            r6 = 0;
            if (!(r6 < r1)) { block = 210; continue; }
          case 145:
            r11 = H.globalValue("Math");
            r10 = r11.floor;
            r12 = r5 + r1;
            r12 = r12 + r2;
            r0 = r12 / r3;
            r12 = Reflect.apply(r10, r11, [r0]);
            r13 = r8[r12];
            r0 = r1;
            r11 = r5;
            r10 = r12;
            if (r13 <= r7) { block = 197; continue; }
            r0 = r12 - r2;
            r10 = r11;
          case 197:
            r1 = r0;
            r5 = r10;
            r6 = r5;
            if (r6 < r1) { block = 145; continue; }
          case 210:
            r5 = {index: null, within: null};
            r5.index = r6;
            r6 = r8[r6];
            r6 = r7 - r6;
            r5.within = r6;
            return r5;
          case 234:
            r5 = {index: -1, within: 0};
            return r5;
        }
      }
    }, env);
  }

  return make2682(void 0);
};
