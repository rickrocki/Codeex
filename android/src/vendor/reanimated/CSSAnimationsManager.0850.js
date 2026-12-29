// Metro 850 · CSSAnimationsManager
module.exports = function(H) {
  // F851
  function make851(env) {
    return H.capture(function module850(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r1 = metroRequire;
      r3[0] = r1;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = make7247(r0); r4 = r1.prototype;
      r5 = r4;
      r6 = "hasAttachedAnimations";
      r4 = make7248(r0);
      H.own(r5, r6, r4, false);
      r6 = "update";
      r4 = make7249(r0);
      H.own(r5, r6, r4, false);
      r6 = "unmountCleanup";
      r4 = make7250(r0);
      H.own(r5, r6, r4, false);
      r6 = "apply";
      r4 = make7251(r3);
      H.own(r5, r6, r4, false);
      r6 = "detach";
      r4 = make7252(r3);
      H.own(r5, r6, r4, false);
      r6 = "registerKeyframesUsage";
      r4 = make7253(r3);
      H.own(r5, r6, r4, false);
      r6 = "unregisterKeyframesUsage";
      r4 = make7254(r3);
      H.own(r5, r6, r4, false);
      r6 = "processAnimations";
      r4 = make7255(r3);
      H.own(r5, r6, r4, false);
      r6 = "buildAnimationsMap";
      r4 = make7256(r0);
      H.own(r5, r6, r4, false);
      r4 = "getAnimationUpdates";
      r3 = make7257(r3);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7247 · CSSAnimationsManager
  function make7247(env) {
    return H.capture(function CSSAnimationsManager(arg1, arg2, arg3) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({attachedAnimations: null, appliedEventMask: 0}, get_prototype);
      const value2 = [];
      value.attachedAnimations = value2;
      value.shadowNodeWrapper = arg1;
      value.viewTag = arg2;
      value.compoundComponentName = arg3;
      return value;
    }, env);
  }

  // F7248 · hasAttachedAnimations
  function make7248(env) {
    return H.capture(function hasAttachedAnimations() {
      "use strict";
      const get_attachedAnimations = this.attachedAnimations;
      const get_length = get_attachedAnimations.length;
      return get_length > 0;
    }, env);
  }

  // F7249 · update
  function make7249(env) {
    return H.capture(function update(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arguments[1];
            r1 = void 0;
            if (!(r5 === r1)) { block = 11; continue; }
            r5 = 0;
          case 11:
            r3 = this;
            r4 = arg1;
            if (r4) { block = 32; continue; }
            r2 = r3.detach;
            r2 = Reflect.apply(r2, r3, []);
            return r1;
          case 32:
            r2 = r3.processAnimations;
            r2 = Reflect.apply(r2, r3, [r4]);
            r4 = r3.registerKeyframesUsage;
            r4 = Reflect.apply(r4, r3, [r2]);
            r4 = r3.getAnimationUpdates;
            r4 = Reflect.apply(r4, r3, [r2]);
            if (r4) { block = 93; continue; }
            r6 = r3.appliedEventMask;
            if (r5 === r6) { block = 136; continue; }
            r7 = r3.apply;
            r6 = {};
            r6 = Reflect.apply(r7, r3, [r6, r5]);
            block = 136; continue;
          case 93:
            r6 = r4.animationNames;
            if (!r6) { block = 119; continue; }
            r6 = r4.animationNames;
            r6 = r6.length;
            r0 = 0;
            if (r6 === r0) { block = 138; continue; }
          case 119:
            r3.attachedAnimations = r2;
            r2 = r3.apply;
            r2 = Reflect.apply(r2, r3, [r4, r5]);
          case 136:
            return r1;
          case 138:
            r2 = r3.detach;
            r2 = Reflect.apply(r2, r3, []);
            return r1;
        }
      }
    }, env);
  }

  // F7250 · unmountCleanup
  function make7250(env) {
    return H.capture(function unmountCleanup() {
      "use strict";
      const get_unregisterKeyframesUsage = this.unregisterKeyframesUsage;
      Reflect.apply(get_unregisterKeyframesUsage, this, []);
      return void 0;
    }, env);
  }

  // F7251 · apply
  function make7251(env) {
    return H.capture(function apply(arg1, arg2) {
      "use strict";
      this.appliedEventMask = arg2;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_applyCSSAnimations = value4.applyCSSAnimations;
      const get_shadowNodeWrapper = this.shadowNodeWrapper;
      const get_compoundComponentName = this.compoundComponentName;
      const value5 = {};
      H.spread(value5, arg1);
      H.own(value5, "eventMask", arg2);
      get_applyCSSAnimations(get_shadowNodeWrapper, get_compoundComponentName, value5);
      return void 0;
    }, env);
  }

  // F7252 · detach
  function make7252(env) {
    return H.capture(function detach() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2.hasAttachedAnimations;
      r3 = Reflect.apply(r3, r2, []);
      if (r3) {
        r3 = env;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[0];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.unregisterCSSAnimations;
        r3 = r2.viewTag;
        r3 = Reflect.apply(r4, r1, [r3]);
        r3 = r2.unregisterKeyframesUsage;
        r3 = Reflect.apply(r3, r2, []);
        r3 = [];
        r2.attachedAnimations = r3;
        r0 = 0;
        r2.appliedEventMask = r0;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F7253 · registerKeyframesUsage
  function make7253(env) {
    return H.capture(function registerKeyframesUsage(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[1] = this;
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const get_forEach = arg1.forEach;
      const value3 = make20873(scope);
      Reflect.apply(get_forEach, arg1, [value3]);
      const get_attachedAnimations = this.attachedAnimations;
      const get_forEach2 = get_attachedAnimations.forEach;
      const value4 = make20874(scope);
      Reflect.apply(get_forEach2, get_attachedAnimations, [value4]);
      return void 0;
    }, env);
  }

  // F7254 · unregisterKeyframesUsage
  function make7254(env) {
    return H.capture(function unregisterKeyframesUsage() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const get_attachedAnimations = this.attachedAnimations;
      const get_forEach = get_attachedAnimations.forEach;
      const value = make20875(scope);
      Reflect.apply(get_forEach, get_attachedAnimations, [value]);
      return void 0;
    }, env);
  }

  // F7255 · processAnimations
  function make7255(env) {
    return H.capture(function processAnimations(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_createSingleCSSAnimationProperties = value4.createSingleCSSAnimationProperties;
      const value5 = get_createSingleCSSAnimationProperties(arg1);
      const get_map = value5.map;
      const value6 = make20876(env);
      return Reflect.apply(get_map, value5, [value6]);
    }, env);
  }

  // F7256 · buildAnimationsMap
  function make7256(env) {
    return H.capture(function buildAnimationsMap(arg1) {
      "use strict";
      const get_reduceRight = arg1.reduceRight;
      const value = {};
      const value2 = make20877(void 0);
      return Reflect.apply(get_reduceRight, arg1, [value2, value]);
    }, env);
  }

  // F7257 · getAnimationUpdates
  function make7257(env) {
    return H.capture(function getAnimationUpdates(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = this;
      r2 = H.scope(env);
      r2[6] = r6;
      r7 = arg1;
      r4 = {};
      r2[1] = r4;
      r3 = {};
      r2[2] = r3;
      r1 = r6.attachedAnimations;
      r5 = r1.length;
      r1 = r7.length;
      r0 = r5 !== r1;
      r2[3] = r0;
      r0 = false;
      r2[4] = r0;
      r2[5] = r0;
      r5 = r6.buildAnimationsMap;
      r1 = r6.attachedAnimations;
      r1 = Reflect.apply(r5, r6, [r1]);
      r2[0] = r1;
      r5 = r7.forEach;
      r1 = make20878(r2);
      r1 = Reflect.apply(r5, r7, [r1]);
      r1 = {};
      r0 = r2[3];
      if (r0) {
        r6 = r7.map;
        r0 = void 0;
        r5 = make20879(r0);
        r5 = Reflect.apply(r6, r7, [r5]);
        r1.animationNames = r5;
      }
      r0 = r2[4];
      if (r0) {
        r1.newAnimationSettings = r4;
      }
      r0 = r2[5];
      if (r0) {
        r1.settingsUpdates = r3;
      }
      r0 = r2[4];
      if (!(r0)) {
        r0 = r2[5];
        if (!(r0)) {
          r0 = r2[3];
          if (!(r0)) {
            r0 = null;
            return r0;
          }
        }
      }
      return r1;
    }, env);
  }

  // F20873
  function make20873(env) {
    return H.capture(function fn20873(arg1) {
      "use strict";
      const get_keyframesRule = arg1.keyframesRule;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_cssKeyframesRegistry = value4.cssKeyframesRegistry;
      const get_add = get_cssKeyframesRegistry.add;
      const value5 = env[1];
      const get_viewTag = value5.viewTag;
      const get_compoundComponentName = value5.compoundComponentName;
      Reflect.apply(get_add, get_cssKeyframesRegistry, [get_keyframesRule, get_viewTag, get_compoundComponentName]);
      const value6 = env[0];
      const get_add2 = value6.add;
      const get_name = get_keyframesRule.name;
      Reflect.apply(get_add2, value6, [get_name]);
      return void 0;
    }, env);
  }

  // F20874
  function make20874(env) {
    return H.capture(function fn20874(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = arg1;
      r2 = r2.keyframesRule;
      r5 = r2.name;
      r3 = r1[0];
      r2 = r3.has;
      r2 = Reflect.apply(r2, r3, [r5]);
      if (!(r2)) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[1];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r4 = r2.cssKeyframesRegistry;
        r3 = r4.remove;
        r1 = r1[1];
        r2 = r1.viewTag;
        r1 = r1.compoundComponentName;
        r1 = Reflect.apply(r3, r4, [r5, r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20875
  function make20875(env) {
    return H.capture(function fn20875(arg1) {
      "use strict";
      const get_keyframesRule = arg1.keyframesRule;
      const get_name = get_keyframesRule.name;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_cssKeyframesRegistry = value4.cssKeyframesRegistry;
      const get_remove = get_cssKeyframesRegistry.remove;
      const value5 = env[0];
      const get_viewTag = value5.viewTag;
      const get_compoundComponentName = value5.compoundComponentName;
      Reflect.apply(get_remove, get_cssKeyframesRegistry, [get_name, get_viewTag, get_compoundComponentName]);
      return void 0;
    }, env);
  }

  // F20876
  function make20876(env) {
    return H.capture(function fn20876(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r5 = arg1;
      r10 = r5.animationName;
      r6 = r2[0];
      r4 = r2[1];
      r2 = r4[1];
      r0 = void 0;
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.CSSKeyframesRuleImpl;
      r1 = r10 instanceof r2;
      r3 = r10;
      if (!(r1)) {
        r2 = globalThis;
        r7 = H.globalValue("JSON");
        r2 = r7.stringify;
        r9 = Reflect.apply(r2, r7, [r10]);
        r2 = r4[1];
        r2 = Reflect.apply(r6, r0, [r2]);
        r7 = r2.cssKeyframesRegistry;
        r2 = r7.get;
        r2 = Reflect.apply(r2, r7, [r9]);
        r1 = null;
        if (!(!(r2 == r1))) {
          r7 = r4[1];
          r7 = Reflect.apply(r6, r0, [r7]);
          r7 = r7.CSSKeyframesRuleImpl;
          r8 = void 0;
          r13 = r8;
          r12 = r10;
          r11 = r9;
          r7 = Reflect.construct(r7, [r12, r11]);
          r2 = H.isObject(r7) ? r7 : r8;
        }
        r3 = r2;
      }
      r2 = {normalizedSettings: null, keyframesRule: null};
      r4 = r4[2];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.normalizeSingleCSSAnimationSettings;
      r4 = Reflect.apply(r4, r0, [r5]);
      r2.normalizedSettings = r4;
      r2.keyframesRule = r3;
      return r2;
    }, env);
  }

  // F20877
  function make20877(env) {
    return H.capture(function fn20877(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = arg1;
      r3 = arg2;
      r1 = r3.keyframesRule;
      r1 = r1.name;
      r2 = r0[r1];
      if (!(r2)) {
        r2 = [];
        r2[0] = r3;
        r0[r1] = r2;
      } else {
        r2 = r0[r1];
        r1 = r2.push;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F20878
  function make20878(env) {
    return H.capture(function fn20878(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = arg1;
      r6 = r4.keyframesRule;
      r7 = r4.normalizedSettings;
      r5 = r3[0];
      r4 = r6.name;
      r8 = r5[r4];
      r1 = null;
      r2 = r8 == r1;
      r1 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r5 = r8.pop;
        r4 = Reflect.apply(r5, r8, []);
      }
      r5 = arg2;
      if (!(r4)) {
        r2 = true;
        r3[4] = r2;
        r3[3] = r2;
        r8 = r3[1];
        r8[r5] = r7;
        return r1;
      }
      r2 = r3[3];
      if (!(r2)) {
        r8 = r3[6];
        r8 = r8.attachedAnimations;
        r8 = r8[r5];
        r8 = r8.keyframesRule;
        r8 = r8.name;
        r6 = r6.name;
        r2 = r8 !== r6;
        r3[3] = r2;
      }
      r6 = env.p;
      r8 = r6[0];
      r6 = r6[1];
      r6 = r6[2];
      r6 = Reflect.apply(r8, r1, [r6]);
      r6 = r6.getAnimationSettingsUpdates;
      r4 = r4.normalizedSettings;
      r4 = Reflect.apply(r6, r1, [r4, r7]);
      r6 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.keys;
      r6 = Reflect.apply(r6, r7, [r4]);
      r6 = r6.length;
      r0 = 0;
      if (!(!(r6 > r0))) {
        r2 = true;
        r3[5] = r2;
        r3 = r3[2];
        r3[r5] = r4;
      }
      return r1;
    }, env);
  }

  // F20879
  function make20879(env) {
    return H.capture(function fn20879(arg1) {
      "use strict";
      const get_keyframesRule = arg1.keyframesRule;
      return get_keyframesRule.name;
    }, env);
  }

  return make851(void 0);
};
