// Metro 1042 · Stop
module.exports = function(H) {
  // F1043
  function make1043(env) {
    return H.capture(function module1042(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r2 = exports;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = dependencies;
      r4 = r1[0];
      r1 = metroRequire;
      r1 = Reflect.apply(r1, r0, [r4]);
      r1 = r1.Component;
      r1 = H.derived(make7950(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7951(r0);
      H.own(r6, r5, r4, false);
      r3[0] = r1;
      r3 = "Stop";
      H.own(r1, "displayName", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7950 · Stop
  function make7950(env) {
    return H.capture(function Stop() {
      "use strict";
      const value = env[0];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(null);
      scope[0] = value3;
      const fn_setNativeProps = make21149(scope);
      H.own(value3, "setNativeProps", fn_setNativeProps);
      return value3;
    }, env);
  }

  // F7951 · render
  function make7951(env) {
    return H.capture(function render() {
      "use strict";
      return null;
    }, env);
  }

  // F21149 · setNativeProps
  function make21149(env) {
    return H.capture(function setNativeProps() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[0];
      r1 = r1.props;
      r2 = r1.parent;
      if (r2) {
        r1 = r2.forceUpdate;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1043(void 0);
};
