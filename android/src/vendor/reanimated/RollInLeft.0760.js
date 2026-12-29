// Metro 760 · RollInLeft
module.exports = function(H) {
  // F761
  function make761(env) {
    return H.capture(function module760(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.RollInLeft = r0;
      r2.RollInRight = r0;
      r2.RollOutLeft = r0;
      r2.RollOutRight = r0;
      r5 = {code: "(function pnpm_RollTs1(values){let[animateTransformToValues,targetValues,animationAndConfig,delayFunction,delay,pickTransformValues,initialValues,callback]=this.__closure;return{animations:{transform:animateTransformToValues([{translateX:0},{rotate:'0deg'}],targetValues,animationAndConfig,delayFunction,delay)},initialValues:{transform:pickTransformValues([{translateX:-values.windowWidth},{rotate:'-180deg'}],initialValues)},callback:callback};})"};
      r3[2] = r5;
      r3[6] = r0;
      r5 = r1[0];
      r5 = Reflect.apply(r4, r0, [r5]);
      r6 = r5.ComplexAnimationBuilder;
      r6 = H.derived(make6756(r3), r6); r5 = r6.prototype;
      r5 = "createInstance";
      r7 = make6757(r3);
      H.own(r6, r5, r7, false);
      r3[6] = r6;
      r3[12] = r6;
      r7 = "RollInLeft";
      H.own(r6, "presetName", r7);
      r2.RollInLeft = r6;
      r6 = {code: "(function pnpm_RollTs2(values){let[animateTransformToValues,targetValues,animationAndConfig,delayFunction,delay,pickTransformValues,initialValues,callback]=this.__closure;return{animations:{transform:animateTransformToValues([{translateX:0},{rotate:'0deg'}],targetValues,animationAndConfig,delayFunction,delay)},initialValues:{transform:pickTransformValues([{translateX:values.windowWidth},{rotate:'180deg'}],initialValues)},callback:callback};})"};
      r3[3] = r6;
      r3[8] = r0;
      r6 = r1[0];
      r6 = Reflect.apply(r4, r0, [r6]);
      r7 = r6.ComplexAnimationBuilder;
      r6 = H.derived(make6758(r3), r7);
      r7 = make6759(r3);
      H.own(r6, r5, r7, false);
      r3[8] = r6;
      r3[10] = r6;
      r7 = "RollInRight";
      H.own(r6, "presetName", r7);
      r2.RollInRight = r6;
      r6 = {code: "(function pnpm_RollTs3(values){let[animateTransformToValues,targetValues,animationAndConfig,delayFunction,delay,pickTransformValues,initialValues,callback]=this.__closure;return{animations:{transform:animateTransformToValues([{translateX:-values.windowWidth},{rotate:'-180deg'}],targetValues,animationAndConfig,delayFunction,delay)},initialValues:{transform:pickTransformValues([{translateX:0},{rotate:'0deg'}],initialValues)},callback:callback};})"};
      r3[4] = r6;
      r3[9] = r0;
      r6 = r1[0];
      r6 = Reflect.apply(r4, r0, [r6]);
      r7 = r6.ComplexAnimationBuilder;
      r6 = H.derived(make6760(r3), r7);
      r7 = make6761(r3);
      H.own(r6, r5, r7, false);
      r3[9] = r6;
      r3[11] = r6;
      r7 = "RollOutLeft";
      H.own(r6, "presetName", r7);
      r2.RollOutLeft = r6;
      r6 = {code: "(function pnpm_RollTs4(values){let[animateTransformToValues,targetValues,animationAndConfig,delayFunction,delay,pickTransformValues,initialValues,callback]=this.__closure;return{animations:{transform:animateTransformToValues([{translateX:values.windowWidth},{rotate:'180deg'}],targetValues,animationAndConfig,delayFunction,delay)},initialValues:{transform:pickTransformValues([{translateX:0},{rotate:'0deg'}],initialValues)},callback:callback};})"};
      r3[5] = r6;
      r3[7] = r0;
      r1 = r1[0];
      r1 = Reflect.apply(r4, r0, [r1]);
      r4 = r1.ComplexAnimationBuilder;
      r1 = H.derived(make6762(r3), r4);
      r4 = make6763(r3);
      H.own(r1, r5, r4, false);
      r3[7] = r1;
      r3[13] = r1;
      r3 = "RollOutRight";
      H.own(r1, "presetName", r3);
      r2.RollOutRight = r1;
      return r0;
    }, env);
  }

  // F6756 · RollInLeft
  function make6756(env) {
    return H.capture(function RollInLeft() {
      "use strict";
      const value = env[12];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_build = make20719(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6757 · createInstance
  function make6757(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[6];
      return Reflect.construct(value, []);
    }, env);
  }

  // F6758 · RollInRight
  function make6758(env) {
    return H.capture(function RollInRight() {
      "use strict";
      const value = env[10];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_build = make20720(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6759 · createInstance
  function make6759(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[8];
      return Reflect.construct(value, []);
    }, env);
  }

  // F6760 · RollOutLeft
  function make6760(env) {
    return H.capture(function RollOutLeft() {
      "use strict";
      const value = env[11];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_build = make20721(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6761 · createInstance
  function make6761(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[9];
      return Reflect.construct(value, []);
    }, env);
  }

  // F6762 · RollOutRight
  function make6762(env) {
    return H.capture(function RollOutRight() {
      "use strict";
      const value = env[13];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_build = make20722(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6763 · createInstance
  function make6763(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[7];
      return Reflect.construct(value, []);
    }, env);
  }

  // F20719 · build
  function make20719(env) {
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
      r4 = make36132(r4);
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
      r0 = 5900075290634.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F20720 · build
  function make20720(env) {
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
      r4 = make36133(r4);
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
      r0 = 1511523287401.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F20721 · build
  function make20721(env) {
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
      r4 = make36134(r4);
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
      r0 = 5971696103848.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F20722 · build
  function make20722(env) {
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
      r4 = make36135(r4);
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
      r0 = 5973472889039.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F36132 · pnpm_RollTs1
  function make36132(env) {
    return H.capture(function pnpm_RollTs1(arg1) {
      "use strict";
      const value = {animations: null, initialValues: null, callback: null};
      const value2 = {transform: null};
      const value3 = env[0];
      const value4 = [];
      const value5 = {translateX: 0};
      value4[0] = value5;
      const value6 = {rotate: "0deg"};
      value4[1] = value6;
      const value7 = env[1];
      const value8 = env[2];
      const value9 = env[3];
      const value10 = env[4];
      const value11 = value3(value4, value7, value8, value9, value10);
      value2.transform = value11;
      value.animations = value2;
      const value12 = {transform: null};
      const value13 = env[5];
      const value14 = {translateX: null};
      const get_windowWidth = arg1.windowWidth;
      const value15 = -get_windowWidth;
      value14.translateX = value15;
      const value16 = [];
      value16[0] = value14;
      const value17 = {rotate: "-180deg"};
      value16[1] = value17;
      const value18 = env[6];
      const value19 = value13(value16, value18);
      value12.transform = value19;
      value.initialValues = value12;
      const value20 = env[7];
      value.callback = value20;
      return value;
    }, env);
  }

  // F36133 · pnpm_RollTs2
  function make36133(env) {
    return H.capture(function pnpm_RollTs2(arg1) {
      "use strict";
      const value = {animations: null, initialValues: null, callback: null};
      const value2 = {transform: null};
      const value3 = env[0];
      const value4 = [];
      const value5 = {translateX: 0};
      value4[0] = value5;
      const value6 = {rotate: "0deg"};
      value4[1] = value6;
      const value7 = env[1];
      const value8 = env[2];
      const value9 = env[3];
      const value10 = env[4];
      const value11 = value3(value4, value7, value8, value9, value10);
      value2.transform = value11;
      value.animations = value2;
      const value12 = {transform: null};
      const value13 = env[5];
      const value14 = {translateX: null};
      const get_windowWidth = arg1.windowWidth;
      value14.translateX = get_windowWidth;
      const value15 = [];
      value15[0] = value14;
      const value16 = {rotate: "180deg"};
      value15[1] = value16;
      const value17 = env[6];
      const value18 = value13(value15, value17);
      value12.transform = value18;
      value.initialValues = value12;
      const value19 = env[7];
      value.callback = value19;
      return value;
    }, env);
  }

  // F36134 · pnpm_RollTs3
  function make36134(env) {
    return H.capture(function pnpm_RollTs3(arg1) {
      "use strict";
      const value = {animations: null, initialValues: null, callback: null};
      const value2 = {transform: null};
      const value3 = env[0];
      const value4 = {translateX: null};
      const get_windowWidth = arg1.windowWidth;
      const value5 = -get_windowWidth;
      value4.translateX = value5;
      const value6 = [];
      value6[0] = value4;
      const value7 = {rotate: "-180deg"};
      value6[1] = value7;
      const value8 = env[1];
      const value9 = env[2];
      const value10 = env[3];
      const value11 = env[4];
      const value12 = value3(value6, value8, value9, value10, value11);
      value2.transform = value12;
      value.animations = value2;
      const value13 = {transform: null};
      const value14 = env[5];
      const value15 = [];
      const value16 = {translateX: 0};
      value15[0] = value16;
      const value17 = {rotate: "0deg"};
      value15[1] = value17;
      const value18 = env[6];
      const value19 = value14(value15, value18);
      value13.transform = value19;
      value.initialValues = value13;
      const value20 = env[7];
      value.callback = value20;
      return value;
    }, env);
  }

  // F36135 · pnpm_RollTs4
  function make36135(env) {
    return H.capture(function pnpm_RollTs4(arg1) {
      "use strict";
      const value = {animations: null, initialValues: null, callback: null};
      const value2 = {transform: null};
      const value3 = env[0];
      const value4 = {translateX: null};
      const get_windowWidth = arg1.windowWidth;
      value4.translateX = get_windowWidth;
      const value5 = [];
      value5[0] = value4;
      const value6 = {rotate: "180deg"};
      value5[1] = value6;
      const value7 = env[1];
      const value8 = env[2];
      const value9 = env[3];
      const value10 = env[4];
      const value11 = value3(value5, value7, value8, value9, value10);
      value2.transform = value11;
      value.animations = value2;
      const value12 = {transform: null};
      const value13 = env[5];
      const value14 = [];
      const value15 = {translateX: 0};
      value14[0] = value15;
      const value16 = {rotate: "0deg"};
      value14[1] = value16;
      const value17 = env[6];
      const value18 = value13(value14, value17);
      value12.transform = value18;
      value.initialValues = value12;
      const value19 = env[7];
      value.callback = value19;
      return value;
    }, env);
  }

  return make761(void 0);
};
