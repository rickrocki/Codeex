// Metro 768 · FadingTransition
module.exports = function(H) {
  // F769
  function make769(env) {
    return H.capture(function module768(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FadingTransition = void 0;
      const value2 = {code: "(function pnpm_FadingTransitionTs1(values){let[delayFunction,delay,withSequence,withTiming,halfDuration,withDelay,callback]=this.__closure;return{initialValues:{opacity:1,originX:values.currentOriginX,originY:values.currentOriginY,width:values.currentWidth,height:values.currentHeight},animations:{opacity:delayFunction(delay,withSequence(withTiming(0,{duration:halfDuration}),withTiming(1,{duration:halfDuration}))),originX:withDelay(delay+halfDuration,withTiming(values.targetOriginX,{duration:0})),originY:withDelay(delay+halfDuration,withTiming(values.targetOriginY,{duration:0})),width:withDelay(delay+halfDuration,withTiming(values.targetWidth,{duration:0})),height:withDelay(delay+halfDuration,withTiming(values.targetHeight,{duration:0}))},callback:callback};})"};
      scope[2] = value2;
      scope[3] = void 0;
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_BaseAnimationBuilder = imported.BaseAnimationBuilder;
      const value4 = H.derived(make6858(scope), get_BaseAnimationBuilder);
      const fn_createInstance = make6859(scope);
      H.own(value4, "createInstance", fn_createInstance, false);
      scope[3] = value4;
      scope[4] = value4;
      H.own(value4, "presetName", "FadingTransition");
      exports.FadingTransition = value4;
      return void 0;
    }, env);
  }

  // F6858 · FadingTransition
  function make6858(env) {
    return H.capture(function FadingTransition() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_build = make20767(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6859 · createInstance
  function make6859(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[3];
      return Reflect.construct(value, []);
    }, env);
  }

  // F20767 · build
  function make20767(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r4 = env;
      r5 = r4[0];
      r4 = r5.getDelayFunction;
      r8 = Reflect.apply(r4, r5, []);
      r4 = r5.callbackV;
      r6 = r5.getDelay;
      r7 = Reflect.apply(r6, r5, []);
      r5 = r5.durationV;
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = 500;
      }
      r0 = 2;
      r0 = r5 / r0;
      r6 = env.p;
      r9 = r6[2];
      r5 = [];
      r5[0] = r9;
      r5[1] = r8;
      r5[2] = r7;
      r7 = r6[0];
      r6 = r6[1];
      r8 = r6[1];
      r2 = void 0;
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.withSequence;
      r5[3] = r8;
      r8 = r6[1];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.withTiming;
      r5[4] = r8;
      r5[5] = r0;
      r6 = r6[1];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.withDelay;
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
      r4 = make36174(r4);
      r6 = [];
      r6[0] = r13;
      r6[1] = r12;
      r6[2] = r11;
      r6[3] = r10;
      r6[4] = r9;
      r6[5] = r8;
      r6[6] = r7;
      r4.__closure = r6;
      r0 = 998771338102.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F36174 · pnpm_FadingTransitionTs1
  function make36174(env) {
    return H.capture(function pnpm_FadingTransitionTs1(arg1) {
      "use strict";
      const value = {initialValues: null, animations: null, callback: null};
      const value2 = {opacity: 1, originX: null, originY: null, width: null, height: null};
      const get_currentOriginX = arg1.currentOriginX;
      value2.originX = get_currentOriginX;
      const get_currentOriginY = arg1.currentOriginY;
      value2.originY = get_currentOriginY;
      const get_currentWidth = arg1.currentWidth;
      value2.width = get_currentWidth;
      const get_currentHeight = arg1.currentHeight;
      value2.height = get_currentHeight;
      value.initialValues = value2;
      const value3 = {opacity: null, originX: null, originY: null, width: null, height: null};
      const value4 = env[0];
      const value5 = env[1];
      const value6 = env[2];
      const value7 = env[3];
      const value8 = {duration: null};
      const value9 = env[4];
      value8.duration = value9;
      const value10 = value7(0, value8);
      const value11 = {duration: null};
      value11.duration = value9;
      const value12 = value7(1, value11);
      const value13 = value6(value10, value12);
      const value14 = value4(value5, value13);
      value3.opacity = value14;
      const value15 = env[5];
      const value16 = value5 + value9;
      const get_targetOriginX = arg1.targetOriginX;
      const value17 = {duration: 0};
      const value18 = value7(get_targetOriginX, value17);
      const value19 = value15(value16, value18);
      value3.originX = value19;
      const value20 = value5 + value9;
      const get_targetOriginY = arg1.targetOriginY;
      const value21 = {duration: 0};
      const value22 = value7(get_targetOriginY, value21);
      const value23 = value15(value20, value22);
      value3.originY = value23;
      const value24 = value5 + value9;
      const get_targetWidth = arg1.targetWidth;
      const value25 = {duration: 0};
      const value26 = value7(get_targetWidth, value25);
      const value27 = value15(value24, value26);
      value3.width = value27;
      const value28 = value5 + value9;
      const get_targetHeight = arg1.targetHeight;
      const value29 = {duration: 0};
      const value30 = value7(get_targetHeight, value29);
      const value31 = value15(value28, value30);
      value3.height = value31;
      value.animations = value3;
      const value32 = env[6];
      value.callback = value32;
      return value;
    }, env);
  }

  return make769(void 0);
};
