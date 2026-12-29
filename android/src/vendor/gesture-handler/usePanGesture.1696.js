// Metro 1696 · usePanGesture
module.exports = function(H) {
  // F1697
  function make1697(env) {
    return H.capture(function module1696(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      r4 = H.scope(env);
      r3 = metroRequire;
      r4[0] = r3;
      r6 = exports;
      r3 = dependencies;
      r4[1] = r3;
      r3 = make11762(r4);
      r4[3] = r3;
      r3 = make11763(r4);
      r4[6] = r3;
      r3 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r8, r9, [r6, r7, r5]);
      r5 = make11764(r4);
      r6.usePanGesture = r5;
      r6 = H.globalValue("Map");
      r3 = [];
      r5 = ["minDistance", "minDist"];
      r3[0] = r5;
      r5 = ["averageTouches", "avgTouches"];
      r3[1] = r5;
      r5 = void 0;
      r13 = r5;
      r12 = r3;
      r3 = Reflect.construct(r6, [r12]);
      r3 = H.isObject(r3) ? r3 : r5;
      r4[2] = r3;
      r6 = [];
      r3 = {code: "(function diffCalculator_Pnpm_usePanGestureTs1(current,previous){return{changeX:previous?current.translationX-previous.translationX:current.translationX,changeY:previous?current.translationY-previous.translationY:current.translationY};})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r1 = void 0;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make23302(r1);
      r0 = 15159965948275.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4[4] = r3;
      r6 = [];
      r3 = {code: "(function fillInDefaultValues_Pnpm_usePanGestureTs2(event){event.changeX=0;event.changeY=0;})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make23303(r1);
      r0 = 1036941275160.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4[5] = r3;
      r3 = {};
      r4[7] = r3;
      return r1;
    }, env);
  }

  // F11762 · transformOffsetProp
  function make11762(env) {
    return H.capture(function transformOffsetProp(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = arg2;
            r6 = r5[r4];
            r2 = void 0;
            if (r6 === r2) { block = 367; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (r8) { block = 294; continue; }
            r8 = env;
            r9 = r8[0];
            r8 = r8[1];
            r10 = r8[0];
            r10 = Reflect.apply(r9, r2, [r10]);
            r12 = r10.Reanimated;
            r1 = null;
            r1 = r12 == r1;
            r10 = void 0;
            if (r1) { block = 91; continue; }
            r11 = r12.isSharedValue;
            r10 = Reflect.apply(r11, r12, [r6]);
          case 91:
            if (r10) { block = 145; continue; }
            r0 = 0;
            r1 = r6 < r0;
            r12 = "End";
            if (!r1) { block = 115; continue; }
            r12 = "Start";
          case 115:
            r10 = H.globalValue("HermesInternal");
            r11 = r10.concat;
            r10 = "";
            r10 = Reflect.apply(r11, r10, [r4, r12]);
            r5[r10] = r6;
            block = 360; continue;
          case 145:
            r8 = r8[1];
            r8 = Reflect.apply(r9, r2, [r8]);
            r9 = r8.splitSingleOffset;
            r8 = r6.value;
            r9 = Reflect.apply(r9, r2, [r8]);
            r11 = r9;
            r8 = H.begin(r11);
            r9 = r11;
            step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
            r10 = r8;
            r1 = r10 === r2;
            r10 = void 0;
            if (r1) { block = 198; continue; }
            r10 = r9;
          case 198:
            r9 = void 0;
            if (r1) { block = 228; continue; }
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r12 = r8;
            r3 = r12 === r2;
            r9 = void 0;
            r1 = r3;
            if (r3) { block = 228; continue; }
            r9 = r11;
            r1 = r3;
          case 228:
            if (r1) { block = 234; continue; }
            H.close(r8, false);
          case 234:
            r8 = H.globalValue("HermesInternal");
            r12 = r8.concat;
            r8 = "Start";
            r11 = "";
            r8 = Reflect.apply(r12, r11, [r4, r8]);
            r5[r8] = r10;
            r8 = H.globalValue("HermesInternal");
            r10 = r8.concat;
            r8 = "End";
            r8 = Reflect.apply(r10, r11, [r4, r8]);
            r5[r8] = r9;
            return r2;
          case 294:
            r8 = H.globalValue("HermesInternal");
            r10 = r8.concat;
            r8 = "Start";
            r9 = "";
            r10 = Reflect.apply(r10, r9, [r4, r8]);
            r8 = r6[0];
            r5[r10] = r8;
            r7 = H.globalValue("HermesInternal");
            r8 = r7.concat;
            r7 = "End";
            r7 = Reflect.apply(r8, r9, [r4, r7]);
            r6 = r6[1];
            r5[r7] = r6;
          case 360:
            r1 = delete r5[r4];
            return r2;
          case 367:
            return r2;
        }
      }
    }, env);
  }

  // F11763 · transformPanProps
  function make11763(env) {
    return H.capture(function transformPanProps(arg1) {
      const value = env[3];
      value(arg1, "activeOffsetY");
      value(arg1, "failOffsetX");
      value(arg1, "failOffsetY");
      value(arg1, "activeOffsetX");
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_getChangeEventCalculator = value5.getChangeEventCalculator;
      const value6 = env[4];
      const value7 = get_getChangeEventCalculator(value6);
      arg1.changeEventCalculator = value7;
      const value8 = env[5];
      arg1.fillInDefaultValues = value8;
      return arg1;
    }, env);
  }

  // F11764 · usePanGesture
  function make11764(env) {
    return H.capture(function usePanGesture() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r6 = arguments[0];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = r2[7];
      }
      r4 = r2[0];
      r1 = r2[1];
      r3 = r1[1];
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.useClonedAndRemappedConfig;
      r3 = r2[2];
      r2 = r2[6];
      r3 = Reflect.apply(r5, r0, [r6, r3, r2]);
      r2 = r1[2];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.useGesture;
      r1 = r1[3];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.SingleGestureName;
      r1 = r1.Pan;
      r1 = Reflect.apply(r2, r0, [r1, r3]);
      return r1;
    }, env);
  }

  // F23302 · diffCalculator
  function make23302(env) {
    return H.capture(function diffCalculator(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r1 = arg1;
      r2 = arg2;
      r4 = r1.translationX;
      if (!(r2)) {
        r3 = r4;
      } else {
        r0 = r2.translationX;
        r3 = r4 - r0;
      }
      r0 = {changeX: null, changeY: null};
      r0.changeX = r3;
      r3 = r1.translationY;
      if (!(r2)) {
        r1 = r3;
      } else {
        r2 = r2.translationY;
        r1 = r3 - r2;
      }
      r0.changeY = r1;
      return r0;
    }, env);
  }

  // F23303 · fillInDefaultValues
  function make23303(env) {
    return H.capture(function fillInDefaultValues(arg1) {
      arg1.changeX = 0;
      arg1.changeY = 0;
      return void 0;
    }, env);
  }

  return make1697(void 0);
};
