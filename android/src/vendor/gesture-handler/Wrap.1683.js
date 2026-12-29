// Metro 1683 · Wrap
module.exports = function(H) {
  // F1684
  function make1684(env) {
    return H.capture(function module1683(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.Wrap = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      exports.Wrap = make11740(scope);
      return void 0;
    }, env);
  }

  // F11740 · Wrap
  function make11740(env) {
    return H.capture(function Wrap(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = H.scope(env);
              r2 = arg1;
              r4 = r2.ref;
              r1[0] = r4;
              r8 = r2.children;
              r9 = r2.onStartShouldSetResponderCapture;
              r1[1] = r9;
              r3 = void 0;
              r5 = void 0;
              r1[2] = r3;
              r1[3] = r3;
              handler = 207;
              r2 = r0[2];
              r6 = r2.default;
              r7 = r6.Children;
              r6 = r7.only;
              r5 = Reflect.apply(r6, r7, [r8]);
              handler = -1;
              r6 = r5;
              r5 = r6.props;
              r8 = r5.ref;
              r1[2] = r8;
              r7 = r2.useCallback;
              r5 = [];
              r5[0] = r8;
              r5[1] = r4;
              r4 = make23282(r1);
              r7 = Reflect.apply(r7, r3, [r4, r5]);
              r4 = r6.props;
              r8 = r4.onStartShouldSetResponderCapture;
              r1[3] = r8;
              r5 = r2.useCallback;
              r4 = [];
              r4[0] = r9;
              r4[1] = r8;
              r1 = make23283(r1);
              r1 = Reflect.apply(r5, r3, [r1, r4]);
              r5 = r2.default;
              r4 = r5.cloneElement;
              r2 = {collapsable: false, ref: null, onStartShouldSetResponderCapture: null};
              r2.ref = r7;
              r2.onStartShouldSetResponderCapture = r1;
              r1 = r6.props;
              r1 = r1.children;
              r1 = Reflect.apply(r4, r5, [r6, r2, r1]);
              return r1;
            case 207:
              handler = -1;
              r1 = caught;
              r1 = globalThis;
              r2 = H.globalValue("Error");
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[2];
              r0 = Reflect.apply(r1, r3, [r0]);
              r1 = r0.tagMessage;
              r0 = "VirtualGestureDetector expects exactly one React element as its child. To use a gesture with multiple views, wrap them in a single parent view and attach the gesture to that.";
              r12 = Reflect.apply(r1, r3, [r0]);
              r1 = void 0;
              r13 = r1;
              r0 = Reflect.construct(r2, [r12]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F23282
  function make23282(env) {
    return H.capture(function fn23282(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r3 = H.scope(env);
      r8 = arg1;
      r4 = env.p;
      r9 = r4[0];
      r4 = r4[1];
      r5 = r4[3];
      r1 = void 0;
      r5 = Reflect.apply(r9, r1, [r5]);
      r7 = r5.assignRef;
      r5 = r6[2];
      r5 = Reflect.apply(r7, r1, [r5, r8]);
      r3[0] = r5;
      r7 = r4[3];
      r7 = Reflect.apply(r9, r1, [r7]);
      r7 = r7.assignRef;
      r6 = r6[0];
      r4 = r4[3];
      r4 = Reflect.apply(r9, r1, [r4]);
      r4 = r4.preferHostInstance;
      r4 = Reflect.apply(r4, r1, [r8]);
      r4 = Reflect.apply(r7, r1, [r6, r4]);
      r3[1] = r4;
      r0 = typeof r5 === "function";
      if (!(typeof r5 === "function")) {
        r0 = typeof r4 === "function";
      }
      if (!(r0)) {
        return r1;
      }
      r3 = make32049(r3);
      return r3;
    }, env);
  }

  // F23283
  function make23283(env) {
    return H.capture(function fn23283(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = arg1;
      r4 = r3[1];
      r1 = null;
      if (!(r4 == r1)) {
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r5]);
      }
      r4 = r3[3];
      r2 = r4 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = Reflect.apply(r4, r0, [r5]);
      }
      if (!(!(r3 == r1))) {
        r3 = false;
      }
      return r3;
    }, env);
  }

  // F32049
  function make32049(env) {
    return H.capture(function fn32049() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[0];
      if (!(typeof r3 === "function")) {
        r4 = env.p.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[3];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r5 = r4.assignRef;
        r4 = env.p;
        r4 = r4[2];
        r0 = null;
        r4 = Reflect.apply(r5, r1, [r4, r0]);
      } else {
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, []);
      }
      r2 = r2[1];
      if (!(typeof r2 === "function")) {
        r3 = env.p.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[3];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.assignRef;
        r3 = env.p;
        r3 = r3[0];
        r0 = null;
        r3 = Reflect.apply(r4, r1, [r3, r0]);
      } else {
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1684(void 0);
};
