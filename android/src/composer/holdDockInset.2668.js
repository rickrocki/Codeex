// Metro 2668 · holdDockInset
module.exports = function(H) {
  // F2669
  function make2669(env) {
    return H.capture(function module2668(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r8 = exports;
      r5 = void 0;
      r7 = make17869(r5);
      r9 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = "__esModule";
      r9 = {value: true};
      r9 = Reflect.apply(r11, r12, [r8, r10, r9]);
      r8.DOCK_DEAD_BAND_DP = r5;
      r8.HARMONY_DOCK_BOTTOM_INSET = r5;
      r8.IOS_DOCK_BOTTOM_INSET = r5;
      r8.dockBottomInset = r5;
      r8.holdDockInset = r7;
      r8.settleDockValue = r5;
      r8.snapToPixel = r5;
      r0 = 1;
      r8.DOCK_DEAD_BAND_DP = r0;
      r1 = 20;
      r8.HARMONY_DOCK_BOTTOM_INSET = r1;
      r3 = 6;
      r8.IOS_DOCK_BOTTOM_INSET = r3;
      r11 = [];
      r9 = {code: "(function snapToPixel_dockGeometryTs1(value,pixelRatio){if(!Number.isFinite(value))return value;if(!Number.isFinite(pixelRatio)||pixelRatio<=0)return value;return Math.round(value*pixelRatio)/pixelRatio;})"};
      r11[0] = r9;
      r10 = r11;
      r9 = H.begin(r10);
      step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
      r10 = r9;
      r4 = r10 === r5;
      r10 = void 0;
      if (!(r4)) {
        r10 = r11;
      }
      if (!(r4)) {
        H.close(r9, false);
      }
      r9 = make28306(r5);
      r2 = 7638559226234.0;
      r9.__workletHash = r2;
      r9.__initData = r10;
      r8.snapToPixel = r9;
      r10 = [];
      r11 = {code: "(function settleDockValue_dockGeometryTs2(next,previous,pixelRatio){let[snapToPixel,DOCK_DEAD_BAND_DP]=this.__closure;const snapped=snapToPixel(next,pixelRatio);if(!Number.isFinite(snapped))return previous;if(!Number.isFinite(previous))return snapped;if(Math.abs(snapped-previous)<DOCK_DEAD_BAND_DP)return previous;return snapped;})"};
      r10[0] = r11;
      r10[1] = r9;
      r10[2] = r0;
      r9 = H.scope(env);
      r9[0] = r5;
      r9[1] = r5;
      r14 = r10;
      r11 = H.begin(r14);
      r10 = r14;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r4 = r10 === r5;
      r10 = void 0;
      if (!(r4)) {
        r10 = r12;
      }
      r13 = void 0;
      if (!(r4)) {
        r12 = r14;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r15 = r11;
        r6 = r15 === r5;
        r13 = void 0;
        r4 = r6;
        if (!(r6)) {
          r13 = r12;
          r4 = r6;
        }
      }
      r9[0] = r13;
      r12 = void 0;
      if (!(r4)) {
        step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
        r15 = r11;
        r6 = r15 === r5;
        r12 = void 0;
        r4 = r6;
        if (!(r6)) {
          r12 = r14;
          r4 = r6;
        }
      }
      r9[1] = r12;
      if (!(r4)) {
        H.close(r11, false);
      }
      r9 = make28307(r9);
      r11 = [];
      r11[0] = r13;
      r11[1] = r12;
      r9.__closure = r11;
      r0 = 5761219124573.0;
      r9.__workletHash = r0;
      r9.__initData = r10;
      r8.settleDockValue = r9;
      r9 = [];
      r10 = {code: "(function dockBottomInset_dockGeometryTs3(platform,raw,held){let[IOS_DOCK_BOTTOM_INSET,holdDockInset,HARMONY_DOCK_BOTTOM_INSET]=this.__closure;if(platform==='ios')return IOS_DOCK_BOTTOM_INSET;const value=holdDockInset(raw,held);if(platform==='harmony')return Math.min(value,HARMONY_DOCK_BOTTOM_INSET);return value;})"};
      r9[0] = r10;
      r9[1] = r3;
      r9[2] = r7;
      r9[3] = r1;
      r7 = H.scope(env);
      r7[0] = r5;
      r7[1] = r5;
      r7[2] = r5;
      r14 = r9;
      r10 = H.begin(r14);
      r9 = r14;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r4 = r9 === r5;
      r9 = void 0;
      if (!(r4)) {
        r9 = r11;
      }
      r13 = void 0;
      if (!(r4)) {
        r11 = r14;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r6 = r12 === r5;
        r13 = void 0;
        r4 = r6;
        if (!(r6)) {
          r13 = r11;
          r4 = r6;
        }
      }
      r7[0] = r13;
      r12 = void 0;
      if (!(r4)) {
        r11 = r14;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r15 = r10;
        r6 = r15 === r5;
        r12 = void 0;
        r4 = r6;
        if (!(r6)) {
          r12 = r11;
          r4 = r6;
        }
      }
      r7[1] = r12;
      r11 = void 0;
      if (!(r4)) {
        step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
        r15 = r10;
        r6 = r15 === r5;
        r11 = void 0;
        r4 = r6;
        if (!(r6)) {
          r11 = r14;
          r4 = r6;
        }
      }
      r7[2] = r11;
      if (!(r4)) {
        H.close(r10, false);
      }
      r7 = make28308(r7);
      r10 = [];
      r10[0] = r13;
      r10[1] = r12;
      r10[2] = r11;
      r7.__closure = r10;
      r1 = 8422543481301.0;
      r7.__workletHash = r1;
      r7.__initData = r9;
      r8.dockBottomInset = r7;
      return r5;
    }, env);
  }

  // F17869 · holdDockInset
  function make17869(env) {
    return H.capture(function holdDockInset(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = globalThis;
            r4 = H.globalValue("Number");
            r3 = r4.isFinite;
            r3 = Reflect.apply(r3, r4, [r1]);
            if (!r3) { block = 30; continue; }
            r0 = 0;
            if (r1 > r0) { block = 69; continue; }
          case 30:
            r3 = arg2;
            r4 = H.globalValue("Number");
            r2 = r4.isFinite;
            r4 = Reflect.apply(r2, r4, [r3]);
            r2 = r1;
            if (!r4) { block = 67; continue; }
            r0 = 0;
            r2 = r1;
            if (!(r3 > r0)) { block = 67; continue; }
            r2 = r3;
          case 67:
            return r2;
          case 69:
            return r1;
        }
      }
    }, env);
  }

  // F28306 · snapToPixel
  function make28306(env) {
    return H.capture(function snapToPixel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.isFinite;
      r3 = Reflect.apply(r3, r4, [r1]);
      if (!(r3)) {
        return r1;
      }
      r3 = arg2;
      r5 = H.globalValue("Number");
      r4 = r5.isFinite;
      r4 = Reflect.apply(r4, r5, [r3]);
      if (r4) {
        r0 = 0;
        if (!(r3 <= r0)) {
          r5 = H.globalValue("Math");
          r4 = r5.round;
          r2 = r1 * r3;
          r2 = Reflect.apply(r4, r5, [r2]);
          r2 = r2 / r3;
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F28307 · settleDockValue
  function make28307(env) {
    return H.capture(function settleDockValue(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = arg2;
      r5 = r3[0];
      r0 = void 0;
      r4 = arg3;
      r2 = arg1;
      r2 = Reflect.apply(r5, r0, [r2, r4]);
      r4 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isFinite;
      r5 = Reflect.apply(r5, r6, [r2]);
      if (!(r5)) {
        return r1;
      }
      r6 = H.globalValue("Number");
      r5 = r6.isFinite;
      r5 = Reflect.apply(r5, r6, [r1]);
      if (!(r5)) {
        return r2;
      }
      r6 = H.globalValue("Math");
      r5 = r6.abs;
      r4 = r2 - r1;
      r4 = Reflect.apply(r5, r6, [r4]);
      r3 = r3[1];
      if (!(r4 < r3)) {
        return r2;
      }
      return r1;
    }, env);
  }

  // F28308 · dockBottomInset
  function make28308(env) {
    return H.capture(function dockBottomInset(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = arg1;
      r2 = "ios";
      if (!(r3 === r2)) {
        r5 = arg2;
        r4 = arg3;
        r2 = r1[1];
        r0 = void 0;
        r5 = Reflect.apply(r2, r0, [r5, r4]);
        r2 = "harmony";
        if (!(r3 === r2)) {
          return r5;
        }
        r2 = globalThis;
        r4 = H.globalValue("Math");
        r3 = r4.min;
        r2 = r1[2];
        r2 = Reflect.apply(r3, r4, [r5, r2]);
        return r2;
      }
      r1 = r1[0];
      return r1;
    }, env);
  }

  return make2669(void 0);
};
