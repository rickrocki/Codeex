// Metro 2312 · usePreviewViewport
module.exports = function(H) {
  // F2313
  function make2313(env) {
    return H.capture(function module2312(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.usePreviewViewport = make16211(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F16211 · usePreviewViewport
  function make16211(env) {
    return H.capture(function usePreviewViewport(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r6 = env;
      r5 = H.scope(env);
      r17 = arg1;
      r5[0] = r17;
      r13 = r6[2];
      r8 = r13.useState;
      r7 = "phone";
      r2 = void 0;
      r8 = Reflect.apply(r8, r2, [r7]);
      r9 = r8;
      r7 = H.begin(r9);
      r8 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r10 = r7;
      r3 = r10 === r2;
      r15 = void 0;
      if (!(r3)) {
        r15 = r8;
      }
      r5[1] = r15;
      r8 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r4 = r10 === r2;
        r8 = void 0;
        r3 = r4;
        if (!(r4)) {
          r8 = r9;
          r3 = r4;
        }
      }
      r5[2] = r8;
      if (!(r3)) {
        H.close(r7, false);
      }
      r7 = r13.useState;
      r3 = false;
      r8 = Reflect.apply(r7, r2, [r3]);
      r10 = r8;
      r7 = H.begin(r10);
      r8 = r10;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r9 = r7;
      r3 = r9 === r2;
      r9 = void 0;
      if (!(r3)) {
        r9 = r8;
      }
      r8 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r4 = r11 === r2;
        r8 = void 0;
        r3 = r4;
        if (!(r4)) {
          r8 = r10;
          r3 = r4;
        }
      }
      r5[3] = r8;
      if (!(r3)) {
        H.close(r7, false);
      }
      r7 = r6[0];
      r6 = r6[1];
      r8 = r6[1];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.useSettledMeasured;
      r0 = 0;
      r10 = Reflect.apply(r8, r2, [r0]);
      r5[4] = r10;
      r8 = r6[1];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.useSettledMeasured;
      r8 = Reflect.apply(r8, r2, [r0]);
      r5[5] = r8;
      r11 = r13.useMemo;
      r12 = r10.value;
      r10 = [];
      r10[0] = r12;
      r8 = r8.value;
      r10[1] = r8;
      r8 = make26715(r5);
      r11 = Reflect.apply(r11, r2, [r8, r10]);
      r5[6] = r11;
      r12 = r13.useEffect;
      r10 = [];
      r8 = make26716(r5);
      r8 = Reflect.apply(r12, r2, [r8, r10]);
      r8 = r6[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.viewportWidthOf;
      r8 = Reflect.apply(r8, r2, [r15]);
      r10 = r6[3];
      r10 = Reflect.apply(r7, r2, [r10]);
      r14 = r10.previewFrameOf;
      r12 = r11.width;
      r10 = r11.height;
      r10 = Reflect.apply(r14, r2, [r12, r10, r8]);
      r16 = r13.useCallback;
      r14 = [];
      r12 = make26717(r5);
      r14 = Reflect.apply(r16, r2, [r12, r14]);
      r12 = r13.useRef;
      r3 = null;
      r12 = Reflect.apply(r12, r2, [r3]);
      r5[7] = r12;
      r12 = r13.useRef;
      r12 = Reflect.apply(r12, r2, [r3]);
      r5[8] = r12;
      r18 = r13.useCallback;
      r16 = [];
      r16[0] = r15;
      r12 = r11.width;
      r16[1] = r12;
      r12 = make26718(r5);
      r12 = Reflect.apply(r18, r2, [r12, r16]);
      r16 = r13.useCallback;
      r13 = [];
      r13[0] = r17;
      r5 = make26719(r5);
      r13 = Reflect.apply(r16, r2, [r5, r13]);
      r5 = {viewport: null, frame: null, onLayout: null, onFrameLayout: null, select: null, ready: null, script: null, webStyle: null};
      r5.viewport = r15;
      r5.frame = r10;
      r5.onLayout = r14;
      r5.onFrameLayout = r13;
      r5.select = r12;
      if (r9) {
        r12 = r11.width;
        r9 = r12 > r0;
      }
      if (r9) {
        r12 = r11.height;
        r9 = r12 > r0;
      }
      r5.ready = r9;
      r6 = r6[3];
      r6 = Reflect.apply(r7, r2, [r6]);
      r7 = r6.previewViewportScript;
      r6 = r10.height;
      r6 = Reflect.apply(r7, r2, [r8, r6]);
      r5.script = r6;
      r6 = r11.width;
      if (!(r6 > r0)) {
        r6 = {flex: 1};
      } else {
        r7 = {position: "absolute", left: 0, top: 0, width: null, height: null, transform: null};
        r8 = r10.width;
        r7.width = r8;
        r8 = r10.height;
        r7.height = r8;
        r9 = {translateX: null};
        r12 = r11.width;
        r8 = r10.width;
        r8 = r12 - r8;
        r0 = 2;
        r1 = r8 / r0;
        r9.translateX = r1;
        r8 = [];
        r8[0] = r9;
        r9 = {translateY: null};
        r12 = r11.height;
        r11 = r10.height;
        r11 = r12 - r11;
        r0 = r11 / r0;
        r9.translateY = r0;
        r8[1] = r9;
        r9 = {scale: null};
        r10 = r10.scale;
        r9.scale = r10;
        r8[2] = r9;
        r7.transform = r8;
        r6 = r7;
      }
      r5.webStyle = r6;
      return r5;
    }, env);
  }

  // F26715
  function make26715(env) {
    return H.capture(function fn26715() {
      const value = {width: null, height: null};
      const value2 = env[4];
      const get_value = value2.value;
      value.width = get_value;
      const value3 = env[5];
      const get_value2 = value3.value;
      value.height = get_value2;
      return value;
    }, env);
  }

  // F26716
  function make26716(env) {
    return H.capture(function fn26716() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_loadPreviewViewport = value4.loadPreviewViewport;
      const value5 = get_loadPreviewViewport();
      const get_then = value5.then;
      const value6 = make33863(env);
      Reflect.apply(get_then, value5, [value6]);
      return void 0;
    }, env);
  }

  // F26717
  function make26717(env) {
    return H.capture(function fn26717(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r2 = r2.nativeEvent;
            r2 = r2.layout;
            r6 = r2.width;
            r4 = r2.height;
            r0 = 0;
            if (!(r6 > r0)) { block = 34; continue; }
            if (r4 > r0) { block = 38; continue; }
          case 34:
            r1 = void 0;
            return r1;
          case 38:
            r2 = env;
            r5 = r2[4];
            r3 = r5.report;
            r3 = Reflect.apply(r3, r5, [r6]);
            r3 = r2[5];
            r2 = r3.report;
            r2 = Reflect.apply(r2, r3, [r4]);
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F26718
  function make26718(env) {
    return H.capture(function fn26718(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r2 = r5[7];
      r4 = r2.current;
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = r5[1];
      }
      r3 = arg1;
      if (!(r3 === r4)) {
        r2.current = r3;
        r7 = r5[8];
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r6 = r2[2];
        r0 = void 0;
        r6 = Reflect.apply(r4, r0, [r6]);
        r6 = r6.viewportWidthOf;
        r6 = Reflect.apply(r6, r0, [r3]);
        if (!(!(r6 == r1))) {
          r8 = r5[6];
          r6 = r8.width;
        }
        r7.current = r6;
        r5 = r5[2];
        r5 = Reflect.apply(r5, r0, [r3]);
        r2 = r2[2];
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.savePreviewViewport;
        r2 = Reflect.apply(r2, r0, [r3]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26719
  function make26719(env) {
    return H.capture(function fn26719(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[8];
      r7 = r3.current;
      r1 = null;
      if (!(r7 === r1)) {
        r4 = arg1;
        r5 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.abs;
        r4 = r4.nativeEvent;
        r4 = r4.layout;
        r4 = r4.width;
        r4 = r4 - r7;
        r4 = Reflect.apply(r5, r6, [r4]);
        r0 = 1;
        if (!(r4 > r0)) {
          r3.current = r1;
          r2 = r2[0];
          r3 = r2.current;
          if (!(r3 == r1)) {
            r2 = r3.reload;
            r2 = Reflect.apply(r2, r3, []);
          }
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F33863
  function make33863(env) {
    return H.capture(function fn33863(arg1) {
      const value = env[2];
      value(arg1);
      const value2 = env[3];
      value2(true);
      return void 0;
    }, env);
  }

  return make2313(void 0);
};
