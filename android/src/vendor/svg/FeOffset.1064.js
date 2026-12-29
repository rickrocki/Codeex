// Metro 1064 · FeOffset
module.exports = function(H) {
  // F1065
  function make1065(env) {
    return H.capture(function module1064(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r6 = metroRequire;
      r4[0] = r6;
      r3 = exports;
      r5 = dependencies;
      r4[1] = r5;
      r2 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r8, r9, [r3, r7, r2]);
      r1 = void 0;
      r3.default = r1;
      r2 = r5[0];
      r8 = Reflect.apply(r6, r1, [r2]);
      r7 = r8.default;
      r2 = r5[1];
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = Reflect.apply(r7, r8, [r2]);
      r2 = r5[0];
      r8 = Reflect.apply(r6, r1, [r2]);
      r7 = r8.default;
      r2 = r5[2];
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = Reflect.apply(r7, r8, [r2]);
      r4[2] = r2;
      r2 = r5[0];
      r8 = Reflect.apply(r6, r1, [r2]);
      r7 = r8.default;
      r2 = r5[3];
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = Reflect.apply(r7, r8, [r2]);
      r5 = r5[4];
      r5 = Reflect.apply(r6, r1, [r5]);
      r4[3] = r5;
      r2 = r2.default;
      r2 = H.derived(make7998(r4), r2); r5 = r2.prototype;
      r7 = r5;
      r6 = "render";
      r5 = make7999(r4);
      H.own(r7, r6, r5, false);
      r4[4] = r2;
      r4 = "FeOffset";
      H.own(r2, "displayName", r4);
      r4 = {};
      r11 = r2.defaultPrimitiveProps;
      r12 = r4;
      r5 = H.spread(r12, r11);
      r0 = 0;
      H.own(r4, "dx", r0);
      H.own(r4, "dy", r0);
      H.own(r2, "defaultProps", r4);
      r3.default = r2;
      return r1;
    }, env);
  }

  // F7998 · FeOffset
  function make7998(env) {
    return H.capture(function FeOffset() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F7999 · render
  function make7999(env) {
    return H.capture(function render() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const value = env[3];
      const get_jsx = value.jsx;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = {ref: null};
      value3.ref = make21172(scope);
      const get_props = this.props;
      H.spread(value3, get_props);
      const value4 = env[0];
      const value5 = env[1];
      const value6 = value5[5];
      const value7 = value4(value6);
      const get_extractFilter = value7.extractFilter;
      const get_props2 = this.props;
      const value8 = get_extractFilter(get_props2);
      H.spread(value3, value8);
      const value9 = value5[5];
      const value10 = value4(value9);
      const get_extractIn = value10.extractIn;
      const get_props3 = this.props;
      const value11 = get_extractIn(get_props3);
      H.spread(value3, value11);
      return get_jsx(get_default, value3);
    }, env);
  }

  // F21172 · ref
  function make21172(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const value = env[0];
      const get_refMethod = value.refMethod;
      return Reflect.apply(get_refMethod, value, [arg1]);
    }, env);
  }

  return make1065(void 0);
};
