// Metro 1598 · createNativeWrapper
module.exports = function(H) {
  // F1599
  function make1599(env) {
    return H.capture(function module1598(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make11533(scope);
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
      const get_nativeViewProps = imported4.nativeViewProps;
      const value7 = [];
      const value8 = H.append(value7, get_nativeViewProps, 0);
      H.own(value7, value8, "onGestureHandlerEvent", true);
      const value9 = value8 + 1;
      H.own(value7, value9, "onGestureHandlerStateChange", true);
      scope[4] = value7;
      return void 0;
    }, env);
  }

  // F11533 · createNativeWrapper
  function make11533(env) {
    return H.capture(function createNativeWrapper(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r3 = H.scope(env);
      r6 = arg1;
      r3[0] = r6;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = {};
      }
      r3[1] = r4;
      r0 = null;
      r2 = r6 == r0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.displayName;
      }
      if (!(r4)) {
        r2 = r6 == r0;
        r5 = void 0;
        if (!(r2)) {
          r7 = r6.render;
          r0 = r7 == r0;
          r5 = void 0;
          if (!(r0)) {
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
      r3 = make23153(r3);
      r3.displayName = r4;
      return r3;
    }, env);
  }

  // F23153 · ComponentWrapper
  function make23153(env) {
    return H.capture(function ComponentWrapper(arg1) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      const global_Object = H.globalValue("Object");
      const get_keys = global_Object.keys;
      const value = Reflect.apply(get_keys, global_Object, [arg1]);
      const get_reduce = value.reduce;
      const value2 = {gestureHandlerProps: null, childProps: null};
      const value3 = {};
      const value4 = env[1];
      H.spread(value3, value4);
      value2.gestureHandlerProps = value3;
      const value5 = {enabled: null, hitSlop: null, testID: null};
      const get_enabled = arg1.enabled;
      value5.enabled = get_enabled;
      const get_hitSlop = arg1.hitSlop;
      value5.hitSlop = get_hitSlop;
      const get_testID = arg1.testID;
      value5.testID = get_testID;
      value2.childProps = value5;
      const value6 = make32016(scope);
      const value7 = Reflect.apply(get_reduce, value, [value6, value2]);
      const get_gestureHandlerProps = value7.gestureHandlerProps;
      const get_childProps = value7.childProps;
      const value8 = get_p[2];
      const get_useRef = value8.useRef;
      const value9 = get_useRef(null);
      scope[1] = value9;
      const get_useRef2 = value8.useRef;
      const value10 = get_useRef2(null);
      scope[2] = value10;
      const get_useImperativeHandle = value8.useImperativeHandle;
      const get_ref = arg1.ref;
      const value11 = [];
      value11[0] = value9;
      value11[1] = value10;
      const value12 = make32017(scope);
      get_useImperativeHandle(get_ref, value12, value11);
      const value13 = get_p[3];
      const get_jsx = value13.jsx;
      const value14 = get_p[0];
      const value15 = get_p[1];
      const value16 = value15[3];
      const value17 = value14(value16);
      const get_NativeViewGestureHandler = value17.NativeViewGestureHandler;
      const value18 = {};
      H.spread(value18, get_gestureHandlerProps);
      H.own(value18, "ref", value10);
      const get_jsx2 = value13.jsx;
      const value19 = env[0];
      const value20 = {};
      H.spread(value20, get_childProps);
      H.own(value20, "ref", value9);
      const value21 = get_jsx2(value19, value20);
      H.own(value18, "children", value21);
      return get_jsx(get_NativeViewGestureHandler, value18);
    }, env);
  }

  // F32016
  function make32016(env) {
    return H.capture(function fn32016(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = arg1;
      r3 = arg2;
      r2 = env.p;
      r4 = r2[4];
      r2 = r4.includes;
      r2 = Reflect.apply(r2, r4, [r3]);
      if (!(r2)) {
        r4 = r0.childProps;
        r2 = r1[0];
        r2 = r2[r3];
        r4[r3] = r2;
      } else {
        r2 = r0.gestureHandlerProps;
        r1 = r1[0];
        r1 = r1[r3];
        r2[r3] = r1;
      }
      return r0;
    }, env);
  }

  // F32017
  function make32017(env) {
    return H.capture(function fn32017() {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[2];
            r2 = r2.current;
            r1 = r1[1];
            r3 = r1.current;
            if (!r3) { block = 27; continue; }
            if (r2) { block = 31; continue; }
          case 27:
            r0 = null;
            return r0;
          case 31:
            r3 = r1.current;
            r2 = r2.handlerTag;
            r3.handlerTag = r2;
            r1 = r1.current;
            return r1;
        }
      }
    }, env);
  }

  return make1599(void 0);
};
