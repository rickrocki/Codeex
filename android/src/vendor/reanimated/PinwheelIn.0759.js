// Metro 759 · PinwheelIn
module.exports = function(H) {
  // F760
  function make760(env) {
    return H.capture(function module759(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.PinwheelIn = r0;
      r2.PinwheelOut = r0;
      r5 = {code: "(function pnpm_PinwheelTs1(){let[delayFunction,delay,animation,targetValues,config,animateTransformToValues,animationAndConfig,initialValues,pickTransformValues,callback]=this.__closure;var _targetValues$opacity,_targetValues,_initialValues$opacit,_initialValues;return{animations:{opacity:delayFunction(delay,animation((_targetValues$opacity=(_targetValues=targetValues)===null||_targetValues===void 0?void 0:_targetValues.opacity)!==null&&_targetValues$opacity!==void 0?_targetValues$opacity:1,config)),transform:animateTransformToValues([{scale:1},{rotate:'0rad'}],targetValues,animationAndConfig,delayFunction,delay)},initialValues:{opacity:(_initialValues$opacit=(_initialValues=initialValues)===null||_initialValues===void 0?void 0:_initialValues.opacity)!==null&&_initialValues$opacit!==void 0?_initialValues$opacit:0,transform:pickTransformValues([{scale:0},{rotate:'5rad'}],initialValues)},callback:callback};})"};
      r3[2] = r5;
      r3[4] = r0;
      r5 = r1[0];
      r5 = Reflect.apply(r4, r0, [r5]);
      r6 = r5.ComplexAnimationBuilder;
      r6 = H.derived(make6752(r3), r6); r5 = r6.prototype;
      r5 = "createInstance";
      r7 = make6753(r3);
      H.own(r6, r5, r7, false);
      r3[4] = r6;
      r3[6] = r6;
      r7 = "PinwheelIn";
      H.own(r6, "presetName", r7);
      r2.PinwheelIn = r6;
      r6 = {code: "(function pnpm_PinwheelTs2(){let[delayFunction,delay,animation,targetValues,config,animateTransformToValues,animationAndConfig,initialValues,pickTransformValues,callback]=this.__closure;var _targetValues$opacity,_targetValues,_initialValues$opacit,_initialValues;return{animations:{opacity:delayFunction(delay,animation((_targetValues$opacity=(_targetValues=targetValues)===null||_targetValues===void 0?void 0:_targetValues.opacity)!==null&&_targetValues$opacity!==void 0?_targetValues$opacity:0,config)),transform:animateTransformToValues([{scale:0},{rotate:'5rad'}],targetValues,animationAndConfig,delayFunction,delay)},initialValues:{opacity:(_initialValues$opacit=(_initialValues=initialValues)===null||_initialValues===void 0?void 0:_initialValues.opacity)!==null&&_initialValues$opacit!==void 0?_initialValues$opacit:1,transform:pickTransformValues([{scale:1},{rotate:'0rad'}],initialValues)},callback:callback};})"};
      r3[3] = r6;
      r3[5] = r0;
      r1 = r1[0];
      r1 = Reflect.apply(r4, r0, [r1]);
      r4 = r1.ComplexAnimationBuilder;
      r1 = H.derived(make6754(r3), r4);
      r4 = make6755(r3);
      H.own(r1, r5, r4, false);
      r3[5] = r1;
      r3[7] = r1;
      r3 = "PinwheelOut";
      H.own(r1, "presetName", r3);
      r2.PinwheelOut = r1;
      return r0;
    }, env);
  }

  // F6752 · PinwheelIn
  function make6752(env) {
    return H.capture(function PinwheelIn() {
      "use strict";
      const value = env[6];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_build = make20717(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6753 · createInstance
  function make6753(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[4];
      return Reflect.construct(value, []);
    }, env);
  }

  // F6754 · PinwheelOut
  function make6754(env) {
    return H.capture(function PinwheelOut() {
      "use strict";
      const value = env[7];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_build = make20718(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6755 · createInstance
  function make6755(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[5];
      return Reflect.construct(value, []);
    }, env);
  }

  // F20717 · build
  function make20717(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r4 = env;
      r5 = r4[0];
      r4 = r5.getDelayFunction;
      r13 = Reflect.apply(r4, r5, []);
      r4 = r5.getAnimationAndConfig;
      r9 = Reflect.apply(r4, r5, []);
      r6 = r9;
      r4 = H.begin(r6);
      r7 = r6;
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r8 = r4;
      r2 = void 0;
      r1 = r8 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r8 = r4;
        r3 = r8 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r6;
          r1 = r3;
        }
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = r5.getDelay;
      r12 = Reflect.apply(r4, r5, []);
      r4 = r5.callbackV;
      r8 = r5.initialValues;
      r10 = r5.targetValues;
      r6 = env.p;
      r14 = r6[2];
      r5 = [];
      r5[0] = r14;
      r5[1] = r13;
      r5[2] = r12;
      r5[3] = r11;
      r5[4] = r10;
      r5[5] = r7;
      r7 = r6[0];
      r6 = r6[1];
      r10 = r6[1];
      r10 = Reflect.apply(r7, r2, [r10]);
      r10 = r10.animateTransformToValues;
      r5[6] = r10;
      r5[7] = r9;
      r5[8] = r8;
      r6 = r6[1];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.pickTransformValues;
      r5[9] = r6;
      r5[10] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r4[8] = r2;
      r4[9] = r2;
      r17 = r5;
      r6 = H.begin(r17);
      r5 = r17;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r16 = void 0;
      if (!(r1)) {
        r7 = r17;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r7;
          r1 = r3;
        }
      }
      r4[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r7 = r17;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r7;
          r1 = r3;
        }
      }
      r4[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r7 = r17;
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
      r4[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        r7 = r17;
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
      r4[3] = r13;
      r12 = void 0;
      if (!(r1)) {
        r7 = r17;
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
      r4[4] = r12;
      r11 = void 0;
      if (!(r1)) {
        r7 = r17;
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
      r4[5] = r11;
      r10 = void 0;
      if (!(r1)) {
        r7 = r17;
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
      r4[6] = r10;
      r9 = void 0;
      if (!(r1)) {
        r7 = r17;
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
      r4[7] = r9;
      r8 = void 0;
      if (!(r1)) {
        r7 = r17;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r18 = r6;
        r3 = r18 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[8] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r17 = step.value; } else { r6 = r17 = void 0; };
        r18 = r6;
        r3 = r18 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r17;
          r1 = r3;
        }
      }
      r4[9] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make36130(r4);
      r6 = [];
      r6[0] = r16;
      r6[1] = r15;
      r6[2] = r14;
      r6[3] = r13;
      r6[4] = r12;
      r6[5] = r11;
      r6[6] = r10;
      r6[7] = r9;
      r6[8] = r8;
      r6[9] = r7;
      r4.__closure = r6;
      r0 = 13598073066740.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F20718 · build
  function make20718(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r4 = env;
      r5 = r4[0];
      r4 = r5.getDelayFunction;
      r13 = Reflect.apply(r4, r5, []);
      r4 = r5.getAnimationAndConfig;
      r9 = Reflect.apply(r4, r5, []);
      r6 = r9;
      r4 = H.begin(r6);
      r7 = r6;
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r8 = r4;
      r2 = void 0;
      r1 = r8 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r8 = r4;
        r3 = r8 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r6;
          r1 = r3;
        }
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = r5.getDelay;
      r12 = Reflect.apply(r4, r5, []);
      r4 = r5.callbackV;
      r8 = r5.initialValues;
      r10 = r5.targetValues;
      r6 = env.p;
      r14 = r6[3];
      r5 = [];
      r5[0] = r14;
      r5[1] = r13;
      r5[2] = r12;
      r5[3] = r11;
      r5[4] = r10;
      r5[5] = r7;
      r7 = r6[0];
      r6 = r6[1];
      r10 = r6[1];
      r10 = Reflect.apply(r7, r2, [r10]);
      r10 = r10.animateTransformToValues;
      r5[6] = r10;
      r5[7] = r9;
      r5[8] = r8;
      r6 = r6[1];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.pickTransformValues;
      r5[9] = r6;
      r5[10] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r4[8] = r2;
      r4[9] = r2;
      r17 = r5;
      r6 = H.begin(r17);
      r5 = r17;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r16 = void 0;
      if (!(r1)) {
        r7 = r17;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r7;
          r1 = r3;
        }
      }
      r4[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r7 = r17;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r7;
          r1 = r3;
        }
      }
      r4[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r7 = r17;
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
      r4[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        r7 = r17;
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
      r4[3] = r13;
      r12 = void 0;
      if (!(r1)) {
        r7 = r17;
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
      r4[4] = r12;
      r11 = void 0;
      if (!(r1)) {
        r7 = r17;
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
      r4[5] = r11;
      r10 = void 0;
      if (!(r1)) {
        r7 = r17;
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
      r4[6] = r10;
      r9 = void 0;
      if (!(r1)) {
        r7 = r17;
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
      r4[7] = r9;
      r8 = void 0;
      if (!(r1)) {
        r7 = r17;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r18 = r6;
        r3 = r18 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[8] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r17 = step.value; } else { r6 = r17 = void 0; };
        r18 = r6;
        r3 = r18 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r17;
          r1 = r3;
        }
      }
      r4[9] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make36131(r4);
      r6 = [];
      r6[0] = r16;
      r6[1] = r15;
      r6[2] = r14;
      r6[3] = r13;
      r6[4] = r12;
      r6[5] = r11;
      r6[6] = r10;
      r6[7] = r9;
      r6[8] = r8;
      r6[9] = r7;
      r4.__closure = r6;
      r0 = 5922905214967.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F36130 · pnpm_PinwheelTs1
  function make36130(env) {
    return H.capture(function pnpm_PinwheelTs1() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r5 = env;
      r12 = r5[0];
      r11 = r5[1];
      r9 = r5[2];
      r10 = r5[3];
      r2 = null;
      r3 = r10 == r2;
      r1 = void 0;
      r8 = void 0;
      if (!(r3)) {
        r8 = r10.opacity;
      }
      if (!(!(r8 == r2))) {
        r8 = 1;
      }
      r4 = {animations: null, initialValues: null, callback: null};
      r6 = {opacity: null, transform: null};
      r7 = r5[4];
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r7 = Reflect.apply(r12, r1, [r11, r7]);
      r6.opacity = r7;
      r9 = r5[5];
      r8 = [];
      r7 = {scale: 1};
      r8[0] = r7;
      r7 = {rotate: "0rad"};
      r8[1] = r7;
      r15 = r5[6];
      r18 = void 0;
      r17 = r8;
      r16 = r10;
      r14 = r12;
      r13 = r11;
      r7 = Reflect.apply(r9, r18, [r17, r16, r15, r14, r13]);
      r6.transform = r7;
      r4.animations = r6;
      r9 = r5[7];
      r3 = r9 == r2;
      r7 = void 0;
      if (!(r3)) {
        r7 = r9.opacity;
      }
      if (!(!(r7 == r2))) {
        r7 = 0;
      }
      r6 = {opacity: null, transform: null};
      r6.opacity = r7;
      r8 = r5[8];
      r7 = [];
      r10 = {scale: 0};
      r7[0] = r10;
      r10 = {rotate: "5rad"};
      r7[1] = r10;
      r7 = Reflect.apply(r8, r1, [r7, r9]);
      r6.transform = r7;
      r4.initialValues = r6;
      r5 = r5[9];
      r4.callback = r5;
      return r4;
    }, env);
  }

  // F36131 · pnpm_PinwheelTs2
  function make36131(env) {
    return H.capture(function pnpm_PinwheelTs2() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r5 = env;
      r12 = r5[0];
      r11 = r5[1];
      r9 = r5[2];
      r10 = r5[3];
      r2 = null;
      r3 = r10 == r2;
      r1 = void 0;
      r8 = void 0;
      if (!(r3)) {
        r8 = r10.opacity;
      }
      if (!(!(r8 == r2))) {
        r8 = 0;
      }
      r4 = {animations: null, initialValues: null, callback: null};
      r6 = {opacity: null, transform: null};
      r7 = r5[4];
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r7 = Reflect.apply(r12, r1, [r11, r7]);
      r6.opacity = r7;
      r9 = r5[5];
      r8 = [];
      r7 = {scale: 0};
      r8[0] = r7;
      r7 = {rotate: "5rad"};
      r8[1] = r7;
      r15 = r5[6];
      r18 = void 0;
      r17 = r8;
      r16 = r10;
      r14 = r12;
      r13 = r11;
      r7 = Reflect.apply(r9, r18, [r17, r16, r15, r14, r13]);
      r6.transform = r7;
      r4.animations = r6;
      r9 = r5[7];
      r3 = r9 == r2;
      r7 = void 0;
      if (!(r3)) {
        r7 = r9.opacity;
      }
      if (!(!(r7 == r2))) {
        r7 = 1;
      }
      r6 = {opacity: null, transform: null};
      r6.opacity = r7;
      r8 = r5[8];
      r7 = [];
      r10 = {scale: 1};
      r7[0] = r10;
      r10 = {rotate: "0rad"};
      r7[1] = r10;
      r7 = Reflect.apply(r8, r1, [r7, r9]);
      r6.transform = r7;
      r4.initialValues = r6;
      r5 = r5[9];
      r4.callback = r5;
      return r4;
    }, env);
  }

  return make760(void 0);
};
