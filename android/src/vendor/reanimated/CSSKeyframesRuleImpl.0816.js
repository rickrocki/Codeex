// Metro 816 · CSSKeyframesRuleImpl
module.exports = function(H) {
  // F817
  function make817(env) {
    return H.capture(function module816(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r4 = metroRequire;
      r3[0] = r4;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r2, r6, r5]);
      r0 = void 0;
      r2.default = r0;
      r1 = r1[0];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.CSSKeyframesRuleBase;
      r1 = H.derived(make7119(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "getNormalizedKeyframesConfig";
      r4 = make7120(r3);
      H.own(r6, r5, r4, false);
      r3[2] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7119 · CSSKeyframesRuleImpl
  function make7119(env) {
    return H.capture(function CSSKeyframesRuleImpl(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[2];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1, arg2], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const value5 = {};
      H.own(value4, "normalizedKeyframesCache_", value5);
      return value4;
    }, env);
  }

  // F7120 · getNormalizedKeyframesConfig
  function make7120(env) {
    return H.capture(function getNormalizedKeyframesConfig(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = this;
      r2 = arg1;
      r4 = r1.normalizedKeyframesCache_;
      r3 = r4[r2];
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = env;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[1];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r5 = r3.normalizeAnimationKeyframes;
        r3 = r1.cssRules;
        r3 = Reflect.apply(r5, r0, [r3, r2]);
        r4[r2] = r3;
      }
      r1 = r1.normalizedKeyframesCache_;
      r1 = r1[r2];
      return r1;
    }, env);
  }

  return make817(void 0);
};
