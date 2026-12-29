// Metro 314 · createAnimatedComponent
module.exports = function(H) {
  // F315
  function make315(env) {
    return H.capture(function module314(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5007(scope);
      exports.unstable_createAnimatedComponentWithAllowlist = make5008(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value10;
      const value11 = dependencies[4];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[3] = value13;
      const value14 = dependencies[6];
      const imported9 = metroRequire(value14);
      scope[4] = imported9;
      return void 0;
    }, env);
  }

  // F5007 · createAnimatedComponent
  function make5007(env) {
    return H.capture(function createAnimatedComponent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[0];
      r4 = r4.default;
      r0 = null;
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r0]);
      r2[1] = r4;
      r4 = r3.displayName;
      r0 = r4 != r0;
      r7 = "Anonymous";
      r6 = r7;
      if (r0) {
        r5 = r3.displayName;
        r4 = "";
        r6 = r7;
        if (!(r5 === r4)) {
          r6 = r3.displayName;
        }
      }
      r2 = make19671(r2);
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = ")";
      r3 = "Animated(";
      r3 = Reflect.apply(r5, r3, [r6, r4]);
      r2.displayName = r3;
      return r2;
    }, env);
  }

  // F5008 · unstable_createAnimatedComponentWithAllowlist
  function make5008(env) {
    return H.capture(function unstable_createAnimatedComponentWithAllowlist(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r3 = env;
      r3 = r3[0];
      r4 = r3.default;
      r0 = void 0;
      r3 = arg2;
      r3 = Reflect.apply(r4, r0, [r3]);
      r1[1] = r3;
      r3 = r2.displayName;
      r0 = null;
      r0 = r3 != r0;
      r6 = "Anonymous";
      r5 = r6;
      if (r0) {
        r4 = r2.displayName;
        r3 = "";
        r5 = r6;
        if (!(r4 === r3)) {
          r5 = r2.displayName;
        }
      }
      r1 = make19671(r1);
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = ")";
      r2 = "Animated(";
      r2 = Reflect.apply(r4, r2, [r5, r3]);
      r1.displayName = r2;
      return r1;
    }, env);
  }

  // F19671 · AnimatedComponent
  function make19671(env) {
    return H.capture(function AnimatedComponent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r4 = env;
      r5 = env.p;
      r6 = H.scope(r5);
      r10 = arg1;
      r9 = r10.ref;
      r16 = {};
      r2 = null;
      r14 = Object.setPrototypeOf({ref: 0}, r2);
      r15 = r10;
      r8 = H.spread(r16, r15, r14);
      r1 = void 0;
      r6[0] = r1;
      r6[1] = r1;
      r7 = r4[1];
      r8 = Reflect.apply(r7, r1, [r8]);
      r11 = r8;
      r7 = H.begin(r11);
      r8 = r11;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r10 = r7;
      r0 = r10 === r1;
      r10 = void 0;
      if (!(r0)) {
        r10 = r8;
      }
      r8 = void 0;
      if (!(r0)) {
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r12 = r7;
        r3 = r12 === r1;
        r8 = void 0;
        r0 = r3;
        if (!(r3)) {
          r8 = r11;
          r0 = r3;
        }
      }
      if (!(r0)) {
        H.close(r7, false);
      }
      r7 = r5[2];
      r7 = r7.default;
      r7 = Reflect.apply(r7, r1, [r8, r9]);
      r9 = r10.passthroughAnimatedPropExplicitValues;
      r12 = r10.style;
      r6[0] = r12;
      r2 = r9 == r2;
      r13 = void 0;
      if (!(r2)) {
        r13 = r9.style;
      }
      r6[1] = r13;
      r8 = r5[3];
      r11 = r8.useMemo;
      r8 = [];
      r8[0] = r13;
      r8[1] = r12;
      r6 = make30516(r6);
      r8 = Reflect.apply(r11, r1, [r6, r8]);
      r5 = r5[4];
      r6 = r5.jsx;
      r5 = r4[0];
      r4 = {};
      r16 = r4;
      r15 = r10;
      r10 = H.spread(r16, r15);
      r16 = r4;
      r15 = r9;
      r9 = H.spread(r16, r15);
      H.own(r4, "style", r8);
      H.own(r4, "ref", r7);
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F30516
  function make30516(env) {
    return H.capture(function fn30516() {
      const get_p = env.p;
      const value = get_p[1];
      const get_default = value.default;
      const value2 = env[0];
      const value3 = env[1];
      return get_default(value2, value3);
    }, env);
  }

  return make315(void 0);
};
