// Metro 2362 · RowTransition
module.exports = function(H) {
  // F2363
  function make2363(env) {
    return H.capture(function module2362(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RowTransition = make16400(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[4] = imported6;
      const value10 = {code: "(function RowTransitionTsx1(finished){let[runOnJS,settle]=this.__closure;if(finished)runOnJS(settle)();})"};
      scope[5] = value10;
      const value11 = {code: "(function RowTransitionTsx2(finished_0){let[runOnJS,done]=this.__closure;if(finished_0)runOnJS(done)();})"};
      scope[6] = value11;
      const value12 = {code: "(function RowTransitionTsx3(){let[height,progress]=this.__closure;return{height:height*progress.value,opacity:progress.value};})"};
      scope[7] = value12;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {clip: null};
      const value14 = {overflow: "hidden"};
      value13.clip = value14;
      const value15 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[8] = value15;
      return void 0;
    }, env);
  }

  // F16400 · RowTransition
  function make16400(env) {
    return H.capture(function RowTransition(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r9 = env;
      r7 = H.scope(env);
      r5 = arg1;
      r12 = r5.phase;
      r7[0] = r12;
      r16 = r5.enabled;
      r7[1] = r16;
      r14 = r5.height;
      r10 = r5.style;
      r17 = r5.onExited;
      r8 = r5.children;
      r3 = void 0;
      r7[2] = r3;
      r7[3] = r3;
      r7[4] = r3;
      r5 = r9[3];
      r6 = r5.useSharedValue;
      r1 = 1;
      r0 = r1;
      if (r16) {
        r11 = "enter";
        r0 = r1;
        if (!(!(r12 === r11))) {
          r0 = 0;
        }
      }
      r6 = Reflect.apply(r6, r3, [r0]);
      r7[2] = r6;
      r11 = r9[2];
      r15 = r11.useState;
      r13 = r16;
      if (r13) {
        r18 = "idle";
        r13 = r12 !== r18;
      }
      r13 = Reflect.apply(r15, r3, [r13]);
      r19 = r13;
      r15 = H.begin(r19);
      r13 = r19;
      step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
      r13 = r15;
      r2 = r13 === r3;
      r13 = void 0;
      if (!(r2)) {
        r13 = r18;
      }
      r18 = void 0;
      if (!(r2)) {
        step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
        r20 = r15;
        r4 = r20 === r3;
        r18 = void 0;
        r2 = r4;
        if (!(r4)) {
          r18 = r19;
          r2 = r4;
        }
      }
      r7[3] = r18;
      if (!(r2)) {
        H.close(r15, false);
      }
      r15 = r11.useRef;
      r15 = Reflect.apply(r15, r3, [r17]);
      r7[4] = r15;
      r15.current = r17;
      r15 = r11.useEffect;
      r11 = [];
      r11[0] = r16;
      r11[1] = r12;
      r11[2] = r6;
      r7 = make26928(r7);
      r7 = Reflect.apply(r15, r3, [r7, r11]);
      r7 = r5.useAnimatedStyle;
      r15 = r9[7];
      r11 = [];
      r11[0] = r15;
      r11[1] = r14;
      r11[2] = r6;
      r6 = H.scope(null);
      r6[0] = r3;
      r6[1] = r3;
      r17 = r11;
      r14 = H.begin(r17);
      r11 = r17;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r11 = r14;
      r2 = r11 === r3;
      r11 = void 0;
      if (!(r2)) {
        r11 = r15;
      }
      r16 = void 0;
      if (!(r2)) {
        r15 = r17;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r18 = r14;
        r4 = r18 === r3;
        r16 = void 0;
        r2 = r4;
        if (!(r4)) {
          r16 = r15;
          r2 = r4;
        }
      }
      r6[0] = r16;
      r15 = void 0;
      if (!(r2)) {
        step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
        r18 = r14;
        r4 = r18 === r3;
        r15 = void 0;
        r2 = r4;
        if (!(r4)) {
          r15 = r17;
          r2 = r4;
        }
      }
      r6[1] = r15;
      if (!(r2)) {
        H.close(r14, false);
      }
      r6 = make33964(r6);
      r14 = [];
      r14[0] = r16;
      r14[1] = r15;
      r6.__closure = r14;
      r0 = 11088101471144.0;
      r6.__workletHash = r0;
      r6.__initData = r11;
      r11 = Reflect.apply(r7, r3, [r6]);
      r6 = r9[4];
      r7 = r6.jsx;
      r5 = r5.default;
      r6 = r5.View;
      r5 = "exit";
      r2 = r12 === r5;
      r12 = "auto";
      r14 = r12;
      if (r2) {
        r14 = "none";
      }
      r5 = {collapsable: false, pointerEvents: null, accessibilityElementsHidden: null, importantForAccessibility: null, style: null, children: null};
      r5.pointerEvents = r14;
      r5.accessibilityElementsHidden = r2;
      if (r2) {
        r12 = "no-hide-descendants";
      }
      r5.importantForAccessibility = r12;
      r12 = void 0;
      if (r13) {
        r9 = r9[8];
        r12 = r9.clip;
      }
      r9 = [];
      r9[0] = r12;
      r9[1] = r11;
      r9[2] = r10;
      r5.style = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r3, [r6, r5]);
      return r5;
    }, env);
  }

  // F26928
  function make26928(env) {
    return H.capture(function fn26928() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r4 = env;
      r5 = r4[1];
      if (!(r5)) {
        r5 = r4[3];
        r1 = false;
        r2 = void 0;
        r5 = Reflect.apply(r5, r2, [r1]);
        r5 = r4[2];
        r0 = 1;
        r5.value = r0;
        return r2;
      }
      r6 = r4[0];
      r5 = "enter";
      if (!(r6 === r5)) {
        r5 = "exit";
        if (!(r6 === r5)) {
          r5 = r4[3];
          r1 = false;
          r2 = void 0;
          r5 = Reflect.apply(r5, r2, [r1]);
          r5 = r4[2];
          r0 = 1;
          r5.value = r0;
          return r2;
        }
        r5 = r4[3];
        r1 = true;
        r2 = void 0;
        r5 = Reflect.apply(r5, r2, [r1]);
        r6 = r4[2];
        r5 = env.p;
        r7 = r5[3];
        r8 = r7.withSpring;
        r9 = r5[0];
        r7 = r5[1];
        r7 = r7[5];
        r7 = Reflect.apply(r9, r2, [r7]);
        r7 = r7.SPRING;
        r7 = r7.page;
        r10 = r5[6];
        r9 = [];
        r9[0] = r10;
        r5 = r5[3];
        r5 = r5.runOnJS;
        r9[1] = r5;
        r5 = make33963(r4);
        r9[2] = r5;
        r5 = H.scope(null);
        r5[0] = r2;
        r5[1] = r2;
        r13 = r9;
        r10 = H.begin(r13);
        r9 = r13;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r9 = r10;
        r1 = r9 === r2;
        r9 = void 0;
        if (!(r1)) {
          r9 = r11;
        }
        r12 = void 0;
        if (!(r1)) {
          r11 = r13;
          step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
          r14 = r10;
          r3 = r14 === r2;
          r12 = void 0;
          r1 = r3;
          if (!(r3)) {
            r12 = r11;
            r1 = r3;
          }
        }
        r5[0] = r12;
        r11 = void 0;
        if (!(r1)) {
          step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
          r14 = r10;
          r3 = r14 === r2;
          r11 = void 0;
          r1 = r3;
          if (!(r3)) {
            r11 = r13;
            r1 = r3;
          }
        }
        r5[1] = r11;
        if (!(r1)) {
          H.close(r10, false);
        }
        r5 = make37381(r5);
        r10 = [];
        r10[0] = r12;
        r10[1] = r11;
        r5.__closure = r10;
        r0 = 1224153316502.0;
        r5.__workletHash = r0;
        r5.__initData = r9;
        r0 = 0;
        r5 = Reflect.apply(r8, r2, [r0, r7, r5]);
        r6.value = r5;
        return r2;
      }
      r5 = r4[3];
      r1 = true;
      r2 = void 0;
      r5 = Reflect.apply(r5, r2, [r1]);
      r5 = r4[2];
      r9 = env.p;
      r6 = r9[3];
      r7 = r6.withSpring;
      r8 = r9[0];
      r6 = r9[1];
      r6 = r6[5];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.SPRING;
      r6 = r6.panel;
      r10 = r9[5];
      r8 = [];
      r8[0] = r10;
      r9 = r9[3];
      r9 = r9.runOnJS;
      r8[1] = r9;
      r4 = make33962(r4);
      r8[2] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r12 = r8;
      r9 = H.begin(r12);
      r8 = r12;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r11 = void 0;
      if (!(r1)) {
        r10 = r12;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r4[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r12;
          r1 = r3;
        }
      }
      r4[1] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r4 = make37380(r4);
      r9 = [];
      r9[0] = r11;
      r9[1] = r10;
      r4.__closure = r9;
      r0 = 3830989631861.0;
      r4.__workletHash = r0;
      r4.__initData = r8;
      r0 = 1;
      r4 = Reflect.apply(r7, r2, [r0, r6, r4]);
      r5.value = r4;
      return r2;
    }, env);
  }

  // F33962 · settle
  function make33962(env) {
    return H.capture(function settle() {
      const value = env[3];
      return value(false);
    }, env);
  }

  // F33963 · done
  function make33963(env) {
    return H.capture(function done() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[4];
      r2 = r3.current;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F33964 · RowTransitionTsx3
  function make33964(env) {
    return H.capture(function RowTransitionTsx3() {
      const value = {height: null, opacity: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = value2 * get_value;
      value.height = value4;
      const get_value2 = value3.value;
      value.opacity = get_value2;
      return value;
    }, env);
  }

  // F37380 · RowTransitionTsx1
  function make37380(env) {
    return H.capture(function RowTransitionTsx1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r2 = r1[0];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37381 · RowTransitionTsx2
  function make37381(env) {
    return H.capture(function RowTransitionTsx2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r2 = r1[0];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2363(void 0);
};
