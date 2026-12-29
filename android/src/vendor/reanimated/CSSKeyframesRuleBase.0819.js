// Metro 819 · CSSKeyframesRuleBase
module.exports = function(H) {
  // F820
  function make820(env) {
    return H.capture(function module819(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = H.scope(env);
      r2 = metroRequire;
      r4[0] = r2;
      r3 = exports;
      r2 = dependencies;
      r4[1] = r2;
      r2 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r6, r7, [r3, r5, r2]);
      r1 = void 0;
      r3.default = r1;
      r4[2] = r1;
      r2 = make7127(r4); r5 = r2.prototype;
      r7 = r5;
      r6 = "cssRules";
      r5 = make7128(r1);
      H.accessors(r7, r6, r5, r1, false);
      r6 = "cssText";
      r5 = make7129(r1);
      H.accessors(r7, r6, r5, r1, false);
      r6 = "length";
      r5 = make7130(r1);
      H.accessors(r7, r6, r5, r1, false);
      r6 = "name";
      r5 = make7131(r1);
      H.accessors(r7, r6, r5, r1, false);
      r6 = "generateNextKeyframeName";
      r5 = make7132(r4);
      H.own(r2, r6, r5, false);
      r4[2] = r2;
      r0 = 0;
      H.own(r2, "currentAnimationID", r0);
      r3.default = r2;
      return r1;
    }, env);
  }

  // F7127 · CSSKeyframesRuleBase
  function make7127(env) {
    return H.capture(function CSSKeyframesRuleBase(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = new.target;
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r5 = arg1;
      r3 = arg2;
      r1.cssRules_ = r5;
      r0 = null;
      if (!(!(r3 == r0))) {
        r2 = globalThis;
        r4 = H.globalValue("JSON");
        r2 = r4.stringify;
        r3 = Reflect.apply(r2, r4, [r5]);
      }
      r2 = env;
      r1.cssText_ = r3;
      r3 = globalThis;
      r4 = H.globalValue("Object");
      r3 = r4.keys;
      r3 = Reflect.apply(r3, r4, [r5]);
      r3 = r3.length;
      r1.length_ = r3;
      r3 = r2[2];
      r2 = r3.generateNextKeyframeName;
      r2 = Reflect.apply(r2, r3, []);
      r1.name_ = r2;
      return r1;
    }, env);
  }

  // F7128 · get cssRules
  function make7128(env) {
    return H.capture(function fn7128() {
      "use strict";
      return this.cssRules_;
    }, env);
  }

  // F7129 · get cssText
  function make7129(env) {
    return H.capture(function fn7129() {
      "use strict";
      return this.cssText_;
    }, env);
  }

  // F7130 · get length
  function make7130(env) {
    return H.capture(function fn7130() {
      "use strict";
      return this.length_;
    }, env);
  }

  // F7131 · get name
  function make7131(env) {
    return H.capture(function fn7131() {
      "use strict";
      return this.name_;
    }, env);
  }

  // F7132 · generateNextKeyframeName
  function make7132(env) {
    return H.capture(function generateNextKeyframeName() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ANIMATION_NAME_PREFIX = value4.ANIMATION_NAME_PREFIX;
      const value5 = env[2];
      const get_currentAnimationID = value5.currentAnimationID;
      const value6 = H.numeric(get_currentAnimationID);
      const value7 = H.inc(value6);
      value5.currentAnimationID = value7;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_ANIMATION_NAME_PREFIX, value6]);
    }, env);
  }

  return make820(void 0);
};
