// Metro 1021 · Defs
module.exports = function(H) {
  // F1022
  function make1022(env) {
    return H.capture(function module1021(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r5 = metroRequire;
      r2 = exports;
      r4 = dependencies;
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
      r6 = r4[2];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[3];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[0] = r6;
      r4 = r4[4];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[1] = r4;
      r1 = r1.Component;
      r1 = H.derived(make7910(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7911(r3);
      H.own(r6, r5, r4, false);
      r3[2] = r1;
      r3 = "Defs";
      H.own(r1, "displayName", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7910 · Defs
  function make7910(env) {
    return H.capture(function Defs() {
      "use strict";
      const value = env[2];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F7911 · render
  function make7911(env) {
    return H.capture(function render() {
      "use strict";
      const value = env[1];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const get_default = value2.default;
      const value3 = {children: null};
      const get_props = this.props;
      const get_children = get_props.children;
      value3.children = get_children;
      return get_jsx(get_default, value3);
    }, env);
  }

  return make1022(void 0);
};
