// Metro 2269 · CollapsibleSection
module.exports = function(H) {
  // F2270
  function make2270(env) {
    return H.capture(function module2269(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CollapsibleSection = make15955(scope);
      exports.DrawerRevealContext = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const get_default3 = value4.default;
      const get_createContext = get_default3.createContext;
      const value10 = Reflect.apply(get_createContext, get_default3, [0]);
      exports.DrawerRevealContext = value10;
      scope[6] = value10;
      scope[7] = 120;
      scope[8] = 190;
      scope[9] = 6;
      const value11 = {code: "(function CollapsibleSectionTsx1(){let[height,opacity]=this.__closure;return{height:height.value,opacity:opacity.value};})"};
      scope[10] = value11;
      const value12 = {code: "(function CollapsibleSectionTsx2(){let[opacity,snapRise]=this.__closure;return{opacity:opacity.value,transform:[{translateY:snapRise.value}]};})"};
      scope[11] = value12;
      const value13 = {code: "(function CollapsibleSectionTsx3(finished){let[runOnJS,settleExpand,epoch_1]=this.__closure;if(finished)runOnJS(settleExpand)(epoch_1);})"};
      scope[12] = value13;
      const value14 = {code: "(function CollapsibleSectionTsx4(finished_0){let[runOnJS,unmountAfterCollapse,epoch_2]=this.__closure;if(!finished_0)return;runOnJS(unmountAfterCollapse)(epoch_2);})"};
      scope[13] = value14;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {clip: null, measure: null};
      const value16 = {overflow: "hidden"};
      value15.clip = value16;
      const value17 = {position: "absolute", top: 0, left: 0, width: "100%"};
      value15.measure = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[14] = value18;
      return void 0;
    }, env);
  }

  // F15955 · CollapsibleSection
  function make15955(env) {
    return H.capture(function CollapsibleSection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      r17 = H.scope(env);
      r7 = arg1;
      r8 = r7.expanded;
      r17[0] = r8;
      r24 = r7.animate;
      r11 = r7.snap;
      r3 = void 0;
      if (!(!(r11 === r3))) {
        r11 = false;
      }
      r17[1] = r11;
      r18 = r7.revealRows;
      if (!(!(r18 === r3))) {
        r18 = true;
      }
      r10 = env;
      r13 = r7.children;
      r17[2] = r3;
      r17[3] = r3;
      r17[4] = r3;
      r17[5] = r3;
      r17[6] = r3;
      r17[7] = r3;
      r17[8] = r3;
      r17[9] = r3;
      r17[10] = r3;
      r17[11] = r3;
      r17[12] = r3;
      r17[13] = r3;
      r17[14] = r3;
      r17[15] = r3;
      r17[16] = r3;
      r17[17] = r3;
      r17[18] = r3;
      r17[19] = r3;
      r17[20] = r3;
      r17[21] = r3;
      r17[22] = r3;
      r14 = r10[2];
      r7 = r14.useState;
      r9 = Reflect.apply(r7, r3, [r8]);
      r12 = r9;
      r7 = H.begin(r12);
      r9 = r12;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r15 = r7;
      r5 = r15 === r3;
      r15 = void 0;
      if (!(r5)) {
        r15 = r9;
      }
      r17[2] = r15;
      r9 = void 0;
      if (!(r5)) {
        step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
        r16 = r7;
        r4 = r16 === r3;
        r9 = void 0;
        r5 = r4;
        if (!(r4)) {
          r9 = r12;
          r5 = r4;
        }
      }
      r17[3] = r9;
      if (!(r5)) {
        H.close(r7, false);
      }
      r7 = r14.useState;
      r4 = false;
      r9 = Reflect.apply(r7, r3, [r4]);
      r12 = r9;
      r7 = H.begin(r12);
      r9 = r12;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r16 = r7;
      r5 = r16 === r3;
      r23 = void 0;
      if (!(r5)) {
        r23 = r9;
      }
      r9 = void 0;
      if (!(r5)) {
        step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
        r16 = r7;
        r6 = r16 === r3;
        r9 = void 0;
        r5 = r6;
        if (!(r6)) {
          r9 = r12;
          r5 = r6;
        }
      }
      r17[4] = r9;
      if (!(r5)) {
        H.close(r7, false);
      }
      r7 = r14.useRef;
      r0 = 0;
      r20 = Reflect.apply(r7, r3, [r0]);
      r17[5] = r20;
      r7 = r14.useRef;
      r7 = Reflect.apply(r7, r3, [r0]);
      r17[6] = r7;
      r7 = r14.useRef;
      r7 = Reflect.apply(r7, r3, [r4]);
      r17[7] = r7;
      r7 = r14.useRef;
      r7 = Reflect.apply(r7, r3, [r4]);
      r17[8] = r7;
      r7 = r14.useRef;
      r7 = Reflect.apply(r7, r3, [r8]);
      r17[9] = r7;
      r7 = r14.useRef;
      r7 = Reflect.apply(r7, r3, [r0]);
      r17[10] = r7;
      r7 = r14.useRef;
      r16 = Reflect.apply(r7, r3, [r0]);
      r17[11] = r16;
      r7 = r14.useRef;
      r5 = null;
      r7 = Reflect.apply(r7, r3, [r5]);
      r17[12] = r7;
      r7 = r14.useRef;
      r7 = Reflect.apply(r7, r3, [r8]);
      r17[13] = r7;
      r7 = r10[4];
      r9 = r7.useSharedValue;
      r25 = Reflect.apply(r9, r3, [r0]);
      r17[14] = r25;
      r9 = r7.useSharedValue;
      r1 = 0;
      if (r8) {
        r1 = 1;
      }
      r22 = Reflect.apply(r9, r3, [r1]);
      r17[15] = r22;
      r9 = r7.useSharedValue;
      r19 = Reflect.apply(r9, r3, [r0]);
      r17[16] = r19;
      r26 = r10[0];
      r21 = r10[1];
      r9 = r21[5];
      r9 = Reflect.apply(r26, r3, [r9]);
      r9 = r9.useReduceMotionPreference;
      r9 = Reflect.apply(r9, r3, []);
      r12 = r14.useRef;
      r12 = Reflect.apply(r12, r3, [r0]);
      r17[17] = r12;
      if (r24) {
        r24 = r9 === r4;
      }
      r17[18] = r24;
      r28 = r24;
      if (r28) {
        r9 = r20.current;
        r9 = r9 <= r0;
        if (!(r9)) {
          r21 = r21[6];
          r21 = Reflect.apply(r26, r3, [r21]);
          r21 = r21.shouldAnimateHeight;
          r20 = r20.current;
          r12 = r12.current;
          r9 = Reflect.apply(r21, r3, [r20, r12]);
        }
        r28 = r9;
      }
      r17[19] = r28;
      r12 = r7.useAnimatedStyle;
      r9 = r10[10];
      r20 = [];
      r20[0] = r9;
      r20[1] = r25;
      r20[2] = r22;
      r9 = H.scope(null);
      r9[0] = r3;
      r9[1] = r3;
      r29 = r20;
      r21 = H.begin(r29);
      r20 = r29;
      step = H.next(r21); if (step) { r26 = step.value; } else { r21 = r26 = void 0; };
      r20 = r21;
      r4 = r20 === r3;
      r20 = void 0;
      if (!(r4)) {
        r20 = r26;
      }
      r27 = void 0;
      if (!(r4)) {
        r26 = r29;
        step = H.next(r21); if (step) { r26 = step.value; } else { r21 = r26 = void 0; };
        r30 = r21;
        r6 = r30 === r3;
        r27 = void 0;
        r4 = r6;
        if (!(r6)) {
          r27 = r26;
          r4 = r6;
        }
      }
      r9[0] = r27;
      r26 = void 0;
      if (!(r4)) {
        step = H.next(r21); if (step) { r29 = step.value; } else { r21 = r29 = void 0; };
        r30 = r21;
        r6 = r30 === r3;
        r26 = void 0;
        r4 = r6;
        if (!(r6)) {
          r26 = r29;
          r4 = r6;
        }
      }
      r9[1] = r26;
      if (!(r4)) {
        H.close(r21, false);
      }
      r9 = make33721(r9);
      r21 = [];
      r21[0] = r27;
      r21[1] = r26;
      r9.__closure = r21;
      r1 = 11573307531837.0;
      r9.__workletHash = r1;
      r9.__initData = r20;
      r9 = Reflect.apply(r12, r3, [r9]);
      r20 = r7.useAnimatedStyle;
      r12 = r10[11];
      r21 = [];
      r21[0] = r12;
      r21[1] = r22;
      r21[2] = r19;
      r12 = H.scope(null);
      r12[0] = r3;
      r12[1] = r3;
      r30 = r21;
      r26 = H.begin(r30);
      r21 = r30;
      step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
      r21 = r26;
      r4 = r21 === r3;
      r21 = void 0;
      if (!(r4)) {
        r21 = r27;
      }
      r29 = void 0;
      if (!(r4)) {
        r27 = r30;
        step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
        r31 = r26;
        r6 = r31 === r3;
        r29 = void 0;
        r4 = r6;
        if (!(r6)) {
          r29 = r27;
          r4 = r6;
        }
      }
      r12[0] = r29;
      r27 = void 0;
      if (!(r4)) {
        step = H.next(r26); if (step) { r30 = step.value; } else { r26 = r30 = void 0; };
        r31 = r26;
        r6 = r31 === r3;
        r27 = void 0;
        r4 = r6;
        if (!(r6)) {
          r27 = r30;
          r4 = r6;
        }
      }
      r12[1] = r27;
      if (!(r4)) {
        H.close(r26, false);
      }
      r12 = make33722(r12);
      r26 = [];
      r26[0] = r29;
      r26[1] = r27;
      r12.__closure = r26;
      r1 = 5523226821608.0;
      r12.__workletHash = r1;
      r12.__initData = r21;
      r12 = Reflect.apply(r20, r3, [r12]);
      r26 = r14.useCallback;
      r21 = [];
      r21[0] = r25;
      r20 = make26349(r17);
      r21 = Reflect.apply(r26, r3, [r20, r21]);
      r17[20] = r21;
      r27 = r14.useCallback;
      r26 = [];
      r20 = make26350(r17);
      r20 = Reflect.apply(r27, r3, [r20, r26]);
      r17[21] = r20;
      r27 = r14.useCallback;
      r26 = [];
      r26[0] = r25;
      r26[1] = r21;
      r21 = make26351(r17);
      r27 = Reflect.apply(r27, r3, [r21, r26]);
      r17[22] = r27;
      r26 = r14.useEffect;
      r21 = [];
      r21[0] = r8;
      r21[1] = r25;
      r21[2] = r28;
      r21[3] = r24;
      r21[4] = r15;
      r21[5] = r22;
      r21[6] = r11;
      r21[7] = r27;
      r21[8] = r20;
      r20 = make26352(r17);
      r20 = Reflect.apply(r26, r3, [r20, r21]);
      r26 = r14.useEffect;
      r21 = [];
      r21[0] = r8;
      r21[1] = r24;
      r21[2] = r22;
      r21[3] = r19;
      r21[4] = r11;
      r20 = make26353(r17);
      r20 = Reflect.apply(r26, r3, [r20, r21]);
      r26 = r14.useEffect;
      r21 = [];
      r21[0] = r24;
      r21[1] = r8;
      r21[2] = r15;
      r20 = make26354(r17);
      r20 = Reflect.apply(r26, r3, [r20, r21]);
      r21 = r14.useEffect;
      r20 = [];
      r20[0] = r25;
      r20[1] = r22;
      r20[2] = r19;
      r19 = make26355(r17);
      r19 = Reflect.apply(r21, r3, [r19, r20]);
      r14 = r14.useRef;
      r14 = Reflect.apply(r14, r3, [r8]);
      if (r11) {
        r19 = r14.current;
        if (!(r19 === r8)) {
          r14.current = r8;
          if (r8) {
            if (r24) {
              r14 = r16.current;
              r1 = 1;
              r14 = r14 + r1;
              r16.current = r14;
            }
          }
        }
      }
      r14 = 0;
      if (r18) {
        r14 = r16.current;
      }
      r18 = r8;
      if (r24) {
        r18 = r15;
      }
      if (!(r11)) {
        r20 = r10[5];
        r15 = r20.jsx;
        r11 = r7.default;
        r11 = r11.View;
        r21 = r10[14];
        r19 = r21.clip;
        r16 = [];
        r16[0] = r19;
        r19 = void 0;
        if (r24) {
          r19 = void 0;
          if (r23) {
            r19 = r9;
          }
        }
        r9 = {collapsable: false, style: null, pointerEvents: null, accessibilityElementsHidden: null, importantForAccessibility: null, children: null};
        r16[1] = r19;
        r9.style = r16;
        r16 = "none";
        if (r8) {
          r16 = "auto";
        }
        r9.pointerEvents = r16;
        r4 = !r8;
        r9.accessibilityElementsHidden = r4;
        r16 = "no-hide-descendants";
        if (r8) {
          r16 = "auto";
        }
        r9.importantForAccessibility = r16;
        r16 = null;
        if (r18) {
          r19 = r20.jsx;
          r18 = r10[3];
          r18 = r18.View;
          r22 = void 0;
          if (r24) {
            r22 = void 0;
            if (r23) {
              r22 = r21.measure;
            }
          }
          r21 = make26356(r17);
          r17 = {collapsable: false, style: null, onLayout: null, children: null};
          r17.style = r22;
          r17.onLayout = r21;
          r22 = r20.jsx;
          r20 = r10[6];
          r21 = r20.Provider;
          r20 = {value: null, children: null};
          r20.value = r14;
          r20.children = r13;
          r20 = Reflect.apply(r22, r3, [r21, r20]);
          r17.children = r20;
          r16 = Reflect.apply(r19, r3, [r18, r17]);
        }
        r9.children = r16;
        r9 = Reflect.apply(r15, r3, [r11, r9]);
        return r9;
      }
      if (!(r8)) {
        return r5;
      }
      r11 = r10[5];
      r9 = r11.jsx;
      r7 = r7.default;
      r8 = r7.View;
      r7 = {style: null, children: null};
      r7.style = r12;
      r12 = r11.jsx;
      r10 = r10[6];
      r11 = r10.Provider;
      r10 = {value: null, children: null};
      r10.value = r14;
      r10.children = r13;
      r10 = Reflect.apply(r12, r3, [r11, r10]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r3, [r8, r7]);
      return r7;
    }, env);
  }

  // F26349
  function make26349(env) {
    return H.capture(function fn26349(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r6 = H.scope(env);
      r5 = arg1;
      r6[0] = r5;
      r4 = r3[10];
      r4 = r4.current;
      if (!(!(r5 === r4))) {
        r4 = r3[8];
        r1 = false;
        r4.current = r1;
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[6];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r9 = r4.settledHeightOf;
        r5 = r3[6];
        r8 = r5.current;
        r7 = r3[5];
        r4 = r7.current;
        r4 = Reflect.apply(r9, r1, [r8, r4]);
        r2 = null;
        if (!(r4 === r2)) {
          r8 = r5.current;
          if (!(r4 >= r8)) {
            r7 = r7.current;
            r6[1] = r7;
            r7 = r3[12];
            r8 = r7.current;
            if (!(r8 === r2)) {
              r8 = globalThis;
              r9 = H.globalValue("cancelAnimationFrame");
              r8 = r7.current;
              r8 = Reflect.apply(r9, r1, [r8]);
            }
            r8 = make33723(r6);
            r6[2] = r8;
            r6 = H.scope(r6);
            r0 = 1;
            r6[0] = r0;
            r8 = globalThis;
            r8 = H.globalValue("requestAnimationFrame");
            r6 = make37320(r6);
            r6 = Reflect.apply(r8, r1, [r6]);
            r7.current = r6;
            return r1;
          }
          r5.current = r4;
          r3 = r3[14];
          r3.value = r4;
          return r1;
        }
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26350
  function make26350(env) {
    return H.capture(function fn26350(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[10];
      r4 = r3.current;
      r3 = arg1;
      if (!(!(r3 === r4))) {
        r3 = r2[13];
        r3 = r3.current;
        r0 = void 0;
        if (!(r3)) {
          r2 = r2[3];
          r1 = false;
          r2 = Reflect.apply(r2, r0, [r1]);
          return r0;
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26351
  function make26351(env) {
    return H.capture(function fn26351(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r10 = env;
      r8 = arg1;
      r4 = r10[8];
      r2 = true;
      r4.current = r2;
      r4 = r10[6];
      r4.current = r8;
      r4 = r10[10];
      r4 = r4.current;
      r5 = r10[14];
      r9 = env.p;
      r11 = r9[4];
      r7 = r11.withSpring;
      r12 = r9[0];
      r6 = r9[1];
      r6 = r6[7];
      r2 = void 0;
      r6 = Reflect.apply(r12, r2, [r6]);
      r6 = r6.SPRING;
      r6 = r6.foldOpen;
      r12 = r9[12];
      r9 = [];
      r9[0] = r12;
      r11 = r11.runOnJS;
      r9[1] = r11;
      r10 = r10[20];
      r9[2] = r10;
      r9[3] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r14 = r9;
      r10 = H.begin(r14);
      r9 = r14;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r13 = void 0;
      if (!(r1)) {
        r11 = r14;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r11 = r14;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r15 = r10;
        r3 = r15 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r4[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
        r15 = r10;
        r3 = r15 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r14;
          r1 = r3;
        }
      }
      r4[2] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r4 = make37321(r4);
      r10 = [];
      r10[0] = r13;
      r10[1] = r12;
      r10[2] = r11;
      r4.__closure = r10;
      r0 = 4232216397371.0;
      r4.__workletHash = r0;
      r4.__initData = r9;
      r4 = Reflect.apply(r7, r2, [r8, r6, r4]);
      r5.value = r4;
      return r2;
    }, env);
  }

  // F26352
  function make26352(env) {
    return H.capture(function fn26352() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r5 = env;
      r7 = r5[13];
      r6 = r5[0];
      r7.current = r6;
      r7 = r5[1];
      if (!(r7)) {
        r8 = r5[9];
        r7 = r8.current;
        r8.current = r6;
        r8 = r5[18];
        if (!(r8)) {
          r8 = r5[7];
          r3 = false;
          r8.current = r3;
          r8 = r5[8];
          r8.current = r3;
          r8 = r5[3];
          r3 = void 0;
          r8 = Reflect.apply(r8, r3, [r6]);
          r9 = r5[14];
          r8 = 0;
          if (r6) {
            r10 = r5[5];
            r8 = r10.current;
          }
          r9.value = r8;
          r8 = r5[15];
          r0 = 0;
          if (r6) {
            r0 = 1;
          }
          r8.value = r0;
          return r3;
        }
        if (!(!(r7 === r6))) {
          r3 = void 0;
          return r3;
        }
        if (!(r6)) {
          r6 = r5[7];
          r3 = false;
          r6.current = r3;
          r6 = r5[8];
          r6.current = r3;
          r6 = r5[4];
          r2 = true;
          r3 = void 0;
          r6 = Reflect.apply(r6, r3, [r2]);
          r7 = r5[10];
          r6 = r7.current;
          r6 = H.inc(r6);
          r7.current = r6;
          r7 = r5[14];
          r11 = env.p;
          r8 = r11[4];
          r9 = r8.withSpring;
          r10 = r11[0];
          r8 = r11[1];
          r8 = r8[7];
          r8 = Reflect.apply(r10, r3, [r8]);
          r8 = r8.SPRING;
          r8 = r8.foldClose;
          r12 = r11[13];
          r10 = [];
          r10[0] = r12;
          r11 = r11[4];
          r11 = r11.runOnJS;
          r10[1] = r11;
          r11 = r5[21];
          r10[2] = r11;
          r10[3] = r6;
          r6 = H.scope(null);
          r6[0] = r3;
          r6[1] = r3;
          r6[2] = r3;
          r15 = r10;
          r11 = H.begin(r15);
          r10 = r15;
          step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
          r10 = r11;
          r2 = r10 === r3;
          r10 = void 0;
          if (!(r2)) {
            r10 = r12;
          }
          r14 = void 0;
          if (!(r2)) {
            r12 = r15;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r13 = r11;
            r4 = r13 === r3;
            r14 = void 0;
            r2 = r4;
            if (!(r4)) {
              r14 = r12;
              r2 = r4;
            }
          }
          r6[0] = r14;
          r13 = void 0;
          if (!(r2)) {
            r12 = r15;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r16 = r11;
            r4 = r16 === r3;
            r13 = void 0;
            r2 = r4;
            if (!(r4)) {
              r13 = r12;
              r2 = r4;
            }
          }
          r6[1] = r13;
          r12 = void 0;
          if (!(r2)) {
            step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
            r16 = r11;
            r4 = r16 === r3;
            r12 = void 0;
            r2 = r4;
            if (!(r4)) {
              r12 = r15;
              r2 = r4;
            }
          }
          r6[2] = r12;
          if (!(r2)) {
            H.close(r11, false);
          }
          r6 = make37322(r6);
          r11 = [];
          r11[0] = r14;
          r11[1] = r13;
          r11[2] = r12;
          r6.__closure = r11;
          r0 = 1334671608844.0;
          r6.__workletHash = r0;
          r6.__initData = r10;
          r0 = 0;
          r6 = Reflect.apply(r9, r3, [r0, r8, r6]);
          r7.value = r6;
          return r3;
        }
        r7 = r5[17];
        r8 = env.p;
        r9 = r8[0];
        r6 = r8[1];
        r6 = r6[8];
        r3 = void 0;
        r6 = Reflect.apply(r9, r3, [r6]);
        r6 = r6.drawerViewportHeight;
        r6 = Reflect.apply(r6, r3, []);
        r7.current = r6;
        r7 = r5[10];
        r6 = r7.current;
        r0 = 1;
        r6 = r6 + r0;
        r7.current = r6;
        r7 = r5[11];
        r6 = r7.current;
        r6 = r6 + r0;
        r7.current = r6;
        r6 = r5[2];
        r7 = r5[3];
        r2 = true;
        r7 = Reflect.apply(r7, r3, [r2]);
        r7 = r5[4];
        r7 = Reflect.apply(r7, r3, [r2]);
        if (!(r6)) {
          r6 = r5[15];
          r1 = 0;
          r6.value = r1;
        }
        r6 = r5[5];
        r7 = r6.current;
        r6 = r5[19];
        r1 = 0;
        if (!(r6)) {
          r6 = r5[6];
          r6.current = r7;
          r9 = r6.current;
          if (!(!(r9 > r1))) {
            r9 = r5[14];
            r6 = r6.current;
            r9.value = r6;
          }
          r9 = r5[15];
          r6 = r8[4];
          r10 = r6.withTiming;
          r6 = {duration: null, easing: null};
          r4 = r8[7];
          r6.duration = r4;
          r11 = r8[4];
          r13 = r11.Easing;
          r12 = r13.out;
          r11 = r8[4];
          r11 = r11.Easing;
          r11 = r11.quad;
          r11 = Reflect.apply(r12, r13, [r11]);
          r6.easing = r11;
          r6 = Reflect.apply(r10, r3, [r0, r6]);
          r9.value = r6;
          return r3;
        }
        if (!(r7 > r1)) {
          r6 = r5[14];
          r6.value = r1;
          r6 = r5[7];
          r6.current = r2;
        } else {
          r6 = r5[22];
          r6 = Reflect.apply(r6, r3, [r7]);
          r6 = r5[15];
          r5 = r8[4];
          r7 = r5.withTiming;
          r5 = {duration: null, easing: null};
          r2 = r8[7];
          r5.duration = r2;
          r9 = r8[4];
          r10 = r9.Easing;
          r9 = r10.out;
          r8 = r8[4];
          r8 = r8.Easing;
          r8 = r8.quad;
          r8 = Reflect.apply(r9, r10, [r8]);
          r5.easing = r8;
          r5 = Reflect.apply(r7, r3, [r0, r5]);
          r6.value = r5;
        }
        return r3;
      }
      r3 = void 0;
      return r3;
    }, env);
  }

  // F26353
  function make26353(env) {
    return H.capture(function fn26353() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = r3[1];
      if (!(r4)) {
        r1 = void 0;
        return r1;
      }
      r4 = r3[0];
      if (!(r4)) {
        r4 = r3[15];
        r0 = 0;
        r4.value = r0;
        r4 = r3[16];
        r5 = env.p;
        r1 = r5[9];
        r4.value = r1;
        r1 = void 0;
        return r1;
      }
      r4 = r3[18];
      r5 = r3[15];
      if (!(r4)) {
        r0 = 1;
        r5.value = r0;
        r4 = r3[16];
        r0 = 0;
        r4.value = r0;
        r1 = void 0;
        return r1;
      }
      r8 = env.p;
      r6 = r8[4];
      r7 = r6.withTiming;
      r4 = {duration: null, easing: null};
      r2 = r8[8];
      r4.duration = r2;
      r10 = r6.Easing;
      r9 = r10.out;
      r8 = r6.Easing;
      r8 = r8.cubic;
      r8 = Reflect.apply(r9, r10, [r8]);
      r4.easing = r8;
      r0 = 1;
      r1 = void 0;
      r4 = Reflect.apply(r7, r1, [r0, r4]);
      r5.value = r4;
      r4 = r3[16];
      r5 = r6.withTiming;
      r3 = {duration: null, easing: null};
      r3.duration = r2;
      r8 = r6.Easing;
      r7 = r8.out;
      r6 = r6.Easing;
      r6 = r6.cubic;
      r6 = Reflect.apply(r7, r8, [r6]);
      r3.easing = r6;
      r0 = 0;
      r3 = Reflect.apply(r5, r1, [r0, r3]);
      r4.value = r3;
      return r1;
    }, env);
  }

  // F26354
  function make26354(env) {
    return H.capture(function fn26354() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[18];
      if (r3) {
        r3 = r2[0];
        if (r3) {
          r3 = r2[2];
          if (!(r3)) {
            r2 = r2[3];
            r1 = true;
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26355
  function make26355(env) {
    return H.capture(function fn26355() {
      return make33724(env);
    }, env);
  }

  // F26356 · onContentLayout
  function make26356(env) {
    return H.capture(function onContentLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r6 = r6.nativeEvent;
            r6 = r6.layout;
            r8 = r6.height;
            r1 = 0.5;
            if (r8 < r1) { block = 399; continue; }
            r6 = env;
            r7 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.abs;
            r7 = r6[5];
            r9 = r7.current;
            r9 = r8 - r9;
            r9 = Reflect.apply(r10, r11, [r9]);
            r3 = r9 >= r1;
            if (!r3) { block = 83; continue; }
            r7.current = r8;
          case 83:
            r7 = r6[18];
            if (r7) { block = 126; continue; }
            r7 = r6[14];
            r7.value = r8;
            r7 = r6[15];
            r9 = r6[0];
            r0 = 0;
            if (!r9) { block = 116; continue; }
            r0 = 1;
          case 116:
            r7.value = r0;
            r4 = void 0;
            return r4;
          case 126:
            r7 = r6[0];
            if (!r7) { block = 140; continue; }
            r7 = r6[2];
            if (r7) { block = 144; continue; }
          case 140:
            r4 = void 0;
            return r4;
          case 144:
            r9 = r6[19];
            r7 = r6[7];
            if (r9) { block = 198; continue; }
            r4 = false;
            r7.current = r4;
            r9 = r6[4];
            r5 = true;
            r4 = void 0;
            r9 = Reflect.apply(r9, r4, [r5]);
            r9 = r6[6];
            r9.current = r8;
            r9 = r6[14];
            r9.value = r8;
            return r4;
          case 198:
            r9 = r7.current;
            if (r9) { block = 288; continue; }
            if (r3) { block = 213; continue; }
            r3 = void 0;
            return r3;
          case 213:
            r9 = r6[8];
            r10 = r9.current;
            r9 = r6[6];
            if (r10) { block = 260; continue; }
            r9.current = r8;
            r10 = r6[14];
            r10.value = r8;
            r10 = r6[4];
            r4 = true;
            r3 = void 0;
            r10 = Reflect.apply(r10, r3, [r4]);
            return r3;
          case 260:
            r9 = r9.current;
            r9 = r9 + r1;
            if (!(r8 > r9)) { block = 284; continue; }
            r9 = r6[22];
            r3 = void 0;
            r9 = Reflect.apply(r9, r3, [r8]);
          case 284:
            r3 = void 0;
            return r3;
          case 288:
            r3 = false;
            r7.current = r3;
            r7 = r6[4];
            r4 = true;
            r3 = void 0;
            r7 = Reflect.apply(r7, r3, [r4]);
            r7 = r6[22];
            r7 = Reflect.apply(r7, r3, [r8]);
            r7 = r6[15];
            r10 = env.p;
            r9 = r10[4];
            r8 = r9.withTiming;
            r6 = {duration: null, easing: null};
            r4 = r10[7];
            r6.duration = r4;
            r11 = r9.Easing;
            r10 = r11.out;
            r9 = r9.Easing;
            r9 = r9.quad;
            r9 = Reflect.apply(r10, r11, [r9]);
            r6.easing = r9;
            r1 = 1;
            r6 = Reflect.apply(r8, r3, [r1, r6]);
            r7.value = r6;
            return r3;
          case 399:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F33721 · CollapsibleSectionTsx1
  function make33721(env) {
    return H.capture(function CollapsibleSectionTsx1() {
      const value = {height: null, opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.height = get_value;
      const value3 = env[1];
      const get_value2 = value3.value;
      value.opacity = get_value2;
      return value;
    }, env);
  }

  // F33722 · CollapsibleSectionTsx2
  function make33722(env) {
    return H.capture(function CollapsibleSectionTsx2() {
      const value = {opacity: null, transform: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      const value3 = {translateY: null};
      const value4 = env[1];
      const get_value2 = value4.value;
      value3.translateY = get_value2;
      const value5 = [];
      value5[0] = value3;
      value.transform = value5;
      return value;
    }, env);
  }

  // F33723 · applyDownward
  function make33723(env) {
    return H.capture(function applyDownward(arg1) {
    }, env);
  }

  // F33724
  function make33724(env) {
    return H.capture(function fn33724() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[12];
      r3 = r2.current;
      r0 = null;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r3 = H.globalValue("cancelAnimationFrame");
        r2 = r2.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = env.p;
      r2 = r2[4];
      r4 = r2.cancelAnimation;
      r3 = r1[14];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r2.cancelAnimation;
      r3 = r1[15];
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2.cancelAnimation;
      r1 = r1[16];
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F37320
  function make37320(env) {
    return H.capture(function fn37320() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env.p.p;
      r5 = r4[12];
      r3 = null;
      r5.current = r3;
      r5 = env.p;
      r7 = r5[0];
      r6 = r4[10];
      r6 = r6.current;
      if (!(!(r7 === r6))) {
        r6 = r4[5];
        r8 = r6.current;
        r7 = r5[1];
        r0 = 0.5;
        r7 = r7 + r0;
        if (!(r8 > r7)) {
          r7 = env;
          r1 = r7[0];
          r0 = 0;
          if (!(r0 < r1)) {
            r7 = env.p.p.p;
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[6];
            r2 = void 0;
            r7 = Reflect.apply(r8, r2, [r7]);
            r9 = r7.settledHeightOf;
            r7 = r4[6];
            r8 = r7.current;
            r6 = r6.current;
            r6 = Reflect.apply(r9, r2, [r8, r6]);
            if (!(r6 === r3)) {
              r8 = r7.current;
              if (!(!(r6 < r8))) {
                r7.current = r6;
                r4 = r4[14];
                r4.value = r6;
              }
            }
            return r2;
          }
          r4 = r5[2];
          if (!(typeof r4 === "function")) {
            r11 = "Trying to call a non-function";
            r4 = H.invalid(r11);
          }
          r0 = 1;
          r0 = r1 - r0;
          r4 = H.scope(r5);
          r4[0] = r0;
          r5 = r5.p;
          r5 = r5[12];
          r6 = globalThis;
          r6 = H.globalValue("requestAnimationFrame");
          r2 = void 0;
          r4 = make37320(r4);
          r4 = Reflect.apply(r6, r2, [r4]);
          r5.current = r4;
          return r2;
        }
        r2 = void 0;
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F37321 · CollapsibleSectionTsx3
  function make37321(env) {
    return H.capture(function CollapsibleSectionTsx3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r3 = r1[0];
        r2 = r1[1];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r1 = r1[2];
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37322 · CollapsibleSectionTsx4
  function make37322(env) {
    return H.capture(function CollapsibleSectionTsx4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = void 0;
      r1 = arg1;
      if (!(r1)) {
        return r0;
      }
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r1 = r1[2];
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  return make2270(void 0);
};
