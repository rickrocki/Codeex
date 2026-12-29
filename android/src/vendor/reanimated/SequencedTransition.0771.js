// Metro 771 · SequencedTransition
module.exports = function(H) {
  // F772
  function make772(env) {
    return H.capture(function module771(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.SequencedTransition = r0;
      r5 = {code: "(function pnpm_SequencedTransitionTs1(values){let[delayFunction,delay,withSequence,withTiming,reverse,config,callback]=this.__closure;return{initialValues:{originX:values.currentOriginX,originY:values.currentOriginY,width:values.currentWidth,height:values.currentHeight},animations:{originX:delayFunction(delay,withSequence(withTiming(reverse?values.currentOriginX:values.targetOriginX,config),withTiming(values.targetOriginX,config))),originY:delayFunction(delay,withSequence(withTiming(reverse?values.targetOriginY:values.currentOriginY,config),withTiming(values.targetOriginY,config))),width:delayFunction(delay,withSequence(withTiming(reverse?values.currentWidth:values.targetWidth,config),withTiming(values.targetWidth,config))),height:delayFunction(delay,withSequence(withTiming(reverse?values.targetHeight:values.currentHeight,config),withTiming(values.targetHeight,config)))},callback:callback};})"};
      r3[2] = r5;
      r3[3] = r0;
      r1 = r1[0];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.BaseAnimationBuilder;
      r1 = H.derived(make6864(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "createInstance";
      r4 = make6865(r3);
      H.own(r1, r5, r4, false);
      r5 = "reverse";
      r4 = make6866(r3);
      H.own(r1, r5, r4, false);
      r4 = make6867(r0);
      H.own(r6, r5, r4, false);
      r3[3] = r1;
      r3[4] = r1;
      r3 = "SequencedTransition";
      H.own(r1, "presetName", r3);
      r2.SequencedTransition = r1;
      return r0;
    }, env);
  }

  // F6864 · SequencedTransition
  function make6864(env) {
    return H.capture(function SequencedTransition() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      H.own(value3, "reversed", false);
      const fn_build = make20770(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6865 · createInstance
  function make6865(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[3];
      return Reflect.construct(value, []);
    }, env);
  }

  // F6866 · reverse
  function make6866(env) {
    return H.capture(function reverse() {
      "use strict";
      const value = env[3];
      const get_createInstance = value.createInstance;
      const value2 = Reflect.apply(get_createInstance, value, []);
      const get_reverse = value2.reverse;
      return Reflect.apply(get_reverse, value2, []);
    }, env);
  }

  // F6867 · reverse
  function make6867(env) {
    return H.capture(function reverse() {
      "use strict";
      const get_reversed = this.reversed;
      const value = !get_reversed;
      this.reversed = value;
      return this;
    }, env);
  }

  // F20770 · build
  function make20770(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r4 = env;
      r5 = r4[0];
      r4 = r5.getDelayFunction;
      r10 = Reflect.apply(r4, r5, []);
      r4 = r5.callbackV;
      r6 = r5.getDelay;
      r9 = Reflect.apply(r6, r5, []);
      r6 = r5.durationV;
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = 500;
      }
      r0 = 2;
      r0 = r6 / r0;
      r6 = {duration: null};
      r6.duration = r0;
      r7 = r5.reversed;
      r8 = env.p;
      r11 = r8[2];
      r5 = [];
      r5[0] = r11;
      r5[1] = r10;
      r5[2] = r9;
      r9 = r8[0];
      r8 = r8[1];
      r10 = r8[1];
      r2 = void 0;
      r10 = Reflect.apply(r9, r2, [r10]);
      r10 = r10.withSequence;
      r5[3] = r10;
      r8 = r8[1];
      r8 = Reflect.apply(r9, r2, [r8]);
      r8 = r8.withTiming;
      r5[4] = r8;
      r5[5] = r7;
      r5[6] = r6;
      r5[7] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r14 = r5;
      r6 = H.begin(r14);
      r5 = r14;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r13 = void 0;
      if (!(r1)) {
        r7 = r14;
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
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r7 = r14;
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
      r4[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        r7 = r14;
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
      r4[2] = r11;
      r10 = void 0;
      if (!(r1)) {
        r7 = r14;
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
      r4[3] = r10;
      r9 = void 0;
      if (!(r1)) {
        r7 = r14;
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
      r4[4] = r9;
      r8 = void 0;
      if (!(r1)) {
        r7 = r14;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r15 = r6;
        r3 = r15 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[5] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r14 = step.value; } else { r6 = r14 = void 0; };
        r15 = r6;
        r3 = r15 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r14;
          r1 = r3;
        }
      }
      r4[6] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make36177(r4);
      r6 = [];
      r6[0] = r13;
      r6[1] = r12;
      r6[2] = r11;
      r6[3] = r10;
      r6[4] = r9;
      r6[5] = r8;
      r6[6] = r7;
      r4.__closure = r6;
      r0 = 11737009723617.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F36177 · pnpm_SequencedTransitionTs1
  function make36177(env) {
    return H.capture(function pnpm_SequencedTransitionTs1(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r4 = arg1;
      r1 = {initialValues: null, animations: null, callback: null};
      r3 = {originX: null, originY: null, width: null, height: null};
      r5 = r4.currentOriginX;
      r3.originX = r5;
      r5 = r4.currentOriginY;
      r3.originY = r5;
      r5 = r4.currentWidth;
      r3.width = r5;
      r5 = r4.currentHeight;
      r3.height = r5;
      r1.initialValues = r3;
      r6 = r2[0];
      r5 = r2[1];
      r8 = r2[2];
      r10 = r2[3];
      r7 = r2[4];
      if (!(r7)) {
        r11 = r4.targetOriginX;
      } else {
        r11 = r4.currentOriginX;
      }
      r3 = {originX: null, originY: null, width: null, height: null};
      r9 = r2[5];
      r0 = void 0;
      r12 = Reflect.apply(r10, r0, [r11, r9]);
      r11 = r4.targetOriginX;
      r11 = Reflect.apply(r10, r0, [r11, r9]);
      r11 = Reflect.apply(r8, r0, [r12, r11]);
      r11 = Reflect.apply(r6, r0, [r5, r11]);
      r3.originX = r11;
      if (!(r7)) {
        r11 = r4.currentOriginY;
      } else {
        r11 = r4.targetOriginY;
      }
      r12 = Reflect.apply(r10, r0, [r11, r9]);
      r11 = r4.targetOriginY;
      r11 = Reflect.apply(r10, r0, [r11, r9]);
      r11 = Reflect.apply(r8, r0, [r12, r11]);
      r11 = Reflect.apply(r6, r0, [r5, r11]);
      r3.originY = r11;
      if (!(r7)) {
        r11 = r4.targetWidth;
      } else {
        r11 = r4.currentWidth;
      }
      r12 = Reflect.apply(r10, r0, [r11, r9]);
      r11 = r4.targetWidth;
      r11 = Reflect.apply(r10, r0, [r11, r9]);
      r11 = Reflect.apply(r8, r0, [r12, r11]);
      r11 = Reflect.apply(r6, r0, [r5, r11]);
      r3.width = r11;
      if (!(r7)) {
        r7 = r4.currentHeight;
      } else {
        r7 = r4.targetHeight;
      }
      r7 = Reflect.apply(r10, r0, [r7, r9]);
      r4 = r4.targetHeight;
      r4 = Reflect.apply(r10, r0, [r4, r9]);
      r4 = Reflect.apply(r8, r0, [r7, r4]);
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r3.height = r4;
      r1.animations = r3;
      r2 = r2[6];
      r1.callback = r2;
      return r1;
    }, env);
  }

  return make772(void 0);
};
