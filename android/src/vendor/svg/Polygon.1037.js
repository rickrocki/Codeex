// Metro 1037 · Polygon
module.exports = function(H) {
  // F1038
  function make1038(env) {
    return H.capture(function module1037(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = H.derived(make7941(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7942(r3);
      H.own(r6, r5, r4, false);
      r3[3] = r1;
      r3 = "Polygon";
      H.own(r1, "displayName", r3);
      r3 = {points: ""};
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7941 · Polygon
  function make7941(env) {
    return H.capture(function Polygon() {
      "use strict";
      const value = env[3];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_setNativeProps = make21145(scope);
      H.own(value3, "setNativeProps", fn_setNativeProps);
      return value3;
    }, env);
  }

  // F7942 · render
  function make7942(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = this;
      r6 = env;
      r4 = r5.props;
      r7 = r4.points;
      r1 = r6[2];
      r3 = r1.jsx;
      r1 = r6[0];
      r2 = r1.default;
      r1 = {ref: null, d: null};
      r5 = r5.refMethod;
      r1.ref = r5;
      r5 = r7;
      if (r5) {
        r6 = r6[1];
        r6 = r6.default;
        r0 = void 0;
        r9 = Reflect.apply(r6, r0, [r7]);
        r6 = globalThis;
        r6 = H.globalValue("HermesInternal");
        r8 = r6.concat;
        r7 = "z";
        r6 = "M";
        r5 = Reflect.apply(r8, r6, [r9, r7]);
      }
      r1.d = r5;
      r11 = r1;
      r10 = r4;
      r4 = H.spread(r11, r10);
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F21145 · setNativeProps
  function make21145(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = r3.points;
      if (r2) {
        r1 = env.p;
        r1 = r1[1];
        r1 = r1.default;
        r0 = void 0;
        r5 = Reflect.apply(r1, r0, [r2]);
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r4 = r1.concat;
        r2 = "z";
        r1 = "M";
        r1 = Reflect.apply(r4, r1, [r5, r2]);
        r3.d = r1;
      }
      r1 = env;
      r1 = r1[0];
      r2 = r1.root;
      if (r2) {
        r2 = r1.root;
        r1 = r2.setNativeProps;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1038(void 0);
};
