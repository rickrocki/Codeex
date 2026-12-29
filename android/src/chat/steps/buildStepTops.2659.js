// Metro 2659 · buildStepTops
module.exports = function(H) {
  // F2660
  function make2660(env) {
    return H.capture(function module2659(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = H.scope(env);
      r5 = exports;
      r6 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r5, r7, r6]);
      r2 = void 0;
      r5.STEP_ROW_GAP = r2;
      r5.STEP_ROW_HEIGHT = r2;
      r5.STEP_WINDOW_LIMIT = r2;
      r5.STEP_WINDOW_OVERSCAN = r2;
      r6 = make17825(r4);
      r5.buildStepTops = r6;
      r6 = make17824(r4);
      r5.estimateStepRowHeight = r6;
      r5.visibleStepRange = r2;
      r0 = 24;
      r5.STEP_ROW_HEIGHT = r0;
      r4[0] = r0;
      r0 = 6;
      r5.STEP_ROW_GAP = r0;
      r4[1] = r0;
      r0 = 40;
      r5.STEP_WINDOW_LIMIT = r0;
      r0 = 12;
      r5.STEP_WINDOW_OVERSCAN = r0;
      r6 = [];
      r4 = {code: "(function visibleStepRange_stepWindowTs1(tops,totalBody,cap,offset,overscan=STEP_WINDOW_OVERSCAN){let[STEP_WINDOW_OVERSCAN]=this.__closure;const n=tops.length-1;if(n<=0)return{start:0,end:0};const maxOffset=Math.max(0,totalBody-cap);const clamped=offset<0?0:offset>maxOffset?maxOffset:offset;const viewTop=maxOffset-clamped;const viewBottom=viewTop+cap;let lo=0;let hi=n-1;let start=n-1;while(lo<=hi){const mid=Math.floor((lo+hi)/2);if(tops[mid+1]>viewTop){start=mid;hi=mid-1;}else{lo=mid+1;}}lo=0;hi=n;let end=n;while(lo<hi){const mid=Math.floor((lo+hi)/2);if(tops[mid]>=viewBottom){end=mid;hi=mid;}else{lo=mid+1;}}if(end<=start)end=Math.min(n,start+1);const start2=Math.max(0,start-overscan);const end2=Math.min(n,end+overscan);return{start:start2,end:end2<=start2?Math.min(n,start2+1):end2};})"};
      r6[0] = r4;
      r6[1] = r0;
      r4 = H.scope(env);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make28274(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 1827032558168.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.visibleStepRange = r4;
      return r2;
    }, env);
  }

  // F17824 · estimateStepRowHeight
  function make17824(env) {
    return H.capture(function estimateStepRowHeight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arguments[1];
      r3 = void 0;
      if (!(!(r5 === r3))) {
        r5 = false;
      }
      r6 = env;
      r7 = arg1;
      r3 = r6[0];
      r0 = 0;
      r6 = 0;
      if (r7) {
        r8 = globalThis;
        r10 = H.globalValue("Array");
        r9 = r10.isArray;
        r8 = r7.subSteps;
        r8 = Reflect.apply(r9, r10, [r8]);
        r6 = 0;
        if (r8) {
          r7 = r7.subSteps;
          r6 = r7.length;
        }
      }
      r4 = r3;
      if (!(!(r6 > r0))) {
        r0 = 18;
        r2 = r6 * r0;
        r0 = 1;
        r1 = r6 - r0;
        r0 = 6;
        r1 = r1 * r0;
        r0 = 4;
        r0 = r0 + r2;
        r0 = r0 + r1;
        r4 = r3 + r0;
      }
      r3 = r4;
      if (r5) {
        r0 = 18;
        r3 = r4 + r0;
      }
      return r3;
    }, env);
  }

  // F17825 · buildStepTops
  function make17825(env) {
    return H.capture(function buildStepTops(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arguments[1];
            r3 = void 0;
            if (!(r7 === r3)) { block = 16; continue; }
            r4 = env;
            r7 = r4[1];
          case 16:
            r6 = arg1;
            r4 = globalThis;
            r8 = H.globalValue("Array");
            r4 = r6.length;
            r2 = 1;
            r9 = r4 + r2;
            r5 = void 0;
            r10 = r5;
            r4 = Reflect.construct(r8, [r9]);
            r4 = H.isObject(r4) ? r4 : r5;
            r0 = 0;
            r4[r0] = r0;
            r5 = r6.length;
            r3 = r0 < r5;
            if (!r3) { block = 108; continue; }
          case 72:
            r1 = r0 + r2;
            r8 = r4[r0];
            r5 = r6[r0];
            r5 = r8 + r5;
            r5 = r5 + r7;
            r4[r1] = r5;
            r5 = r6.length;
            r0 = r1;
            if (r0 < r5) { block = 72; continue; }
          case 108:
            return r4;
        }
      }
    }, env);
  }

  // F28274 · visibleStepRange
  function make28274(env) {
    return H.capture(function visibleStepRange(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arguments[4];
            r7 = void 0;
            if (!(r13 === r7)) { block = 16; continue; }
            r8 = env;
            r13 = r8[0];
          case 16:
            r16 = arg1;
            r8 = r16.length;
            r2 = 1;
            r5 = r8 - r2;
            r4 = 0;
            if (r5 <= r4) { block = 391; continue; }
            r9 = arg2;
            r8 = arg3;
            r12 = arg4;
            r11 = globalThis;
            r14 = H.globalValue("Math");
            r10 = r14.max;
            r9 = r9 - r8;
            r10 = Reflect.apply(r10, r14, [r4, r9]);
            r7 = r12 < r4;
            r9 = 0;
            if (r7) { block = 91; continue; }
            if (!(r12 > r10)) { block = 88; continue; }
            r12 = r10;
          case 88:
            r9 = r12;
          case 91:
            r12 = r10 - r9;
            r15 = r12 + r8;
            r10 = r5 - r2;
            r3 = 2;
            r1 = r10;
            r8 = 0;
            r9 = r1;
            if (!(r4 <= r9)) { block = 195; continue; }
          case 118:
            r17 = H.globalValue("Math");
            r14 = r17.floor;
            r18 = r8 + r1;
            r0 = r18 / r3;
            r19 = Reflect.apply(r14, r17, [r0]);
            r14 = r19 + r2;
            r14 = r16[r14];
            r17 = r10;
            r0 = r1;
            r18 = r8;
            if (r14 > r12) { block = 169; continue; }
            r14 = r19 + r2;
            block = 179; continue;
          case 169:
            r0 = r19 - r2;
            r17 = r19;
            r14 = r18;
          case 179:
            r10 = r17;
            r1 = r0;
            r8 = r14;
            r9 = r10;
            if (r8 <= r1) { block = 118; continue; }
          case 195:
            r14 = r5;
            r12 = r14;
            r10 = 0;
            r8 = r12;
            if (!(r10 < r8)) { block = 283; continue; }
          case 210:
            r18 = H.globalValue("Math");
            r17 = r18.floor;
            r19 = r10 + r12;
            r1 = r19 / r3;
            r20 = Reflect.apply(r17, r18, [r1]);
            r23 = r16[r20];
            r22 = r14;
            r21 = r12;
            r18 = r10;
            r19 = r20;
            r17 = r19;
            if (r23 >= r15) { block = 267; continue; }
            r18 = r20 + r2;
            r19 = r22;
            r17 = r21;
          case 267:
            r14 = r19;
            r12 = r17;
            r10 = r18;
            r8 = r14;
            if (r10 < r12) { block = 210; continue; }
          case 283:
            if (!(r8 <= r9)) { block = 308; continue; }
            r14 = H.globalValue("Math");
            r12 = r14.min;
            r10 = r9 + r2;
            r8 = Reflect.apply(r12, r14, [r5, r10]);
          case 308:
            r12 = H.globalValue("Math");
            r10 = r12.max;
            r9 = r9 - r13;
            r10 = Reflect.apply(r10, r12, [r4, r9]);
            r12 = H.globalValue("Math");
            r9 = r12.min;
            r8 = r8 + r13;
            r9 = Reflect.apply(r9, r12, [r5, r8]);
            r8 = {start: null, end: null};
            r8.start = r10;
            if (!(r9 <= r10)) { block = 385; continue; }
            r12 = H.globalValue("Math");
            r11 = r12.min;
            r10 = r10 + r2;
            r9 = Reflect.apply(r11, r12, [r5, r10]);
          case 385:
            r8.end = r9;
            return r8;
          case 391:
            r8 = {start: 0, end: 0};
            return r8;
        }
      }
    }, env);
  }

  return make2660(void 0);
};
