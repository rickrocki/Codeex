// Metro 1023 · ForeignObject
module.exports = function(H) {
  // F1024
  function make1024(env) {
    return H.capture(function module1023(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = H.derived(make7914(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7915(r3);
      H.own(r6, r5, r4, false);
      r3[4] = r1;
      r3 = "ForeignObject";
      H.own(r1, "displayName", r3);
      r3 = {x: "0%", y: "0%", width: "100%", height: "100%"};
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7914 · ForeignObject
  function make7914(env) {
    return H.capture(function ForeignObject() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F7915 · render
  function make7915(env) {
    return H.capture(function render() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const get_props = this.props;
      const get_x = get_props.x;
      const get_y = get_props.y;
      const get_width = get_props.width;
      const get_height = get_props.height;
      const get_children = get_props.children;
      const value = {x: null, y: null, width: null, height: null};
      value.x = get_x;
      value.y = get_y;
      value.width = get_width;
      value.height = get_height;
      const value2 = env[3];
      const get_jsx = value2.jsx;
      const value3 = env[2];
      const get_default = value3.default;
      const value4 = {ref: null};
      value4.ref = make21134(scope);
      const value5 = env[0];
      const value6 = env[1];
      const value7 = value6[6];
      const value8 = value5(value7);
      const get_withoutXY = value8.withoutXY;
      const value9 = get_withoutXY(this, get_props);
      H.spread(value4, value9);
      H.spread(value4, value);
      H.own(value4, "children", get_children);
      return get_jsx(get_default, value4);
    }, env);
  }

  // F21134 · ref
  function make21134(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const value = env[0];
      const get_refMethod = value.refMethod;
      return Reflect.apply(get_refMethod, value, [arg1]);
    }, env);
  }

  return make1024(void 0);
};
