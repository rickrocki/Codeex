// Metro 1072 · Filter
module.exports = function(H) {
  // F1073
  function make1073(env) {
    return H.capture(function module1072(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[2];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[0] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[3];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r4 = r4[4];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[1] = r4;
      r1 = r1.default;
      r1 = H.derived(make8014(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make8015(r3);
      H.own(r6, r5, r4, false);
      r3[2] = r1;
      r3 = "Filter";
      H.own(r1, "displayName", r3);
      r3 = {x: "-10%", y: "-10%", width: "120%", height: "120%", filterUnits: "objectBoundingBox", primitiveUnits: "userSpaceOnUse"};
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F8014 · Filter
  function make8014(env) {
    return H.capture(function Filter() {
      "use strict";
      const value = env[2];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F8015 · render
  function make8015(env) {
    return H.capture(function render() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const get_props = this.props;
      const get_id = get_props.id;
      const get_x = get_props.x;
      const get_y = get_props.y;
      const get_width = get_props.width;
      const get_height = get_props.height;
      const get_filterUnits = get_props.filterUnits;
      const get_primitiveUnits = get_props.primitiveUnits;
      const value = {name: null, x: null, y: null, width: null, height: null, filterUnits: null, primitiveUnits: null};
      value.name = get_id;
      value.x = get_x;
      value.y = get_y;
      value.width = get_width;
      value.height = get_height;
      value.filterUnits = get_filterUnits;
      value.primitiveUnits = get_primitiveUnits;
      const value2 = env[1];
      const get_jsx = value2.jsx;
      const value3 = env[0];
      const get_default = value3.default;
      const value4 = {ref: null};
      value4.ref = make21173(scope);
      H.spread(value4, value);
      const get_props2 = this.props;
      const get_children = get_props2.children;
      H.own(value4, "children", get_children);
      return get_jsx(get_default, value4);
    }, env);
  }

  // F21173 · ref
  function make21173(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const value = env[0];
      const get_refMethod = value.refMethod;
      return Reflect.apply(get_refMethod, value, [arg1]);
    }, env);
  }

  return make1073(void 0);
};
