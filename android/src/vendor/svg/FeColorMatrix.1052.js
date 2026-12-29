// Metro 1052 · FeColorMatrix
module.exports = function(H) {
  // F1053
  function make1053(env) {
    return H.capture(function module1052(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r5 = metroRequire;
      r3[0] = r5;
      r2 = exports;
      r4 = dependencies;
      r3[1] = r4;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r2, r6, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[1];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[2];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[2] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[3];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r4 = r4[4];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[3] = r4;
      r1 = r1.default;
      r1 = H.derived(make7974(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7975(r3);
      H.own(r6, r5, r4, false);
      r3[4] = r1;
      r3 = "FeColorMatrix";
      H.own(r1, "displayName", r3);
      r3 = {};
      r10 = r1.defaultPrimitiveProps;
      r11 = r3;
      r4 = H.spread(r11, r10);
      r4 = "matrix";
      H.own(r3, "type", r4);
      r4 = "";
      H.own(r3, "values", r4);
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7974 · FeColorMatrix
  function make7974(env) {
    return H.capture(function FeColorMatrix() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F7975 · render
  function make7975(env) {
    return H.capture(function render() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const value = env[3];
      const get_jsx = value.jsx;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = {ref: null};
      value3.ref = make21166(scope);
      const value4 = env[0];
      const value5 = env[1];
      const value6 = value5[5];
      const value7 = value4(value6);
      const get_extractFilter = value7.extractFilter;
      const get_props = this.props;
      const value8 = get_extractFilter(get_props);
      H.spread(value3, value8);
      const value9 = value5[5];
      const value10 = value4(value9);
      const get_extractIn = value10.extractIn;
      const get_props2 = this.props;
      const value11 = get_extractIn(get_props2);
      H.spread(value3, value11);
      const value12 = value5[5];
      const value13 = value4(value12);
      const get_extractFeColorMatrix = value13.extractFeColorMatrix;
      const get_props3 = this.props;
      const value14 = get_extractFeColorMatrix(get_props3);
      H.spread(value3, value14);
      return get_jsx(get_default, value3);
    }, env);
  }

  // F21166 · ref
  function make21166(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const value = env[0];
      const get_refMethod = value.refMethod;
      return Reflect.apply(get_refMethod, value, [arg1]);
    }, env);
  }

  return make1053(void 0);
};
