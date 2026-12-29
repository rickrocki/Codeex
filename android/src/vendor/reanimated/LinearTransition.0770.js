// Metro 770 · LinearTransition
module.exports = function(H) {
  // F771
  function make771(env) {
    return H.capture(function module770(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.Layout = void 0;
      exports.LinearTransition = void 0;
      const value2 = {code: "(function pnpm_LinearTransitionTs1(values){let[delayFunction,delay,animation,config,callback]=this.__closure;return{initialValues:{originX:values.currentOriginX,originY:values.currentOriginY,width:values.currentWidth,height:values.currentHeight},animations:{originX:delayFunction(delay,animation(values.targetOriginX,config)),originY:delayFunction(delay,animation(values.targetOriginY,config)),width:delayFunction(delay,animation(values.targetWidth,config)),height:delayFunction(delay,animation(values.targetHeight,config))},callback:callback};})"};
      scope[0] = value2;
      scope[1] = void 0;
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_AnimationConfigBuilder = imported.AnimationConfigBuilder;
      const value4 = H.derived(make6862(scope), get_AnimationConfigBuilder);
      const fn_createInstance = make6863(scope);
      H.own(value4, "createInstance", fn_createInstance, false);
      scope[1] = value4;
      scope[2] = value4;
      H.own(value4, "presetName", "LinearTransition");
      exports.LinearTransition = value4;
      exports.Layout = value4;
      return void 0;
    }, env);
  }

  // F6862 · LinearTransition
  function make6862(env) {
    return H.capture(function LinearTransition() {
      "use strict";
      const value = env[2];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_build = make20769(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6863 · createInstance
  function make6863(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[1];
      return Reflect.construct(value, []);
    }, env);
  }

  // F20769 · build
  function make20769(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r8 = r4[0];
      r4 = r8.getDelayFunction;
      r9 = Reflect.apply(r4, r8, []);
      r4 = r8.getAnimationAndConfig;
      r6 = Reflect.apply(r4, r8, []);
      r5 = r6;
      r4 = H.begin(r5);
      r6 = r5;
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r7 = r4;
      r2 = void 0;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6;
      }
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
        r10 = r4;
        r3 = r10 === r2;
        r6 = void 0;
        r1 = r3;
        if (!(r3)) {
          r6 = r5;
          r1 = r3;
        }
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = r8.callbackV;
      r5 = r8.getDelay;
      r8 = Reflect.apply(r5, r8, []);
      r5 = env.p;
      r10 = r5[0];
      r5 = [];
      r5[0] = r10;
      r5[1] = r9;
      r5[2] = r8;
      r5[3] = r7;
      r5[4] = r6;
      r5[5] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r12 = r5;
      r6 = H.begin(r12);
      r5 = r12;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r11 = void 0;
      if (!(r1)) {
        r7 = r12;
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
      r4[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        r7 = r12;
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
      r4[1] = r10;
      r9 = void 0;
      if (!(r1)) {
        r7 = r12;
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
      r4[2] = r9;
      r8 = void 0;
      if (!(r1)) {
        r7 = r12;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r13 = r6;
        r3 = r13 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[3] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
        r13 = r6;
        r3 = r13 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r12;
          r1 = r3;
        }
      }
      r4[4] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make36176(r4);
      r6 = [];
      r6[0] = r11;
      r6[1] = r10;
      r6[2] = r9;
      r6[3] = r8;
      r6[4] = r7;
      r4.__closure = r6;
      r0 = 5021943592286.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F36176 · pnpm_LinearTransitionTs1
  function make36176(env) {
    return H.capture(function pnpm_LinearTransitionTs1(arg1) {
      "use strict";
      const value = {initialValues: null, animations: null, callback: null};
      const value2 = {originX: null, originY: null, width: null, height: null};
      const get_currentOriginX = arg1.currentOriginX;
      value2.originX = get_currentOriginX;
      const get_currentOriginY = arg1.currentOriginY;
      value2.originY = get_currentOriginY;
      const get_currentWidth = arg1.currentWidth;
      value2.width = get_currentWidth;
      const get_currentHeight = arg1.currentHeight;
      value2.height = get_currentHeight;
      value.initialValues = value2;
      const value3 = {originX: null, originY: null, width: null, height: null};
      const value4 = env[0];
      const value5 = env[1];
      const value6 = env[2];
      const get_targetOriginX = arg1.targetOriginX;
      const value7 = env[3];
      const value8 = value6(get_targetOriginX, value7);
      const value9 = value4(value5, value8);
      value3.originX = value9;
      const get_targetOriginY = arg1.targetOriginY;
      const value10 = value6(get_targetOriginY, value7);
      const value11 = value4(value5, value10);
      value3.originY = value11;
      const get_targetWidth = arg1.targetWidth;
      const value12 = value6(get_targetWidth, value7);
      const value13 = value4(value5, value12);
      value3.width = value13;
      const get_targetHeight = arg1.targetHeight;
      const value14 = value6(get_targetHeight, value7);
      const value15 = value4(value5, value14);
      value3.height = value15;
      value.animations = value3;
      const value16 = env[4];
      value.callback = value16;
      return value;
    }, env);
  }

  return make771(void 0);
};
