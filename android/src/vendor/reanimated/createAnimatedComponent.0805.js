// Metro 805 · createAnimatedComponent
module.exports = function(H) {
  // F806
  function make806(env) {
    return H.capture(function module805(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createAnimatedComponent = make7046(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      return void 0;
    }, env);
  }

  // F7046 · createAnimatedComponent
  function make7046(env) {
    return H.capture(function createAnimatedComponent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = H.scope(env);
      r2 = arg1;
      r0[0] = r2;
      r1 = arg2;
      r0[1] = r1;
      r1 = env;
      r1 = r1[0];
      r3 = r1.default;
      r1 = H.derived(make20827(r0), r3);
      r0[3] = r1;
      r0[4] = r1;
      r6 = r2.displayName;
      if (!(r6)) {
        r6 = r2.name;
      }
      if (!(r6)) {
        r6 = "Component";
      }
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = ")";
      r3 = "AnimatedComponent(";
      r3 = Reflect.apply(r5, r3, [r6, r4]);
      H.own(r1, "displayName", r3);
      r0[2] = r1;
      r1 = r2.displayName;
      if (!(r1)) {
        r1 = r2.name;
      }
      if (!(r1)) {
        r1 = "Component";
      }
      r0 = make20828(r0);
      r0.displayName = r1;
      return r0;
    }, env);
  }

  // F20827 · AnimatedComponent
  function make20827(env) {
    return H.capture(function AnimatedComponent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r5 = r2[1];
      r0 = null;
      r1 = r5 == r0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r5.jsProps;
      }
      if (!(!(r4 == r0))) {
        r6 = r2[0];
        r4 = r6.jsProps;
      }
      r0 = r4 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r4.length;
      }
      r9 = r5;
      if (r3) {
        r3 = {};
        r14 = r3;
        r13 = r5;
        r5 = H.spread(r14, r13);
        H.own(r3, "jsProps", r4);
        r9 = r3;
      }
      r13 = arg1;
      r10 = arg2;
      r6 = new.target;
      r3 = r2[4];
      r5 = H.proto(r3);
      r14 = r2[0];
      r2 = r2[3];
      r12 = r2.displayName;
      r3 = void 0;
      r15 = r3;
      r11 = r9;
      r2 = Reflect.construct(r5, [r14, r13, r12, r11, r10], r6);
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r2 = H.isObject(r2) ? r2 : r3;
      return r2;
    }, env);
  }

  // F20828 · animatedComponent
  function make20828(env) {
    return H.capture(function animatedComponent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r1 = env.p;
      r1 = r1[1];
      r3 = r1.jsx;
      r1 = env;
      r2 = r1[2];
      r1 = {};
      r8 = r1;
      r7 = r6;
      r4 = H.spread(r8, r7);
      r4 = null;
      H.own(r1, "ref", r4);
      r5 = r6.ref;
      if (!(r5 === r4)) {
        r5 = {forwardedRef: null};
        r6 = r6.ref;
        r5.forwardedRef = r6;
        r4 = r5;
      }
      r8 = r1;
      r7 = r4;
      r4 = H.spread(r8, r7);
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  return make806(void 0);
};
