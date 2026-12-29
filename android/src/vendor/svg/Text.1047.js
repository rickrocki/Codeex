// Metro 1047 · Text
module.exports = function(H) {
  // F1048
  function make1048(env) {
    return H.capture(function module1047(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r3[2] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[4];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[3] = r1;
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[5];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[4] = r1;
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[6];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r6 = r4[7];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = r4[2];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[8];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[5] = r6;
      r4 = r4[9];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[6] = r4;
      r1 = r1.default;
      r1 = H.derived(make7958(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7959(r3);
      H.own(r6, r5, r4, false);
      r3[7] = r1;
      r3 = "Text";
      H.own(r1, "displayName", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7958 · Text
  function make7958(env) {
    return H.capture(function Text() {
      "use strict";
      const value = env[7];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_setNativeProps = make21158(scope);
      H.own(value3, "setNativeProps", fn_setNativeProps);
      return value3;
    }, env);
  }

  // F7959 · render
  function make7959(env) {
    return H.capture(function render() {
      "use strict";
      const value = env[3];
      const get_propsAndStyles = value.propsAndStyles;
      const get_props = this.props;
      const value2 = get_propsAndStyles(get_props);
      const get_default = value.default;
      const value3 = {};
      H.spread(value3, value2);
      H.own(value3, "x", null);
      H.own(value3, "y", null);
      const value4 = get_default(value3, this);
      const global_Object = H.globalValue("Object");
      const get_assign = global_Object.assign;
      const value5 = env[2];
      const get_default2 = value5.default;
      const value6 = get_default2(value2, true);
      Reflect.apply(get_assign, global_Object, [value4, value6]);
      const get_refMethod = this.refMethod;
      value4.ref = get_refMethod;
      const value7 = env[6];
      const get_jsx = value7.jsx;
      const value8 = env[5];
      const get_default3 = value8.default;
      const value9 = {};
      H.spread(value9, value4);
      return get_jsx(get_default3, value9);
    }, env);
  }

  // F21158 · setNativeProps
  function make21158(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      r2 = r5;
      if (r2) {
        r3 = r5.matrix;
        r2 = !r3;
      }
      if (r2) {
        r3 = env.p;
        r3 = r3[4];
        r3 = r3.default;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r5]);
      }
      if (r2) {
        r5.matrix = r2;
      }
      r2 = env;
      r3 = env.p;
      r4 = r3[3];
      r4 = r4.propsAndStyles;
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r5]);
      r5 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.assign;
      r8 = r3[0];
      r7 = r3[1];
      r7 = r7[10];
      r7 = Reflect.apply(r8, r0, [r7]);
      r7 = r7.pickNotNil;
      r3 = r3[2];
      r3 = r3.default;
      r1 = true;
      r3 = Reflect.apply(r3, r0, [r4, r1]);
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = Reflect.apply(r5, r6, [r4, r3]);
      r2 = r2[0];
      r3 = r2.root;
      if (r3) {
        r3 = r2.root;
        r2 = r3.setNativeProps;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r0;
    }, env);
  }

  return make1048(void 0);
};
