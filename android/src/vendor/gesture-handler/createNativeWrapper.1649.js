// Metro 1649 · createNativeWrapper
module.exports = function(H) {
  // F1650
  function make1650(env) {
    return H.capture(function module1649(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make11669(scope);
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
      return void 0;
    }, env);
  }

  // F11669 · createNativeWrapper
  function make11669(env) {
    return H.capture(function createNativeWrapper(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = H.scope(env);
      r6 = arg1;
      r3[0] = r6;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = {};
      }
      r3[1] = r4;
      r4 = arguments[2];
      if (!(!(r4 === r0))) {
        r5 = env;
        r7 = r5[0];
        r5 = r5[1];
        r5 = r5[3];
        r5 = Reflect.apply(r7, r0, [r5]);
        r5 = r5.GestureDetectorType;
        r4 = r5.Native;
      }
      r3[2] = r4;
      r4 = arguments[3];
      if (!(!(r4 === r0))) {
        r4 = true;
      }
      r3[3] = r4;
      r1 = null;
      r2 = r6 == r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.displayName;
      }
      if (!(r4)) {
        r2 = r6 == r1;
        r5 = void 0;
        if (!(r2)) {
          r7 = r6.render;
          r1 = r7 == r1;
          r5 = void 0;
          if (!(r1)) {
            r5 = r7.name;
          }
        }
        r4 = r5;
      }
      if (!(r4)) {
        r5 = typeof r6 === "string";
        if (!(!(typeof r6 === "string"))) {
          r5 = r6;
        }
        r4 = r5;
      }
      if (!(r4)) {
        r4 = "ComponentWrapper";
      }
      r3 = make23235(r3);
      r3.displayName = r4;
      return r3;
    }, env);
  }

  // F23235 · ComponentWrapper
  function make23235(env) {
    return H.capture(function ComponentWrapper(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r1 = env.p;
      r3 = H.scope(r1);
      r9 = arg1;
      r3[0] = r9;
      r7 = r9.ref;
      r11 = r9.onGestureUpdate_CAN_CAUSE_INFINITE_RERENDER;
      r3[1] = r11;
      r14 = {};
      r0 = null;
      r12 = Object.setPrototypeOf({ref: 0, onGestureUpdate_CAN_CAUSE_INFINITE_RERENDER: 0}, r0);
      r13 = r9;
      r6 = H.spread(r14, r13, r12);
      r2 = globalThis;
      r5 = H.globalValue("Object");
      r2 = r5.keys;
      r8 = Reflect.apply(r2, r5, [r6]);
      r6 = r8.reduce;
      r5 = {gestureHandlerProps: null, childProps: null};
      r2 = {};
      r13 = r4[1];
      r14 = r2;
      r10 = H.spread(r14, r13);
      r5.gestureHandlerProps = r2;
      r2 = {enabled: null, hitSlop: null, testID: null};
      r10 = r9.enabled;
      r2.enabled = r10;
      r10 = r9.hitSlop;
      r2.hitSlop = r10;
      r9 = r9.testID;
      r2.testID = r9;
      r5.childProps = r2;
      r2 = make32029(r3);
      r2 = Reflect.apply(r6, r8, [r2, r5]);
      r9 = r2.gestureHandlerProps;
      r8 = r2.childProps;
      r0 = true;
      r9.disableReanimated = r0;
      r2 = r4[3];
      if (!(r2)) {
        r0 = false;
        r9.countNativeAsHandled = r0;
      }
      r5 = r1[0];
      r2 = r1[1];
      r6 = r2[5];
      r0 = void 0;
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = r6.useNativeGesture;
      r6 = Reflect.apply(r6, r0, [r9]);
      r3[2] = r6;
      r9 = r1[2];
      r10 = r9.useEffect;
      r9 = [];
      r9[0] = r6;
      r9[1] = r11;
      r3 = make32030(r3);
      r3 = Reflect.apply(r10, r0, [r3, r9]);
      r9 = r4[2];
      r3 = r2[3];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.GestureDetectorType;
      r3 = r3.Intercepting;
      if (!(r9 === r3)) {
        r3 = r2[3];
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.GestureDetectorType;
        r3 = r3.Virtual;
        if (!(r9 === r3)) {
          r3 = r2[7];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.NativeDetector;
        } else {
          r9 = r2[6];
          r9 = Reflect.apply(r5, r0, [r9]);
          r3 = r9.VirtualDetector;
        }
      } else {
        r2 = r2[3];
        r2 = Reflect.apply(r5, r0, [r2]);
        r3 = r2.InterceptingGestureDetector;
      }
      r5 = r1[3];
      r2 = r5.jsx;
      r1 = {gesture: null, children: null};
      r1.gesture = r6;
      r6 = r5.jsx;
      r5 = r4[0];
      r4 = {};
      r14 = r4;
      r13 = r8;
      r8 = H.spread(r14, r13);
      H.own(r4, "ref", r7);
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r1.children = r4;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r1;
    }, env);
  }

  // F32029
  function make32029(env) {
    return H.capture(function fn32029(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = arg1;
      r4 = arg2;
      r3 = env.p;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[4];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r5 = r3.NativeWrapperProps;
      r3 = r5.has;
      r3 = Reflect.apply(r3, r5, [r4]);
      if (!(r3)) {
        r5 = r1.childProps;
        r3 = r2[0];
        r3 = r3[r4];
        r5[r4] = r3;
      } else {
        r3 = r1.gestureHandlerProps;
        r2 = r2[0];
        r2 = r2[r4];
        r3[r4] = r2;
      }
      return r1;
    }, env);
  }

  // F32030
  function make32030(env) {
    return H.capture(function fn32030() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r1[2];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1650(void 0);
};
