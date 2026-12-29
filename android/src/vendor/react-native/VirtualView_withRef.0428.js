// Metro 428 · VirtualView_withRef
module.exports = function(H) {
  // F429
  function make429(env) {
    return H.capture(function module428(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.scope(env);
            r9 = metroRequire;
            r2[0] = r9;
            r3 = exports;
            r8 = dependencies;
            r2[1] = r8;
            r0 = void 0;
            r4 = make5447(r0);
            r2[9] = r4;
            r4 = globalThis;
            r7 = H.globalValue("Object");
            r6 = r7.defineProperty;
            r5 = "__esModule";
            r4 = {value: true};
            r4 = Reflect.apply(r6, r7, [r3, r5, r4]);
            r3._logs = r0;
            r4 = make5448(r2);
            r3.createHiddenVirtualView = r4;
            r3.default = r0;
            r4 = r8[0];
            r6 = Reflect.apply(r9, r0, [r4]);
            r5 = r6.default;
            r4 = r8[1];
            r4 = Reflect.apply(r9, r0, [r4]);
            r7 = Reflect.apply(r5, r6, [r4]);
            r4 = r8[0];
            r6 = Reflect.apply(r9, r0, [r4]);
            r5 = r6.default;
            r4 = r8[2];
            r4 = Reflect.apply(r9, r0, [r4]);
            r4 = Reflect.apply(r5, r6, [r4]);
            r2[2] = r4;
            r4 = r8[0];
            r6 = Reflect.apply(r9, r0, [r4]);
            r5 = r6.default;
            r4 = r8[3];
            r4 = Reflect.apply(r9, r0, [r4]);
            r6 = Reflect.apply(r5, r6, [r4]);
            r4 = r8[0];
            r10 = Reflect.apply(r9, r0, [r4]);
            r5 = r10.default;
            r4 = r8[4];
            r4 = Reflect.apply(r9, r0, [r4]);
            r4 = Reflect.apply(r5, r10, [r4]);
            r5 = r8[0];
            r11 = Reflect.apply(r9, r0, [r5]);
            r10 = r11.default;
            r5 = r8[5];
            r5 = Reflect.apply(r9, r0, [r5]);
            r5 = Reflect.apply(r10, r11, [r5]);
            r2[3] = r5;
            r5 = r8[6];
            r11 = Reflect.apply(r9, r0, [r5]);
            r10 = r11.default;
            r5 = r8[7];
            r5 = Reflect.apply(r9, r0, [r5]);
            r5 = Reflect.apply(r10, r11, [r5]);
            r2[4] = r5;
            r2[5] = r5;
            r8 = r8[8];
            r8 = Reflect.apply(r9, r0, [r8]);
            r2[6] = r8;
            r10 = r7.default;
            r9 = r10.hasViewManagerConfig;
            r8 = "VirtualView";
            r8 = Reflect.apply(r9, r10, [r8]);
            if (!r8) { block = 338; continue; }
            r9 = r7.default;
            r8 = r9.hasViewManagerConfig;
            r7 = "VirtualViewExperimental";
            r7 = Reflect.apply(r8, r9, [r7]);
            if (r7) { block = 338; continue; }
            r4 = r4.default;
            block = 343; continue;
          case 338:
            r4 = r6.default;
          case 343:
            r2[7] = r4;
            r1 = null;
            r2[8] = r1;
            r2 = H.scope(r2);
            r2[0] = r1;
            r1 = false;
            r2[1] = r1;
            r4 = r5.forwardRef;
            r2 = make19896(r2);
            r2 = Reflect.apply(r4, r5, [r2]);
            r3.default = r2;
            r2 = {};
            r3._logs = r2;
            return r0;
        }
      }
    }, env);
  }

  // F5447 · defaultHiddenStyle
  function make5447(env) {
    return H.capture(function defaultHiddenStyle(arg1) {
      const value = {minHeight: null, minWidth: null};
      const get_height = arg1.height;
      value.minHeight = get_height;
      const get_width = arg1.width;
      value.minWidth = get_width;
      return value;
    }, env);
  }

  // F5448 · createHiddenVirtualView
  function make5448(env) {
    return H.capture(function createHiddenVirtualView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = {};
      }
      r2 = env;
      r1 = H.scope(env);
      r1[0] = r3;
      r0 = r2[8];
      r0 = r3 !== r0;
      r1[1] = r0;
      r3 = r2[5];
      r2 = r3.forwardRef;
      r1 = make19896(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F19896 · VirtualView_withRef
  function make19896(env) {
    return H.capture(function VirtualView_withRef(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r9 = env.p;
      r3 = arg1;
      r7 = r3.children;
      r4 = r3.hiddenStyle;
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = r9[9];
      }
      r14 = env;
      r6 = H.scope(r9);
      r6[0] = r4;
      r11 = r3.nativeID;
      r12 = r3.style;
      r4 = r3.onModeChange;
      r6[1] = r4;
      r8 = r3.removeClippedSubviews;
      r6[2] = r1;
      r6[3] = r1;
      r6[4] = r1;
      r3 = r9[4];
      r4 = r3.useState;
      r3 = r14[0];
      r4 = Reflect.apply(r4, r1, [r3]);
      r5 = r4;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r10 = r3;
      r0 = r10 === r1;
      r13 = void 0;
      if (!(r0)) {
        r13 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r10 = r3;
        r2 = r10 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r5;
          r0 = r2;
        }
      }
      r6[2] = r4;
      if (!(r0)) {
        H.close(r3, false);
      }
      r10 = arg2;
      r0 = r9[8];
      r0 = r13 !== r0;
      r6[3] = r0;
      r4 = r9[0];
      r3 = r9[1];
      r3 = r3[9];
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.useVirtualViewLogging;
      r3 = Reflect.apply(r3, r1, [r0, r11]);
      r6[4] = r3;
      r3 = r9[6];
      r5 = r3.jsx;
      r4 = r9[7];
      r3 = {initialHidden: null, nativeID: null, ref: null, removeClippedSubviews: null, renderState: null, style: null, onModeChange: null, children: null};
      r2 = r14[1];
      r3.initialHidden = r2;
      r3.nativeID = r11;
      r3.ref = r10;
      r3.removeClippedSubviews = r8;
      r8 = globalThis;
      r10 = H.globalValue("VirtualViewRenderState");
      if (!(r0)) {
        r8 = r10.Rendered;
      } else {
        r8 = r10.None;
      }
      r3.renderState = r8;
      r8 = r12;
      if (r0) {
        r10 = r9[2];
        r11 = r10.default;
        r10 = r11.compose;
        r9 = r9[3];
        r9 = r9.default;
        r9 = Reflect.apply(r9, r1, [r13]);
        r8 = Reflect.apply(r10, r11, [r12, r9]);
      }
      r6 = make30577(r6);
      r3.style = r8;
      r3.onModeChange = r6;
      r6 = null;
      if (!(r0)) {
        r6 = r7;
      }
      r3.children = r6;
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F30577 · handleModeChange
  function make30577(env) {
    return H.capture(function handleModeChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = H.scope(env);
            r3 = arg1;
            r6[0] = r3;
            r5 = env.p;
            r7 = r5[3];
            r9 = r7.default;
            r7 = globalThis;
            r11 = H.globalValue("VirtualViewMode");
            r10 = r11.cast;
            r8 = r3.nativeEvent;
            r8 = r8.mode;
            r8 = Reflect.apply(r10, r11, [r8]);
            r0 = void 0;
            r9 = Reflect.apply(r9, r0, [r8]);
            r11 = {mode: null, renderState: null, target: null, targetRect: null, thresholdRect: null};
            r11.mode = r9;
            r1 = r4[3];
            r10 = H.globalValue("VirtualViewRenderState");
            if (r1) { block = 98; continue; }
            r8 = r10.Rendered;
            block = 104; continue;
          case 98:
            r8 = r10.None;
          case 104:
            r11.renderState = r8;
            r8 = r3.currentTarget;
            r11.target = r8;
            r8 = r3.nativeEvent;
            r8 = r8.targetRect;
            r11.targetRect = r8;
            r3 = r3.nativeEvent;
            r3 = r3.thresholdRect;
            r11.thresholdRect = r3;
            r3 = r4[4];
            r8 = r3.current;
            r1 = null;
            if (r8 == r1) { block = 176; continue; }
            r3 = r8.logModeChange;
            r3 = Reflect.apply(r3, r8, [r11]);
          case 176:
            r10 = r4[1];
            r2 = r10 == r1;
            r3 = null;
            if (r2) { block = 201; continue; }
            r8 = r10.bind;
            r3 = Reflect.apply(r8, r10, [r1, r11]);
          case 201:
            r6[1] = r3;
            r8 = H.globalValue("VirtualViewMode");
            r8 = r8.Visible;
            if (r9 === r8) { block = 324; continue; }
            r8 = H.globalValue("VirtualViewMode");
            r8 = r8.Prerender;
            if (r9 === r8) { block = 302; continue; }
            r8 = H.globalValue("VirtualViewMode");
            r8 = r8.Hidden;
            if (r9 === r8) { block = 280; continue; }
            r8 = H.globalValue("Error");
            r7 = "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: ";
            r7 = r7 + r9;
            r7 = Reflect.apply(r8, r0, [r7]);
            throw r7;
          case 280:
            r7 = r5[4];
            r8 = r7.startTransition;
            r7 = make35935(r6);
            r7 = Reflect.apply(r8, r0, [r7]);
            block = 345; continue;
          case 302:
            r7 = r5[4];
            r7 = r7.startTransition;
            r6 = make35934(r6);
            r6 = Reflect.apply(r7, r0, [r6]);
            block = 345; continue;
          case 324:
            r4 = r4[2];
            r2 = r5[8];
            r4 = Reflect.apply(r4, r0, [r2]);
            if (r3 == r1) { block = 345; continue; }
            r3 = Reflect.apply(r3, r0, []);
          case 345:
            return r0;
        }
      }
    }, env);
  }

  // F35934
  function make35934(env) {
    return H.capture(function fn35934() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env.p;
      r2 = r2[2];
      r3 = env.p.p;
      r0 = r3[8];
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r0]);
      r2 = env;
      r2 = r2[1];
      r0 = null;
      if (!(r2 == r0)) {
        r2 = Reflect.apply(r2, r1, []);
      }
      return r1;
    }, env);
  }

  // F35935
  function make35935(env) {
    return H.capture(function fn35935() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = env.p;
      r4 = r3[2];
      r5 = r3[0];
      r3 = r2[0];
      r3 = r3.nativeEvent;
      r3 = r3.targetRect;
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = {};
      }
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[1];
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  return make429(void 0);
};
