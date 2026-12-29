// Metro 1580 · ForceTouchFallback
module.exports = function(H) {
  // F1581
  function make1581(env) {
    return H.capture(function module1580(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r9 = H.scope(env);
      r12 = metroRequire;
      r7 = exports;
      r10 = dependencies;
      r5 = globalThis;
      r11 = H.globalValue("Object");
      r8 = r11.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r8, r11, [r7, r6, r5]);
      r1 = void 0;
      r7.ForceTouchGestureHandler = r1;
      r7.forceTouchGestureHandlerProps = r1;
      r7.forceTouchHandlerName = r1;
      r5 = r10[0];
      r8 = Reflect.apply(r12, r1, [r5]);
      r6 = r8.default;
      r5 = r10[1];
      r5 = Reflect.apply(r12, r1, [r5]);
      r6 = Reflect.apply(r6, r8, [r5]);
      r5 = r10[0];
      r11 = Reflect.apply(r12, r1, [r5]);
      r8 = r11.default;
      r5 = r10[2];
      r5 = Reflect.apply(r12, r1, [r5]);
      r5 = Reflect.apply(r8, r11, [r5]);
      r8 = r10[0];
      r13 = Reflect.apply(r12, r1, [r8]);
      r11 = r13.default;
      r8 = r10[3];
      r8 = Reflect.apply(r12, r1, [r8]);
      r8 = Reflect.apply(r11, r13, [r8]);
      r11 = ["minForce", "maxForce", "feedbackOnActivation"];
      r7.forceTouchGestureHandlerProps = r11;
      r6 = r6.default;
      r6 = r6.Component;
      r6 = H.derived(make11417(r9), r6); r13 = r6.prototype;
      r15 = r13;
      r14 = "componentDidMount";
      r13 = make11418(r1);
      H.own(r15, r14, r13, false);
      r14 = "render";
      r13 = make11419(r1);
      H.own(r15, r14, r13, false);
      r9[0] = r6;
      r3 = false;
      H.own(r6, "forceTouchAvailable", r3);
      r9 = "ForceTouchGestureHandler";
      r7.forceTouchHandlerName = r9;
      r13 = r5.default;
      r2 = null;
      r4 = r13 == r2;
      r9 = void 0;
      if (!(r4)) {
        r9 = r13.forceTouchAvailable;
      }
      if (r9) {
        r9 = r8.default;
        r8 = {name: "ForceTouchGestureHandler", allowedProps: null, config: null};
        r10 = r10[4];
        r10 = Reflect.apply(r12, r1, [r10]);
        r17 = r10.baseGestureHandlerProps;
        r10 = [];
        r16 = 0;
        r18 = r10;
        r16 = H.append(r18, r17, r16);
        r18 = r10;
        r17 = r11;
        r0 = H.append(r18, r17, r16);
        r8.allowedProps = r10;
        r10 = {};
        r8.config = r10;
        r6 = Reflect.apply(r9, r1, [r8]);
      }
      r7.ForceTouchGestureHandler = r6;
      r7 = r5.default;
      r2 = r7 == r2;
      r5 = void 0;
      if (!(r2)) {
        r5 = r7.forceTouchAvailable;
      }
      if (!(r5)) {
        r5 = false;
      }
      r6.forceTouchAvailable = r5;
      return r1;
    }, env);
  }

  // F11417 · ForceTouchFallback
  function make11417(env) {
    return H.capture(function ForceTouchFallback() {
      "use strict";
      const value = env[0];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F11418 · componentDidMount
  function make11418(env) {
    return H.capture(function componentDidMount() {
      "use strict";
      return void 0;
    }, env);
  }

  // F11419 · render
  function make11419(env) {
    return H.capture(function render() {
      "use strict";
      const get_props = this.props;
      return get_props.children;
    }, env);
  }

  return make1581(void 0);
};
