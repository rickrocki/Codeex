// Metro 619 · BaseAnimationBuilder
module.exports = function(H) {
  // F620
  function make620(env) {
    return H.capture(function module619(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.BaseAnimationBuilder = r0;
      r1 = {code: "(function pnpm_BaseAnimationBuilderTs1(delay,animation){let[withDelay,reduceMotion]=this.__closure;return withDelay(delay,animation,reduceMotion);})"};
      r3[2] = r1;
      r1 = {code: "(function pnpm_BaseAnimationBuilderTs2(_,animation){let[getReduceMotionFromConfig,reduceMotion]=this.__closure;animation.reduceMotion=getReduceMotionFromConfig(reduceMotion);return animation;})"};
      r3[3] = r1;
      r1 = make6084(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "duration";
      r4 = make6085(r0);
      H.own(r1, r6, r4, false);
      r4 = make6086(r0);
      H.own(r5, r6, r4, false);
      r6 = "delay";
      r4 = make6087(r0);
      H.own(r1, r6, r4, false);
      r4 = make6088(r0);
      H.own(r5, r6, r4, false);
      r6 = "withCallback";
      r4 = make6089(r0);
      H.own(r1, r6, r4, false);
      r4 = make6090(r0);
      H.own(r5, r6, r4, false);
      r6 = "reduceMotion";
      r4 = make6091(r0);
      H.own(r1, r6, r4, false);
      r4 = make6092(r0);
      H.own(r5, r6, r4, false);
      r6 = "getDuration";
      r4 = make6093(r0);
      H.own(r1, r6, r4, false);
      r4 = make6094(r0);
      H.own(r5, r6, r4, false);
      r6 = "randomDelay";
      r4 = make6095(r0);
      H.own(r1, r6, r4, false);
      r4 = make6096(r0);
      H.own(r5, r6, r4, false);
      r6 = "getDelay";
      r4 = make6097(r0);
      H.own(r5, r6, r4, false);
      r6 = "getReduceMotion";
      r4 = make6098(r0);
      H.own(r5, r6, r4, false);
      r4 = "getDelayFunction";
      r3 = make6099(r3);
      H.own(r5, r4, r3, false);
      r4 = "build";
      r3 = make6100(r0);
      H.own(r1, r4, r3, false);
      r2.BaseAnimationBuilder = r1;
      return r0;
    }, env);
  }

  // F6084 · BaseAnimationBuilder
  function make6084(env) {
    return H.capture(function BaseAnimationBuilder() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({reduceMotionV: null, randomizeDelay: false, build: null}, get_prototype);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_ReduceMotion = value5.ReduceMotion;
      const get_System = get_ReduceMotion.System;
      value.reduceMotionV = get_System;
      value.build = make20279(void 0);
      return value;
    }, env);
  }

  // F6085 · duration
  function make6085(env) {
    return H.capture(function duration(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_duration = value.duration;
      return Reflect.apply(get_duration, value, [arg1]);
    }, env);
  }

  // F6086 · duration
  function make6086(env) {
    return H.capture(function duration(arg1) {
      "use strict";
      this.durationV = arg1;
      return this;
    }, env);
  }

  // F6087 · delay
  function make6087(env) {
    return H.capture(function delay(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_delay = value.delay;
      return Reflect.apply(get_delay, value, [arg1]);
    }, env);
  }

  // F6088 · delay
  function make6088(env) {
    return H.capture(function delay(arg1) {
      "use strict";
      this.delayV = arg1;
      return this;
    }, env);
  }

  // F6089 · withCallback
  function make6089(env) {
    return H.capture(function withCallback(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_withCallback = value.withCallback;
      return Reflect.apply(get_withCallback, value, [arg1]);
    }, env);
  }

  // F6090 · withCallback
  function make6090(env) {
    return H.capture(function withCallback(arg1) {
      "use strict";
      this.callbackV = arg1;
      return this;
    }, env);
  }

  // F6091 · reduceMotion
  function make6091(env) {
    return H.capture(function reduceMotion(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_reduceMotion = value.reduceMotion;
      return Reflect.apply(get_reduceMotion, value, [arg1]);
    }, env);
  }

  // F6092 · reduceMotion
  function make6092(env) {
    return H.capture(function reduceMotion(arg1) {
      "use strict";
      this.reduceMotionV = arg1;
      return this;
    }, env);
  }

  // F6093 · getDuration
  function make6093(env) {
    return H.capture(function getDuration() {
      "use strict";
      return 300;
    }, env);
  }

  // F6094 · getDuration
  function make6094(env) {
    return H.capture(function getDuration() {
      "use strict";
      var r0, r1, r2;
      r2 = this;
      r2 = r2.durationV;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 300;
      }
      return r2;
    }, env);
  }

  // F6095 · randomDelay
  function make6095(env) {
    return H.capture(function randomDelay() {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_randomDelay = value.randomDelay;
      return Reflect.apply(get_randomDelay, value, []);
    }, env);
  }

  // F6096 · randomDelay
  function make6096(env) {
    return H.capture(function randomDelay() {
      "use strict";
      this.randomizeDelay = true;
      return this;
    }, env);
  }

  // F6097 · getDelay
  function make6097(env) {
    return H.capture(function getDelay() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = this;
      r2 = r3.randomizeDelay;
      if (!(r2)) {
        r2 = r3.delayV;
        r1 = null;
        if (!(!(r2 == r1))) {
          r2 = 0;
        }
      } else {
        r4 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.random;
        r4 = Reflect.apply(r4, r5, []);
        r3 = r3.delayV;
        r1 = null;
        if (!(!(r3 == r1))) {
          r3 = 1000;
        }
        r2 = r4 * r3;
      }
      return r2;
    }, env);
  }

  // F6098 · getReduceMotion
  function make6098(env) {
    return H.capture(function getReduceMotion() {
      "use strict";
      return this.reduceMotionV;
    }, env);
  }

  // F6099 · getDelayFunction
  function make6099(env) {
    return H.capture(function getDelayFunction() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r6 = this;
      r4 = r6.randomizeDelay;
      if (!(r4)) {
        r4 = r6.delayV;
      }
      r7 = env;
      r5 = r6.getReduceMotion;
      r5 = Reflect.apply(r5, r6, []);
      if (!(r4)) {
        r4 = r7[3];
        r6 = [];
        r6[0] = r4;
        r8 = r7[0];
        r4 = r7[1];
        r4 = r4[2];
        r2 = void 0;
        r4 = Reflect.apply(r8, r2, [r4]);
        r4 = r4.getReduceMotionFromConfig;
        r6[1] = r4;
        r6[2] = r5;
        r4 = H.scope(null);
        r4[0] = r2;
        r4[1] = r2;
        r11 = r6;
        r8 = H.begin(r11);
        r6 = r11;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r6 = r8;
        r1 = r6 === r2;
        r6 = void 0;
        if (!(r1)) {
          r6 = r9;
        }
        r10 = void 0;
        if (!(r1)) {
          r9 = r11;
          step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
          r12 = r8;
          r3 = r12 === r2;
          r10 = void 0;
          r1 = r3;
          if (!(r3)) {
            r10 = r9;
            r1 = r3;
          }
        }
        r4[0] = r10;
        r9 = void 0;
        if (!(r1)) {
          step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
          r12 = r8;
          r3 = r12 === r2;
          r9 = void 0;
          r1 = r3;
          if (!(r3)) {
            r9 = r11;
            r1 = r3;
          }
        }
        r4[1] = r9;
        if (!(r1)) {
          H.close(r8, false);
        }
        r4 = make30810(r4);
        r8 = [];
        r8[0] = r10;
        r8[1] = r9;
        r4.__closure = r8;
        r0 = 12952362396931.0;
        r4.__workletHash = r0;
        r4.__initData = r6;
      } else {
        r8 = r7[2];
        r6 = [];
        r6[0] = r8;
        r8 = r7[0];
        r7 = r7[1];
        r7 = r7[1];
        r2 = void 0;
        r7 = Reflect.apply(r8, r2, [r7]);
        r7 = r7.withDelay;
        r6[1] = r7;
        r6[2] = r5;
        r5 = H.scope(null);
        r5[0] = r2;
        r5[1] = r2;
        r10 = r6;
        r7 = H.begin(r10);
        r6 = r10;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r6 = r7;
        r1 = r6 === r2;
        r6 = void 0;
        if (!(r1)) {
          r6 = r8;
        }
        r9 = void 0;
        if (!(r1)) {
          r8 = r10;
          step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
          r11 = r7;
          r3 = r11 === r2;
          r9 = void 0;
          r1 = r3;
          if (!(r3)) {
            r9 = r8;
            r1 = r3;
          }
        }
        r5[0] = r9;
        r8 = void 0;
        if (!(r1)) {
          step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
          r11 = r7;
          r3 = r11 === r2;
          r8 = void 0;
          r1 = r3;
          if (!(r3)) {
            r8 = r10;
            r1 = r3;
          }
        }
        r5[1] = r8;
        if (!(r1)) {
          H.close(r7, false);
        }
        r5 = make30809(r5);
        r7 = [];
        r7[0] = r9;
        r7[1] = r8;
        r5.__closure = r7;
        r0 = 2438928338111.0;
        r5.__workletHash = r0;
        r5.__initData = r6;
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F6100 · build
  function make6100(env) {
    return H.capture(function build() {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_build = value.build;
      return Reflect.apply(get_build, value, []);
    }, env);
  }

  // F20279 · build
  function make20279(env) {
    return H.capture(function build() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] Unimplemented method in child class."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F30809 · pnpm_BaseAnimationBuilderTs1
  function make30809(env) {
    return H.capture(function pnpm_BaseAnimationBuilderTs1(arg1, arg2) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      return value(arg1, arg2, value2);
    }, env);
  }

  // F30810 · pnpm_BaseAnimationBuilderTs2
  function make30810(env) {
    return H.capture(function pnpm_BaseAnimationBuilderTs2(arg1, arg2) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value(value2);
      arg2.reduceMotion = value3;
      return arg2;
    }, env);
  }

  return make620(void 0);
};
