// Metro 769 · JumpingTransition
module.exports = function(H) {
  // F770
  function make770(env) {
    return H.capture(function module769(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.JumpingTransition = void 0;
      const value2 = {code: "(function pnpm_JumpingTransitionTs1(values){let[delayFunction,delay,withTiming,config,withSequence,halfDuration,Easing,callback]=this.__closure;const d=Math.max(Math.abs(values.targetOriginX-values.currentOriginX),Math.abs(values.targetOriginY-values.currentOriginY));return{initialValues:{originX:values.currentOriginX,originY:values.currentOriginY,width:values.currentWidth,height:values.currentHeight},animations:{originX:delayFunction(delay,withTiming(values.targetOriginX,config)),originY:delayFunction(delay,withSequence(withTiming(Math.min(values.targetOriginY,values.currentOriginY)-d,{duration:halfDuration,easing:Easing.out(Easing.exp)}),withTiming(values.targetOriginY,{...config,duration:halfDuration,easing:Easing.bounce}))),width:delayFunction(delay,withTiming(values.targetWidth,config)),height:delayFunction(delay,withTiming(values.targetHeight,config))},callback:callback};})"};
      scope[2] = value2;
      scope[3] = void 0;
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_BaseAnimationBuilder = imported.BaseAnimationBuilder;
      const value4 = H.derived(make6860(scope), get_BaseAnimationBuilder);
      const fn_createInstance = make6861(scope);
      H.own(value4, "createInstance", fn_createInstance, false);
      scope[3] = value4;
      scope[4] = value4;
      H.own(value4, "presetName", "JumpingTransition");
      exports.JumpingTransition = value4;
      return void 0;
    }, env);
  }

  // F6860 · JumpingTransition
  function make6860(env) {
    return H.capture(function JumpingTransition() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_build = make20768(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6861 · createInstance
  function make6861(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[3];
      return Reflect.construct(value, []);
    }, env);
  }

  // F20768 · build
  function make20768(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r4 = env;
      r5 = r4[0];
      r4 = r5.getDelayFunction;
      r9 = Reflect.apply(r4, r5, []);
      r4 = r5.callbackV;
      r6 = r5.getDelay;
      r7 = Reflect.apply(r6, r5, []);
      r5 = r5.durationV;
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = 300;
      }
      r0 = 2;
      r0 = r5 / r0;
      r8 = {duration: null};
      r8.duration = r5;
      r6 = env.p;
      r10 = r6[2];
      r5 = [];
      r5[0] = r10;
      r5[1] = r9;
      r5[2] = r7;
      r7 = r6[0];
      r6 = r6[1];
      r9 = r6[1];
      r2 = void 0;
      r9 = Reflect.apply(r7, r2, [r9]);
      r9 = r9.withTiming;
      r5[3] = r9;
      r5[4] = r8;
      r8 = r6[1];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.withSequence;
      r5[5] = r8;
      r5[6] = r0;
      r6 = r6[2];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.Easing;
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
      r4 = make36175(r4);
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
      r0 = 14689950966864.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F36175 · pnpm_JumpingTransitionTs1
  function make36175(env) {
    return H.capture(function pnpm_JumpingTransitionTs1(arg1) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_abs = global_Math2.abs;
      const get_targetOriginX = arg1.targetOriginX;
      const get_currentOriginX = arg1.currentOriginX;
      const value = get_targetOriginX - get_currentOriginX;
      const value2 = Reflect.apply(get_abs, global_Math2, [value]);
      const global_Math3 = H.globalValue("Math");
      const get_abs2 = global_Math3.abs;
      const get_targetOriginY = arg1.targetOriginY;
      const get_currentOriginY = arg1.currentOriginY;
      const value3 = get_targetOriginY - get_currentOriginY;
      const value4 = Reflect.apply(get_abs2, global_Math3, [value3]);
      const value5 = Reflect.apply(get_max, global_Math, [value2, value4]);
      const value6 = {initialValues: null, animations: null, callback: null};
      const value7 = {originX: null, originY: null, width: null, height: null};
      const get_currentOriginX2 = arg1.currentOriginX;
      value7.originX = get_currentOriginX2;
      const get_currentOriginY2 = arg1.currentOriginY;
      value7.originY = get_currentOriginY2;
      const get_currentWidth = arg1.currentWidth;
      value7.width = get_currentWidth;
      const get_currentHeight = arg1.currentHeight;
      value7.height = get_currentHeight;
      value6.initialValues = value7;
      const value8 = {originX: null, originY: null, width: null, height: null};
      const value9 = env[0];
      const value10 = env[1];
      const value11 = env[2];
      const get_targetOriginX2 = arg1.targetOriginX;
      const value12 = env[3];
      const value13 = value11(get_targetOriginX2, value12);
      const value14 = value9(value10, value13);
      value8.originX = value14;
      const value15 = env[4];
      const global_Math4 = H.globalValue("Math");
      const get_min = global_Math4.min;
      const get_targetOriginY2 = arg1.targetOriginY;
      const get_currentOriginY3 = arg1.currentOriginY;
      const value16 = Reflect.apply(get_min, global_Math4, [get_targetOriginY2, get_currentOriginY3]);
      const value17 = value16 - value5;
      const value18 = {duration: null, easing: null};
      const value19 = env[5];
      value18.duration = value19;
      const value20 = env[6];
      const get_out = value20.out;
      const get_exp = value20.exp;
      const value21 = Reflect.apply(get_out, value20, [get_exp]);
      value18.easing = value21;
      const value22 = value11(value17, value18);
      const get_targetOriginY3 = arg1.targetOriginY;
      const value23 = {};
      H.spread(value23, value12);
      H.own(value23, "duration", value19);
      const get_bounce = value20.bounce;
      H.own(value23, "easing", get_bounce);
      const value24 = value11(get_targetOriginY3, value23);
      const value25 = value15(value22, value24);
      const value26 = value9(value10, value25);
      value8.originY = value26;
      const get_targetWidth = arg1.targetWidth;
      const value27 = value11(get_targetWidth, value12);
      const value28 = value9(value10, value27);
      value8.width = value28;
      const get_targetHeight = arg1.targetHeight;
      const value29 = value11(get_targetHeight, value12);
      const value30 = value9(value10, value29);
      value8.height = value30;
      value6.animations = value8;
      const value31 = env[7];
      value6.callback = value31;
      return value6;
    }, env);
  }

  return make770(void 0);
};
