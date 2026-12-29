// Metro 1024 · render
module.exports = function(H) {
  // F1025
  function make1025(env) {
    return H.capture(function module1024(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = H.scope(env);
      r5 = metroRequire;
      r2[0] = r5;
      r3 = exports;
      r4 = dependencies;
      r2[1] = r4;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r3, r6, r1]);
      r0 = void 0;
      r3.default = r0;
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
      r2[2] = r1;
      r1 = r4[3];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[4];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r2[3] = r1;
      r1 = r4[3];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[5];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r6 = r4[3];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[6];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r2[4] = r6;
      r4 = r4[7];
      r4 = Reflect.apply(r5, r0, [r4]);
      r2[5] = r4;
      r1 = r1.default;
      r1 = H.derived(make7916(r2), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7917(r2);
      H.own(r6, r5, r4, false);
      r2[7] = r1;
      r4 = "G";
      H.own(r1, "displayName", r4);
      r3.default = r1;
      r1 = make7918(r0);
      r2[6] = r1;
      return r0;
    }, env);
  }

  // F7916 · G
  function make7916(env) {
    return H.capture(function G() {
      "use strict";
      const value = env[7];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_setNativeProps = make21135(scope);
      H.own(value3, "setNativeProps", fn_setNativeProps);
      return value3;
    }, env);
  }

  // F7917 · render
  function make7917(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = this;
            r5 = env;
            r10 = H.scope(null);
            r10[0] = r9;
            r8 = r9.props;
            r6 = r5[2];
            r7 = r6.propsAndStyles;
            r3 = void 0;
            r7 = Reflect.apply(r7, r3, [r8]);
            r6 = r6.default;
            r9 = Reflect.apply(r6, r3, [r7, r9]);
            r11 = r5[0];
            r6 = r5[1];
            r6 = r6[8];
            r6 = Reflect.apply(r11, r3, [r6]);
            r6 = r6.extractFont;
            r6 = Reflect.apply(r6, r3, [r7]);
            r7 = r5[6];
            if (typeof r7 === "function") { block = 99; continue; }
            r14 = "Trying to call a non-function";
            r7 = H.invalid(r14);
          case 99:
            r11 = r6;
            r12 = H.keys(r11); r0 = 0; r1 = r12 && r12.length;
            if (r12 === void 0) { block = 123; continue; }
            r2 = true;
            r7 = r12[r0++];
            if (r7 === void 0) { block = 123; continue; }
            block = 125; continue;
          case 123:
            r2 = false;
          case 125:
            if (!r2) { block = 134; continue; }
            r9.font = r6;
          case 134:
            r6 = r5[5];
            r7 = r6.jsx;
            r5 = r5[4];
            r6 = r5.default;
            r5 = {ref: null};
            r10 = make21136(r10);
            r5.ref = r10;
            r14 = r5;
            r13 = r9;
            r9 = H.spread(r14, r13);
            r8 = r8.children;
            H.own(r5, "children", r8);
            r5 = Reflect.apply(r7, r3, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F7918 · hasProps
  function make7918(env) {
    return H.capture(function hasProps(arg1) {
    }, env);
  }

  // F21135 · setNativeProps
  function make21135(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = r3.matrix;
      r1 = !r2;
      if (!(r2)) {
        r2 = env.p;
        r2 = r2[3];
        r2 = r2.default;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      if (r1) {
        r3.matrix = r1;
      }
      r1 = env;
      r1 = r1[0];
      r2 = r1.root;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.setNativeProps;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21136 · ref
  function make21136(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const value = env[0];
      const get_refMethod = value.refMethod;
      return Reflect.apply(get_refMethod, value, [arg1]);
    }, env);
  }

  return make1025(void 0);
};
