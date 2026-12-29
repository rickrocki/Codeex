// Metro 1032 · Marker
module.exports = function(H) {
  // F1033
  function make1033(env) {
    return H.capture(function module1032(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[3];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[0] = r1;
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[4];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r6 = r4[2];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[5];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[1] = r6;
      r4 = r4[6];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[2] = r4;
      r1 = r1.default;
      r1 = H.derived(make7933(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7934(r3);
      H.own(r6, r5, r4, false);
      r3[3] = r1;
      r3 = "Marker";
      H.own(r1, "displayName", r3);
      r3 = {refX: 0, refY: 0, orient: "0", markerWidth: 3, markerHeight: 3, markerUnits: "strokeWidth"};
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7933 · Marker
  function make7933(env) {
    return H.capture(function Marker() {
      "use strict";
      const value = env[3];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F7934 · render
  function make7934(env) {
    return H.capture(function render() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const get_props = this.props;
      const get_id = get_props.id;
      const get_viewBox = get_props.viewBox;
      const get_preserveAspectRatio = get_props.preserveAspectRatio;
      const get_refX = get_props.refX;
      const get_refY = get_props.refY;
      const get_markerUnits = get_props.markerUnits;
      const get_orient = get_props.orient;
      const get_markerWidth = get_props.markerWidth;
      const get_markerHeight = get_props.markerHeight;
      const get_children = get_props.children;
      const value = {name: null, refX: null, refY: null, markerUnits: null, orient: null, markerWidth: null, markerHeight: null};
      value.name = get_id;
      value.refX = get_refX;
      value.refY = get_refY;
      value.markerUnits = get_markerUnits;
      const global_String = H.globalValue("String");
      const value2 = global_String(get_orient);
      value.orient = value2;
      value.markerWidth = get_markerWidth;
      value.markerHeight = get_markerHeight;
      const value3 = env[2];
      const get_jsx = value3.jsx;
      const value4 = env[1];
      const get_default = value4.default;
      const value5 = {ref: null};
      value5.ref = make21141(scope);
      H.spread(value5, value);
      const value6 = env[0];
      const get_default2 = value6.default;
      const value7 = {viewBox: null, preserveAspectRatio: null};
      value7.viewBox = get_viewBox;
      value7.preserveAspectRatio = get_preserveAspectRatio;
      const value8 = get_default2(value7);
      H.spread(value5, value8);
      H.own(value5, "children", get_children);
      return get_jsx(get_default, value5);
    }, env);
  }

  // F21141 · ref
  function make21141(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const value = env[0];
      const get_refMethod = value.refMethod;
      return Reflect.apply(get_refMethod, value, [arg1]);
    }, env);
  }

  return make1033(void 0);
};
