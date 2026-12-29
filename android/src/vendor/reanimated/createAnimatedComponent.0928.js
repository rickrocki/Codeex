// Metro 928 · createAnimatedComponent
module.exports = function(H) {
  // F929
  function make929(env) {
    return H.capture(function module928(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createAnimatedComponent = make7449(scope);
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

  // F7449 · createAnimatedComponent
  function make7449(env) {
    return H.capture(function createAnimatedComponent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = H.scope(env);
      r2 = arg1;
      r0[0] = r2;
      r1 = env;
      r1 = r1[0];
      r3 = r1.default;
      r1 = H.derived(make21013(r0), r3);
      r0[2] = r1;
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
      r0[1] = r1;
      r1 = r2.displayName;
      if (!(r1)) {
        r1 = r2.name;
      }
      if (!(r1)) {
        r1 = "Component";
      }
      r0 = make21014(r0);
      r0.displayName = r1;
      return r0;
    }, env);
  }

  // F21013 · AnimatedComponent
  function make21013(env) {
    return H.capture(function AnimatedComponent(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[2];
      const value2 = H.proto(value);
      const value3 = env[0];
      const value4 = Reflect.construct(value2, [value3, arg1], get_target);
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      return H.isObject(value4) ? value4 : void 0;
    }, env);
  }

  // F21014 · animatedComponent
  function make21014(env) {
    return H.capture(function animatedComponent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r1 = env.p;
      r1 = r1[1];
      r3 = r1.jsx;
      r1 = env;
      r2 = r1[1];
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

  return make929(void 0);
};
