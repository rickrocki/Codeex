// Metro 763 · StretchInX
module.exports = function(H) {
  // F764
  function make764(env) {
    return H.capture(function module763(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.StretchInX = r0;
      r2.StretchInY = r0;
      r2.StretchOutX = r0;
      r2.StretchOutY = r0;
      r5 = {code: "(function pnpm_StretchTs1(){let[animateTransformToValues,targetValues,animationAndConfig,delayFunction,delay,pickTransformValues,initialValues,callback]=this.__closure;return{animations:{transform:animateTransformToValues([{scaleX:1}],targetValues,animationAndConfig,delayFunction,delay)},initialValues:{transform:pickTransformValues([{scaleX:0}],initialValues)},callback:callback};})"};
      r3[2] = r5;
      r3[6] = r0;
      r5 = r1[0];
      r5 = Reflect.apply(r4, r0, [r5]);
      r6 = r5.ComplexAnimationBuilder;
      r6 = H.derived(make6796(r3), r6); r5 = r6.prototype;
      r5 = "createInstance";
      r7 = make6797(r3);
      H.own(r6, r5, r7, false);
      r3[6] = r6;
      r3[12] = r6;
      r7 = "StretchInX";
      H.own(r6, "presetName", r7);
      r2.StretchInX = r6;
      r6 = {code: "(function pnpm_StretchTs2(){let[animateTransformToValues,targetValues,animationAndConfig,delayFunction,delay,pickTransformValues,initialValues,callback]=this.__closure;return{animations:{transform:animateTransformToValues([{scaleY:1}],targetValues,animationAndConfig,delayFunction,delay)},initialValues:{transform:pickTransformValues([{scaleY:0}],initialValues)},callback:callback};})"};
      r3[3] = r6;
      r3[8] = r0;
      r6 = r1[0];
      r6 = Reflect.apply(r4, r0, [r6]);
      r7 = r6.ComplexAnimationBuilder;
      r6 = H.derived(make6798(r3), r7);
      r7 = make6799(r3);
      H.own(r6, r5, r7, false);
      r3[8] = r6;
      r3[10] = r6;
      r7 = "StretchInY";
      H.own(r6, "presetName", r7);
      r2.StretchInY = r6;
      r6 = {code: "(function pnpm_StretchTs3(){let[animateTransformToValues,targetValues,animationAndConfig,delayFunction,delay,pickTransformValues,initialValues,callback]=this.__closure;return{animations:{transform:animateTransformToValues([{scaleX:0}],targetValues,animationAndConfig,delayFunction,delay)},initialValues:{transform:pickTransformValues([{scaleX:1}],initialValues)},callback:callback};})"};
      r3[4] = r6;
      r3[9] = r0;
      r6 = r1[0];
      r6 = Reflect.apply(r4, r0, [r6]);
      r7 = r6.ComplexAnimationBuilder;
      r6 = H.derived(make6800(r3), r7);
      r7 = make6801(r3);
      H.own(r6, r5, r7, false);
      r3[9] = r6;
      r3[11] = r6;
      r7 = "StretchOutX";
      H.own(r6, "presetName", r7);
      r2.StretchOutX = r6;
      r6 = {code: "(function pnpm_StretchTs4(){let[animateTransformToValues,targetValues,animationAndConfig,delayFunction,delay,pickTransformValues,initialValues,callback]=this.__closure;return{animations:{transform:animateTransformToValues([{scaleY:0}],targetValues,animationAndConfig,delayFunction,delay)},initialValues:{transform:pickTransformValues([{scaleY:1}],initialValues)},callback:callback};})"};
      r3[5] = r6;
      r3[7] = r0;
      r1 = r1[0];
      r1 = Reflect.apply(r4, r0, [r1]);
      r4 = r1.ComplexAnimationBuilder;
      r1 = H.derived(make6802(r3), r4);
      r4 = make6803(r3);
      H.own(r1, r5, r4, false);
      r3[7] = r1;
      r3[13] = r1;
      r3 = "StretchOutY";
      H.own(r1, "presetName", r3);
      r2.StretchOutY = r1;
      return r0;
    }, env);
  }

  // F6796 · StretchInX
  function make6796(env) {
    return H.capture(function StretchInX() {
      "use strict";
      const value = env[12];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_build = make20739(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6797 · createInstance
  function make6797(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[6];
      return Reflect.construct(value, []);
    }, env);
  }

  // F6798 · StretchInY
  function make6798(env) {
    return H.capture(function StretchInY() {
      "use strict";
      const value = env[10];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_build = make20740(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6799 · createInstance
  function make6799(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[8];
      return Reflect.construct(value, []);
    }, env);
  }

  // F6800 · StretchOutX
  function make6800(env) {
    return H.capture(function StretchOutX() {
      "use strict";
      const value = env[11];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_build = make20741(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6801 · createInstance
  function make6801(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[9];
      return Reflect.construct(value, []);
    }, env);
  }

  // F6802 · StretchOutY
  function make6802(env) {
    return H.capture(function StretchOutY() {
      "use strict";
      const value = env[13];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_build = make20742(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6803 · createInstance
  function make6803(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[7];
      return Reflect.construct(value, []);
    }, env);
  }

  // F20739 · build
  function make20739(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r4 = env;
      r5 = r4[0];
      r4 = r5.getDelayFunction;
      r10 = Reflect.apply(r4, r5, []);
      r4 = r5.getAnimationAndConfig;
      r11 = Reflect.apply(r4, r5, []);
      r4 = r5.getDelay;
      r9 = Reflect.apply(r4, r5, []);
      r4 = r5.callbackV;
      r6 = r5.initialValues;
      r12 = r5.targetValues;
      r7 = env.p;
      r8 = r7[2];
      r5 = [];
      r5[0] = r8;
      r8 = r7[0];
      r7 = r7[1];
      r13 = r7[1];
      r2 = void 0;
      r13 = Reflect.apply(r8, r2, [r13]);
      r13 = r13.animateTransformToValues;
      r5[1] = r13;
      r5[2] = r12;
      r5[3] = r11;
      r5[4] = r10;
      r5[5] = r9;
      r7 = r7[1];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.pickTransformValues;
      r5[6] = r7;
      r5[7] = r6;
      r5[8] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r15 = r5;
      r6 = H.begin(r15);
      r5 = r15;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r14 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r7;
          r1 = r3;
        }
      }
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r7;
          r1 = r3;
        }
      }
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r7;
          r1 = r3;
        }
      }
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r7;
          r1 = r3;
        }
      }
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r7;
          r1 = r3;
        }
      }
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r7;
          r1 = r3;
        }
      }
      r4[5] = r9;
      r8 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r16 = r6;
        r3 = r16 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[6] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
        r16 = r6;
        r3 = r16 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r15;
          r1 = r3;
        }
      }
      r4[7] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make36152(r4);
      r6 = [];
      r6[0] = r14;
      r6[1] = r13;
      r6[2] = r12;
      r6[3] = r11;
      r6[4] = r10;
      r6[5] = r9;
      r6[6] = r8;
      r6[7] = r7;
      r4.__closure = r6;
      r0 = 15708738579684.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F20740 · build
  function make20740(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r4 = env;
      r5 = r4[0];
      r4 = r5.getDelayFunction;
      r10 = Reflect.apply(r4, r5, []);
      r4 = r5.getAnimationAndConfig;
      r11 = Reflect.apply(r4, r5, []);
      r4 = r5.getDelay;
      r9 = Reflect.apply(r4, r5, []);
      r4 = r5.callbackV;
      r6 = r5.initialValues;
      r12 = r5.targetValues;
      r7 = env.p;
      r8 = r7[3];
      r5 = [];
      r5[0] = r8;
      r8 = r7[0];
      r7 = r7[1];
      r13 = r7[1];
      r2 = void 0;
      r13 = Reflect.apply(r8, r2, [r13]);
      r13 = r13.animateTransformToValues;
      r5[1] = r13;
      r5[2] = r12;
      r5[3] = r11;
      r5[4] = r10;
      r5[5] = r9;
      r7 = r7[1];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.pickTransformValues;
      r5[6] = r7;
      r5[7] = r6;
      r5[8] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r15 = r5;
      r6 = H.begin(r15);
      r5 = r15;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r14 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r7;
          r1 = r3;
        }
      }
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r7;
          r1 = r3;
        }
      }
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r7;
          r1 = r3;
        }
      }
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r7;
          r1 = r3;
        }
      }
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r7;
          r1 = r3;
        }
      }
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r7;
          r1 = r3;
        }
      }
      r4[5] = r9;
      r8 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r16 = r6;
        r3 = r16 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[6] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
        r16 = r6;
        r3 = r16 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r15;
          r1 = r3;
        }
      }
      r4[7] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make36153(r4);
      r6 = [];
      r6[0] = r14;
      r6[1] = r13;
      r6[2] = r12;
      r6[3] = r11;
      r6[4] = r10;
      r6[5] = r9;
      r6[6] = r8;
      r6[7] = r7;
      r4.__closure = r6;
      r0 = 16026484333159.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F20741 · build
  function make20741(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r4 = env;
      r5 = r4[0];
      r4 = r5.getDelayFunction;
      r10 = Reflect.apply(r4, r5, []);
      r4 = r5.getAnimationAndConfig;
      r11 = Reflect.apply(r4, r5, []);
      r4 = r5.getDelay;
      r9 = Reflect.apply(r4, r5, []);
      r4 = r5.callbackV;
      r6 = r5.initialValues;
      r12 = r5.targetValues;
      r7 = env.p;
      r8 = r7[4];
      r5 = [];
      r5[0] = r8;
      r8 = r7[0];
      r7 = r7[1];
      r13 = r7[1];
      r2 = void 0;
      r13 = Reflect.apply(r8, r2, [r13]);
      r13 = r13.animateTransformToValues;
      r5[1] = r13;
      r5[2] = r12;
      r5[3] = r11;
      r5[4] = r10;
      r5[5] = r9;
      r7 = r7[1];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.pickTransformValues;
      r5[6] = r7;
      r5[7] = r6;
      r5[8] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r15 = r5;
      r6 = H.begin(r15);
      r5 = r15;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r14 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r7;
          r1 = r3;
        }
      }
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r7;
          r1 = r3;
        }
      }
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r7;
          r1 = r3;
        }
      }
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r7;
          r1 = r3;
        }
      }
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r7;
          r1 = r3;
        }
      }
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r7;
          r1 = r3;
        }
      }
      r4[5] = r9;
      r8 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r16 = r6;
        r3 = r16 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[6] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
        r16 = r6;
        r3 = r16 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r15;
          r1 = r3;
        }
      }
      r4[7] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make36154(r4);
      r6 = [];
      r6[0] = r14;
      r6[1] = r13;
      r6[2] = r12;
      r6[3] = r11;
      r6[4] = r10;
      r6[5] = r9;
      r6[6] = r8;
      r6[7] = r7;
      r4.__closure = r6;
      r0 = 17223591969446.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F20742 · build
  function make20742(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r4 = env;
      r5 = r4[0];
      r4 = r5.getDelayFunction;
      r10 = Reflect.apply(r4, r5, []);
      r4 = r5.getAnimationAndConfig;
      r11 = Reflect.apply(r4, r5, []);
      r4 = r5.getDelay;
      r9 = Reflect.apply(r4, r5, []);
      r4 = r5.callbackV;
      r6 = r5.initialValues;
      r12 = r5.targetValues;
      r7 = env.p;
      r8 = r7[5];
      r5 = [];
      r5[0] = r8;
      r8 = r7[0];
      r7 = r7[1];
      r13 = r7[1];
      r2 = void 0;
      r13 = Reflect.apply(r8, r2, [r13]);
      r13 = r13.animateTransformToValues;
      r5[1] = r13;
      r5[2] = r12;
      r5[3] = r11;
      r5[4] = r10;
      r5[5] = r9;
      r7 = r7[1];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.pickTransformValues;
      r5[6] = r7;
      r5[7] = r6;
      r5[8] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r15 = r5;
      r6 = H.begin(r15);
      r5 = r15;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r14 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r7;
          r1 = r3;
        }
      }
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r7;
          r1 = r3;
        }
      }
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r7;
          r1 = r3;
        }
      }
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r7;
          r1 = r3;
        }
      }
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r7;
          r1 = r3;
        }
      }
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r7;
          r1 = r3;
        }
      }
      r4[5] = r9;
      r8 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r16 = r6;
        r3 = r16 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[6] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
        r16 = r6;
        r3 = r16 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r15;
          r1 = r3;
        }
      }
      r4[7] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make36155(r4);
      r6 = [];
      r6[0] = r14;
      r6[1] = r13;
      r6[2] = r12;
      r6[3] = r11;
      r6[4] = r10;
      r6[5] = r9;
      r6[6] = r8;
      r6[7] = r7;
      r4.__closure = r6;
      r0 = 3163491207585.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F36152 · pnpm_StretchTs1
  function make36152(env) {
    return H.capture(function pnpm_StretchTs1() {
      "use strict";
      const value = {animations: null, initialValues: null, callback: null};
      const value2 = {transform: null};
      const value3 = env[0];
      const value4 = [];
      const value5 = {scaleX: 1};
      value4[0] = value5;
      const value6 = env[1];
      const value7 = env[2];
      const value8 = env[3];
      const value9 = env[4];
      const value10 = value3(value4, value6, value7, value8, value9);
      value2.transform = value10;
      value.animations = value2;
      const value11 = {transform: null};
      const value12 = env[5];
      const value13 = [];
      const value14 = {scaleX: 0};
      value13[0] = value14;
      const value15 = env[6];
      const value16 = value12(value13, value15);
      value11.transform = value16;
      value.initialValues = value11;
      const value17 = env[7];
      value.callback = value17;
      return value;
    }, env);
  }

  // F36153 · pnpm_StretchTs2
  function make36153(env) {
    return H.capture(function pnpm_StretchTs2() {
      "use strict";
      const value = {animations: null, initialValues: null, callback: null};
      const value2 = {transform: null};
      const value3 = env[0];
      const value4 = [];
      const value5 = {scaleY: 1};
      value4[0] = value5;
      const value6 = env[1];
      const value7 = env[2];
      const value8 = env[3];
      const value9 = env[4];
      const value10 = value3(value4, value6, value7, value8, value9);
      value2.transform = value10;
      value.animations = value2;
      const value11 = {transform: null};
      const value12 = env[5];
      const value13 = [];
      const value14 = {scaleY: 0};
      value13[0] = value14;
      const value15 = env[6];
      const value16 = value12(value13, value15);
      value11.transform = value16;
      value.initialValues = value11;
      const value17 = env[7];
      value.callback = value17;
      return value;
    }, env);
  }

  // F36154 · pnpm_StretchTs3
  function make36154(env) {
    return H.capture(function pnpm_StretchTs3() {
      "use strict";
      const value = {animations: null, initialValues: null, callback: null};
      const value2 = {transform: null};
      const value3 = env[0];
      const value4 = [];
      const value5 = {scaleX: 0};
      value4[0] = value5;
      const value6 = env[1];
      const value7 = env[2];
      const value8 = env[3];
      const value9 = env[4];
      const value10 = value3(value4, value6, value7, value8, value9);
      value2.transform = value10;
      value.animations = value2;
      const value11 = {transform: null};
      const value12 = env[5];
      const value13 = [];
      const value14 = {scaleX: 1};
      value13[0] = value14;
      const value15 = env[6];
      const value16 = value12(value13, value15);
      value11.transform = value16;
      value.initialValues = value11;
      const value17 = env[7];
      value.callback = value17;
      return value;
    }, env);
  }

  // F36155 · pnpm_StretchTs4
  function make36155(env) {
    return H.capture(function pnpm_StretchTs4() {
      "use strict";
      const value = {animations: null, initialValues: null, callback: null};
      const value2 = {transform: null};
      const value3 = env[0];
      const value4 = [];
      const value5 = {scaleY: 0};
      value4[0] = value5;
      const value6 = env[1];
      const value7 = env[2];
      const value8 = env[3];
      const value9 = env[4];
      const value10 = value3(value4, value6, value7, value8, value9);
      value2.transform = value10;
      value.animations = value2;
      const value11 = {transform: null};
      const value12 = env[5];
      const value13 = [];
      const value14 = {scaleY: 1};
      value13[0] = value14;
      const value15 = env[6];
      const value16 = value12(value13, value15);
      value11.transform = value16;
      value.initialValues = value11;
      const value17 = env[7];
      value.callback = value17;
      return value;
    }, env);
  }

  return make764(void 0);
};
