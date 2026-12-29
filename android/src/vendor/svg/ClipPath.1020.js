// Metro 1020 · ClipPath
module.exports = function(H) {
  // F1021
  function make1021(env) {
    return H.capture(function module1020(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[3];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r6 = r4[2];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[4];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[2] = r6;
      r4 = r4[5];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[3] = r4;
      r1 = r1.default;
      r1 = H.derived(make7908(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7909(r3);
      H.own(r6, r5, r4, false);
      r3[4] = r1;
      r3 = "ClipPath";
      H.own(r1, "displayName", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7908 · ClipPath
  function make7908(env) {
    return H.capture(function ClipPath() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F7909 · render
  function make7909(env) {
    return H.capture(function render() {
      "use strict";
      const get_props = this.props;
      const value = env[3];
      const get_jsx = value.jsx;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = {ref: null};
      const get_refMethod = this.refMethod;
      value3.ref = get_refMethod;
      const value4 = env[0];
      const value5 = env[1];
      const value6 = value5[6];
      const value7 = value4(value6);
      const get_extract = value7.extract;
      const value8 = get_extract(this, get_props);
      H.spread(value3, value8);
      const get_children = get_props.children;
      H.own(value3, "children", get_children);
      return get_jsx(get_default, value3);
    }, env);
  }

  return make1021(void 0);
};
