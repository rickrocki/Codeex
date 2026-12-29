// Metro 2946 · ChatSlot
module.exports = function(H) {
  // F2947
  function make2947(env) {
    return H.capture(function module2946(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18982(scope);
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
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[4] = imported4;
      const value7 = {placeholder: null, layer: null};
      const value8 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0};
      value7.placeholder = value8;
      const value9 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 1};
      value7.layer = value9;
      scope[5] = value7;
      return void 0;
    }, env);
  }

  // F18982 · ChatSlot
  function make18982(env) {
    return H.capture(function ChatSlot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      r9 = arg1;
      r18 = r9.visible;
      r2 = void 0;
      if (!(!(r18 === r2))) {
        r18 = true;
      }
      r8 = H.scope(null);
      r8[0] = r18;
      r7 = r9.holding;
      if (!(!(r7 === r2))) {
        r7 = false;
      }
      r13 = r9.backed;
      if (!(!(r13 === r2))) {
        r13 = false;
      }
      r6 = env;
      r14 = r9.onReveal;
      r12 = r9.children;
      r8[1] = r2;
      r8[2] = r2;
      r8[3] = r2;
      r8[4] = r2;
      r20 = r6[0];
      r10 = r6[1];
      r9 = r10[4];
      r9 = Reflect.apply(r20, r2, [r9]);
      r9 = r9.useTheme;
      r9 = Reflect.apply(r9, r2, []);
      r16 = r9.colors;
      r9 = r10[5];
      r9 = Reflect.apply(r20, r2, [r9]);
      r9 = r9.usePageVisible;
      r9 = Reflect.apply(r9, r2, []);
      r11 = r6[2];
      r17 = r11.default;
      r15 = r17.useRef;
      r19 = Reflect.apply(r15, r17, [r12]);
      if (r18) {
        r4 = null;
        if (!(r12 === r4)) {
          r19.current = r12;
        }
      }
      r15 = r11.default;
      r12 = r15.useState;
      r4 = false;
      r15 = Reflect.apply(r12, r15, [r4]);
      r21 = r15;
      r12 = H.begin(r21);
      r15 = r21;
      step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
      r15 = r12;
      r3 = r15 === r2;
      r15 = void 0;
      if (!(r3)) {
        r15 = r17;
      }
      r8[1] = r15;
      r17 = void 0;
      if (!(r3)) {
        step = H.next(r12); if (step) { r21 = step.value; } else { r12 = r21 = void 0; };
        r22 = r12;
        r5 = r22 === r2;
        r17 = void 0;
        r3 = r5;
        if (!(r5)) {
          r17 = r21;
          r3 = r5;
        }
      }
      r8[2] = r17;
      if (!(r3)) {
        H.close(r12, false);
      }
      r22 = r11.default;
      r21 = r22.useEffect;
      r17 = [];
      r12 = make29793(r8);
      r12 = Reflect.apply(r21, r22, [r12, r17]);
      r17 = r11.default;
      r12 = r17.useRef;
      r12 = Reflect.apply(r12, r17, [r14]);
      r8[3] = r12;
      r12.current = r14;
      r14 = r11.default;
      r12 = r14.useRef;
      r12 = Reflect.apply(r12, r14, [r4]);
      r8[4] = r12;
      r14 = r11.default;
      r12 = r14.useEffect;
      r11 = [];
      r11[0] = r15;
      r11[1] = r18;
      r8 = make29794(r8);
      r8 = Reflect.apply(r12, r14, [r8, r11]);
      r21 = r18;
      if (r18) {
        r21 = !r7;
      }
      r12 = r6[4];
      r8 = r12.jsxs;
      r11 = r6[3];
      r7 = r11.View;
      r14 = r6[5];
      r6 = r14.layer;
      r17 = [];
      r17[0] = r6;
      r0 = 0;
      if (r18) {
        r0 = 1;
      }
      r6 = {style: null, pointerEvents: null, accessibilityElementsHidden: null, importantForAccessibility: null, children: null};
      r22 = {opacity: null};
      r22.opacity = r0;
      r17[1] = r22;
      r6.style = r17;
      r17 = "none";
      if (r21) {
        r17 = "auto";
      }
      r6.pointerEvents = r17;
      r4 = !r21;
      r6.accessibilityElementsHidden = r4;
      r17 = "no-hide-descendants";
      if (r21) {
        r17 = "auto";
      }
      r6.importantForAccessibility = r17;
      r17 = r12.jsx;
      r10 = r10[5];
      r10 = Reflect.apply(r20, r2, [r10]);
      r10 = r10.PageVisibleProvider;
      if (r18) {
        r18 = r9;
      }
      r9 = {visible: null, children: null};
      r9.visible = r18;
      r18 = null;
      if (r15) {
        r18 = r19.current;
      }
      r9.children = r18;
      r10 = Reflect.apply(r17, r2, [r10, r9]);
      r9 = [];
      r9[0] = r10;
      r10 = null;
      if (!(r15)) {
        r10 = null;
        if (!(r13)) {
          r13 = r12.jsx;
          r12 = r11.View;
          r11 = {style: null};
          r15 = r14.placeholder;
          r14 = [];
          r14[0] = r15;
          r15 = {backgroundColor: null};
          r16 = r16.background;
          r15.backgroundColor = r16;
          r14[1] = r15;
          r11.style = r14;
          r10 = Reflect.apply(r13, r2, [r12, r11]);
        }
      }
      r9[1] = r10;
      r6.children = r9;
      r6 = Reflect.apply(r8, r2, [r7, r6]);
      return r6;
    }, env);
  }

  // F29793
  function make29793(env) {
    return H.capture(function fn29793() {
      const scope = H.scope(env);
      const global_requestAnimationFrame = H.globalValue("requestAnimationFrame");
      const value = make35546(env);
      const value2 = global_requestAnimationFrame(value);
      scope[0] = value2;
      return make35547(scope);
    }, env);
  }

  // F29794
  function make29794(env) {
    return H.capture(function fn29794() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r3 = r1[0];
      r2 = r1[4];
      if (!(r3)) {
        r0 = false;
        r2.current = r0;
        r0 = void 0;
        return r0;
      }
      r3 = r2.current;
      if (!(r3)) {
        r0 = true;
        r2.current = r0;
        r2 = r1[3];
        r1 = r2.current;
        r0 = null;
        if (!(r1 == r0)) {
          r1 = Reflect.apply(r1, r2, []);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35546
  function make35546(env) {
    return H.capture(function fn35546() {
      const value = env[2];
      return value(true);
    }, env);
  }

  // F35547
  function make35547(env) {
    return H.capture(function fn35547() {
      const global_cancelAnimationFrame = H.globalValue("cancelAnimationFrame");
      const value = env[0];
      return global_cancelAnimationFrame(value);
    }, env);
  }

  return make2947(void 0);
};
