// Metro 1063 · FeMergeNode
module.exports = function(H) {
  // F1064
  function make1064(env) {
    return H.capture(function module1063(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r6 = metroRequire;
      r2 = exports;
      r1 = dependencies;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r2, r5, r4]);
      r0 = void 0;
      r2.default = r0;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r1 = r1.default;
      r1 = H.derived(make7996(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7997(r0);
      H.own(r6, r5, r4, false);
      r3[0] = r1;
      r3 = "FeMergeNode";
      H.own(r1, "displayName", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7996 · FeMergeNode
  function make7996(env) {
    return H.capture(function FeMergeNode() {
      "use strict";
      const value = env[0];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(null);
      scope[0] = value3;
      const fn_setNativeProps = make21171(scope);
      H.own(value3, "setNativeProps", fn_setNativeProps);
      return value3;
    }, env);
  }

  // F7997 · render
  function make7997(env) {
    return H.capture(function render() {
      "use strict";
      return null;
    }, env);
  }

  // F21171 · setNativeProps
  function make21171(env) {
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

  return make1064(void 0);
};
