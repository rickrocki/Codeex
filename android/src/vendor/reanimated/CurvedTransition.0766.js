// Metro 766 · CurvedTransition
module.exports = function(H) {
  // F767
  function make767(env) {
    return H.capture(function module766(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.CurvedTransition = r0;
      r5 = {code: "(function pnpm_CurvedTransitionTs1(values){let[delayFunction,delay,withTiming,duration,easing,callback]=this.__closure;return{initialValues:{originX:values.currentOriginX,originY:values.currentOriginY,width:values.currentWidth,height:values.currentHeight},animations:{originX:delayFunction(delay,withTiming(values.targetOriginX,{duration:duration,easing:easing.easingX})),originY:delayFunction(delay,withTiming(values.targetOriginY,{duration:duration,easing:easing.easingY})),width:delayFunction(delay,withTiming(values.targetWidth,{duration:duration,easing:easing.easingWidth})),height:delayFunction(delay,withTiming(values.targetHeight,{duration:duration,easing:easing.easingHeight}))},callback:callback};})"};
      r3[2] = r5;
      r3[3] = r0;
      r1 = r1[0];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.BaseAnimationBuilder;
      r1 = H.derived(make6842(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "createInstance";
      r4 = make6843(r3);
      H.own(r1, r5, r4, false);
      r5 = "easingX";
      r4 = make6844(r0);
      H.own(r1, r5, r4, false);
      r4 = make6845(r0);
      H.own(r6, r5, r4, false);
      r5 = "easingY";
      r4 = make6846(r0);
      H.own(r1, r5, r4, false);
      r4 = make6847(r0);
      H.own(r6, r5, r4, false);
      r5 = "easingWidth";
      r4 = make6848(r0);
      H.own(r1, r5, r4, false);
      r4 = make6849(r0);
      H.own(r6, r5, r4, false);
      r5 = "easingHeight";
      r4 = make6850(r0);
      H.own(r1, r5, r4, false);
      r4 = make6851(r0);
      H.own(r6, r5, r4, false);
      r3[3] = r1;
      r3[4] = r1;
      r3 = "CurvedTransition";
      H.own(r1, "presetName", r3);
      r2.CurvedTransition = r1;
      return r0;
    }, env);
  }

  // F6842 · CurvedTransition
  function make6842(env) {
    return H.capture(function CurvedTransition() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const value4 = env[0];
      const value5 = env[1];
      const value6 = value5[1];
      const value7 = value4(value6);
      const get_Easing = value7.Easing;
      const get_in = get_Easing.in;
      const value8 = value5[1];
      const value9 = value4(value8);
      const get_Easing2 = value9.Easing;
      const get_ease = get_Easing2.ease;
      const value10 = Reflect.apply(get_in, get_Easing, [get_ease]);
      H.own(value3, "easingXV", value10);
      const value11 = value5[1];
      const value12 = value4(value11);
      const get_Easing3 = value12.Easing;
      const get_out = get_Easing3.out;
      const value13 = value5[1];
      const value14 = value4(value13);
      const get_Easing4 = value14.Easing;
      const get_ease2 = get_Easing4.ease;
      const value15 = Reflect.apply(get_out, get_Easing3, [get_ease2]);
      H.own(value3, "easingYV", value15);
      const value16 = value5[1];
      const value17 = value4(value16);
      const get_Easing5 = value17.Easing;
      const get_in2 = get_Easing5.in;
      const value18 = value5[1];
      const value19 = value4(value18);
      const get_Easing6 = value19.Easing;
      const get_exp = get_Easing6.exp;
      const value20 = Reflect.apply(get_in2, get_Easing5, [get_exp]);
      H.own(value3, "easingWidthV", value20);
      const value21 = value5[1];
      const value22 = value4(value21);
      const get_Easing7 = value22.Easing;
      const get_out2 = get_Easing7.out;
      const value23 = value5[1];
      const value24 = value4(value23);
      const get_Easing8 = value24.Easing;
      const get_exp2 = get_Easing8.exp;
      const value25 = Reflect.apply(get_out2, get_Easing7, [get_exp2]);
      H.own(value3, "easingHeightV", value25);
      const fn_build = make20765(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6843 · createInstance
  function make6843(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[3];
      return Reflect.construct(value, []);
    }, env);
  }

  // F6844 · easingX
  function make6844(env) {
    return H.capture(function easingX(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_easingX = value.easingX;
      return Reflect.apply(get_easingX, value, [arg1]);
    }, env);
  }

  // F6845 · easingX
  function make6845(env) {
    return H.capture(function easingX(arg1) {
      "use strict";
      this.easingXV = arg1;
      return this;
    }, env);
  }

  // F6846 · easingY
  function make6846(env) {
    return H.capture(function easingY(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_easingY = value.easingY;
      return Reflect.apply(get_easingY, value, [arg1]);
    }, env);
  }

  // F6847 · easingY
  function make6847(env) {
    return H.capture(function easingY(arg1) {
      "use strict";
      this.easingYV = arg1;
      return this;
    }, env);
  }

  // F6848 · easingWidth
  function make6848(env) {
    return H.capture(function easingWidth(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_easingWidth = value.easingWidth;
      return Reflect.apply(get_easingWidth, value, [arg1]);
    }, env);
  }

  // F6849 · easingWidth
  function make6849(env) {
    return H.capture(function easingWidth(arg1) {
      "use strict";
      this.easingWidthV = arg1;
      return this;
    }, env);
  }

  // F6850 · easingHeight
  function make6850(env) {
    return H.capture(function easingHeight(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_easingHeight = value.easingHeight;
      return Reflect.apply(get_easingHeight, value, [arg1]);
    }, env);
  }

  // F6851 · easingHeight
  function make6851(env) {
    return H.capture(function easingHeight(arg1) {
      "use strict";
      this.easingHeightV = arg1;
      return this;
    }, env);
  }

  // F20765 · build
  function make20765(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r4 = env;
      r5 = r4[0];
      r4 = r5.getDelayFunction;
      r10 = Reflect.apply(r4, r5, []);
      r4 = r5.callbackV;
      r6 = r5.getDelay;
      r9 = Reflect.apply(r6, r5, []);
      r7 = r5.durationV;
      r1 = null;
      if (!(!(r7 == r1))) {
        r7 = 300;
      }
      r6 = {easingX: null, easingY: null, easingWidth: null, easingHeight: null};
      r8 = r5.easingXV;
      r6.easingX = r8;
      r8 = r5.easingYV;
      r6.easingY = r8;
      r8 = r5.easingWidthV;
      r6.easingWidth = r8;
      r5 = r5.easingHeightV;
      r6.easingHeight = r5;
      r8 = env.p;
      r11 = r8[2];
      r5 = [];
      r5[0] = r11;
      r5[1] = r10;
      r5[2] = r9;
      r9 = r8[0];
      r8 = r8[1];
      r8 = r8[2];
      r2 = void 0;
      r8 = Reflect.apply(r9, r2, [r8]);
      r8 = r8.withTiming;
      r5[3] = r8;
      r5[4] = r7;
      r5[5] = r6;
      r5[6] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r13 = r5;
      r6 = H.begin(r13);
      r5 = r13;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r12 = void 0;
      if (!(r1)) {
        r7 = r13;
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
      r4[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        r7 = r13;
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
      r4[1] = r11;
      r10 = void 0;
      if (!(r1)) {
        r7 = r13;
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
      r4[2] = r10;
      r9 = void 0;
      if (!(r1)) {
        r7 = r13;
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
      r4[3] = r9;
      r8 = void 0;
      if (!(r1)) {
        r7 = r13;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r14 = r6;
        r3 = r14 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[4] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
        r14 = r6;
        r3 = r14 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r13;
          r1 = r3;
        }
      }
      r4[5] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make36172(r4);
      r6 = [];
      r6[0] = r12;
      r6[1] = r11;
      r6[2] = r10;
      r6[3] = r9;
      r6[4] = r8;
      r6[5] = r7;
      r4.__closure = r6;
      r0 = 16947476180931.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F36172 · pnpm_CurvedTransitionTs1
  function make36172(env) {
    return H.capture(function pnpm_CurvedTransitionTs1(arg1) {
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
      const value7 = {duration: null, easing: null};
      const value8 = env[3];
      value7.duration = value8;
      const value9 = env[4];
      const get_easingX = value9.easingX;
      value7.easing = get_easingX;
      const value10 = value6(get_targetOriginX, value7);
      const value11 = value4(value5, value10);
      value3.originX = value11;
      const get_targetOriginY = arg1.targetOriginY;
      const value12 = {duration: null, easing: null};
      value12.duration = value8;
      const get_easingY = value9.easingY;
      value12.easing = get_easingY;
      const value13 = value6(get_targetOriginY, value12);
      const value14 = value4(value5, value13);
      value3.originY = value14;
      const get_targetWidth = arg1.targetWidth;
      const value15 = {duration: null, easing: null};
      value15.duration = value8;
      const get_easingWidth = value9.easingWidth;
      value15.easing = get_easingWidth;
      const value16 = value6(get_targetWidth, value15);
      const value17 = value4(value5, value16);
      value3.width = value17;
      const get_targetHeight = arg1.targetHeight;
      const value18 = {duration: null, easing: null};
      value18.duration = value8;
      const get_easingHeight = value9.easingHeight;
      value18.easing = get_easingHeight;
      const value19 = value6(get_targetHeight, value18);
      const value20 = value4(value5, value19);
      value3.height = value20;
      value.animations = value3;
      const value21 = env[5];
      value.callback = value21;
      return value;
    }, env);
  }

  return make767(void 0);
};
