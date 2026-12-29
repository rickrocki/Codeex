// Metro 1028 · Line
module.exports = function(H) {
  // F1029
  function make1029(env) {
    return H.capture(function module1028(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = H.derived(make7927(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7928(r3);
      H.own(r6, r5, r4, false);
      r3[4] = r1;
      r3 = "Line";
      H.own(r1, "displayName", r3);
      r3 = {x1: 0, y1: 0, x2: 0, y2: 0};
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7927 · Line
  function make7927(env) {
    return H.capture(function Line() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F7928 · render
  function make7928(env) {
    return H.capture(function render() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const get_props = this.props;
      const get_x1 = get_props.x1;
      const get_y1 = get_props.y1;
      const get_x2 = get_props.x2;
      const get_y2 = get_props.y2;
      const value = {};
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[6];
      const value5 = value2(value4);
      const get_extract = value5.extract;
      const value6 = get_extract(this, get_props);
      H.spread(value, value6);
      H.own(value, "x1", get_x1);
      H.own(value, "y1", get_y1);
      H.own(value, "x2", get_x2);
      H.own(value, "y2", get_y2);
      const value7 = env[3];
      const get_jsx = value7.jsx;
      const value8 = env[2];
      const get_default = value8.default;
      const value9 = {ref: null};
      value9.ref = make21138(scope);
      H.spread(value9, value);
      return get_jsx(get_default, value9);
    }, env);
  }

  // F21138 · ref
  function make21138(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const value = env[0];
      const get_refMethod = value.refMethod;
      return Reflect.apply(get_refMethod, value, [arg1]);
    }, env);
  }

  return make1029(void 0);
};
