// Metro 752 · InnerKeyframe
module.exports = function(H) {
  // F753
  function make753(env) {
    return H.capture(function module752(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r6 = H.scope(env);
      r3 = metroRequire;
      r6[0] = r3;
      r4 = exports;
      r3 = dependencies;
      r6[1] = r3;
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r7, r8, [r4, r5, r3]);
      r1 = void 0;
      r4.Keyframe = r1;
      r3 = {code: "(function pnpm_KeyframeTs1(delay,animation){let[withDelay,reduceMotion]=this.__closure;return withDelay(delay,animation,reduceMotion);})"};
      r6[2] = r3;
      r3 = {code: "(function pnpm_KeyframeTs2(_,animation){let[getReduceMotionFromConfig,reduceMotion]=this.__closure;animation.reduceMotion=getReduceMotionFromConfig(reduceMotion);return animation;})"};
      r6[3] = r3;
      r3 = {code: "(function pnpm_KeyframeTs3(){let[keyframes,delayFunction,delay,withTiming,Easing,withSequence,initialValues,makeKeyframeKey,callback]=this.__closure;const animations={};const addAnimation=function(key){const keyframePoints=keyframes[key];if(keyframePoints.length===0){return;}const animation=delayFunction(delay,keyframePoints.length===1?withTiming(keyframePoints[0].value,{duration:keyframePoints[0].duration,easing:keyframePoints[0].easing?keyframePoints[0].easing:Easing.linear}):withSequence(...keyframePoints.map(function(keyframePoint){return withTiming(keyframePoint.value,{duration:keyframePoint.duration,easing:keyframePoint.easing?keyframePoint.easing:Easing.linear});})));if(key.includes('transform')){if(!('transform'in animations)){animations.transform=[];}animations.transform.push({[key.split(':')[1]]:animation});}else{animations[key]=animation;}};Object.keys(initialValues).forEach(function(key){if(key.includes('transform')){initialValues[key].forEach(function(transformProp,index){Object.keys(transformProp).forEach(function(transformPropKey){addAnimation(makeKeyframeKey(index,transformPropKey));});});}else{addAnimation(key);}});return{animations:animations,initialValues:initialValues,callback:callback};})"};
      r6[4] = r3;
      r3 = make6642(r6); r5 = r3.prototype;
      r8 = r5;
      r7 = "parseDefinitions";
      r5 = make6643(r6);
      H.own(r8, r7, r5, false);
      r7 = "duration";
      r5 = make6644(r1);
      H.own(r8, r7, r5, false);
      r7 = "delay";
      r5 = make6645(r1);
      H.own(r8, r7, r5, false);
      r7 = "withCallback";
      r5 = make6646(r1);
      H.own(r8, r7, r5, false);
      r7 = "reduceMotion";
      r5 = make6647(r1);
      H.own(r8, r7, r5, false);
      r7 = "getDelayFunction";
      r5 = make6648(r6);
      H.own(r8, r7, r5, false);
      r8 = [];
      r5 = {code: "(function makeKeyframeKey_Pnpm_KeyframeTs4(index,transformProp){return index+\"_transform:\"+transformProp;})"};
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r7 = r5;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r8;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = make20665(r1);
      r0 = 8190490332018.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r6[5] = r5;
      r4.Keyframe = r3;
      return r1;
    }, env);
  }

  // F6642 · InnerKeyframe
  function make6642(env) {
    return H.capture(function InnerKeyframe(arg1) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      const scope = H.scope(env);
      scope[0] = value;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_ReduceMotion = value5.ReduceMotion;
      const get_System = get_ReduceMotion.System;
      H.own(value, "reduceMotionV", get_System);
      const fn_build = make20658(scope);
      H.own(value, "build", fn_build);
      value.definitions = arg1;
      return value;
    }, env);
  }

  // F6643 · parseDefinitions
  function make6643(env) {
    return H.capture(function parseDefinitions() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r2 = H.scope(env);
            r2[5] = r6;
            r3 = {};
            r2[1] = r3;
            r4 = r6.definitions;
            r4 = r4.from;
            if (!r4) { block = 84; continue; }
            r4 = r6.definitions;
            r4 = r4[0];
            if (r4) { block = 435; continue; }
            r5 = r6.definitions;
            r4 = r6.definitions;
            r4 = r4.from;
            r0 = 0;
            r5[r0] = r4;
            r5 = r6.definitions;
            r4 = "from";
            r1 = delete r5[r4];
          case 84:
            r4 = r6.definitions;
            r4 = r4.to;
            if (!r4) { block = 155; continue; }
            r4 = r6.definitions;
            r4 = r4[100];
            if (r4) { block = 404; continue; }
            r5 = r6.definitions;
            r4 = r6.definitions;
            r4 = r4.to;
            r0 = 100;
            r5[r0] = r4;
            r5 = r6.definitions;
            r4 = "to";
            r1 = delete r5[r4];
          case 155:
            r4 = r6.definitions;
            r4 = r4[0];
            r5 = globalThis;
            if (r4) { block = 199; continue; }
            r8 = H.globalValue("Error");
            r7 = void 0;
            r11 = "[Reanimated] Please provide 0 or 'from' keyframe with initial state of your object.";
            r12 = r7;
            r4 = Reflect.construct(r8, [r11]);
            r4 = H.isObject(r4) ? r4 : r7;
            throw r4;
          case 199:
            r4 = r6.definitions;
            r4 = r4[0];
            r2[2] = r4;
            r8 = H.globalValue("Object");
            r7 = r8.keys;
            r9 = Reflect.apply(r7, r8, [r4]);
            r8 = r9.forEach;
            r7 = make20659(r2);
            r7 = Reflect.apply(r8, r9, [r7]);
            r8 = r6.durationV;
            r7 = 500;
            if (!r8) { block = 265; continue; }
            r7 = r6.durationV;
          case 265:
            r2[3] = r7;
            r8 = H.globalValue("Array");
            r7 = r8.from;
            r10 = H.globalValue("Object");
            r9 = r10.keys;
            r6 = r6.definitions;
            r6 = Reflect.apply(r9, r10, [r6]);
            r7 = Reflect.apply(r7, r8, [r6]);
            r6 = r7.map;
            r5 = H.globalValue("Number");
            r7 = Reflect.apply(r6, r7, [r5]);
            r5 = make20660(r2);
            r2[4] = r5;
            r5 = make20661(r2);
            r2[0] = r5;
            r6 = r7.filter;
            r1 = void 0;
            r5 = make20662(r1);
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = r7.sort;
            r5 = make20663(r1);
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = r6.forEach;
            r2 = make20664(r2);
            r2 = Reflect.apply(r5, r6, [r2]);
            r2 = {initialValues: null, keyframes: null};
            r2.initialValues = r4;
            r2.keyframes = r3;
            return r2;
          case 404:
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r3 = void 0;
            r11 = "[Reanimated] You cannot provide both keyframe 100 and 'to' as they both specified values at the end of the animation.";
            r12 = r3;
            r2 = Reflect.construct(r4, [r11]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          case 435:
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r3 = void 0;
            r11 = "[Reanimated] You cannot provide both keyframe 0 and 'from' as they both specified initial values.";
            r12 = r3;
            r2 = Reflect.construct(r4, [r11]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F6644 · duration
  function make6644(env) {
    return H.capture(function duration(arg1) {
      "use strict";
      this.durationV = arg1;
      return this;
    }, env);
  }

  // F6645 · delay
  function make6645(env) {
    return H.capture(function delay(arg1) {
      "use strict";
      this.delayV = arg1;
      return this;
    }, env);
  }

  // F6646 · withCallback
  function make6646(env) {
    return H.capture(function withCallback(arg1) {
      "use strict";
      this.callbackV = arg1;
      return this;
    }, env);
  }

  // F6647 · reduceMotion
  function make6647(env) {
    return H.capture(function reduceMotion(arg1) {
      "use strict";
      this.reduceMotionV = arg1;
      return this;
    }, env);
  }

  // F6648 · getDelayFunction
  function make6648(env) {
    return H.capture(function getDelayFunction() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r5 = this;
      r7 = env;
      r4 = r5.delayV;
      r5 = r5.reduceMotionV;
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
        r4 = make30953(r4);
        r8 = [];
        r8[0] = r10;
        r8[1] = r9;
        r4.__closure = r8;
        r0 = 5777702358539.0;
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
        r5 = make30952(r5);
        r7 = [];
        r7[0] = r9;
        r7[1] = r8;
        r5.__closure = r7;
        r0 = 1272925122743.0;
        r5.__workletHash = r0;
        r5.__initData = r6;
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F20658 · build
  function make20658(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r4 = env;
      r4 = r4[0];
      r9 = r4.delayV;
      r5 = r4.getDelayFunction;
      r10 = Reflect.apply(r5, r4, []);
      r5 = r4.parseDefinitions;
      r5 = Reflect.apply(r5, r4, []);
      r11 = r5.keyframes;
      r8 = r5.initialValues;
      r5 = r4.callbackV;
      r6 = r4.parsedAnimation;
      if (!(r6)) {
        r7 = env.p;
        r12 = r7[4];
        r6 = [];
        r6[0] = r12;
        r6[1] = r11;
        r6[2] = r10;
        r6[3] = r9;
        r10 = r7[0];
        r9 = r7[1];
        r11 = r9[1];
        r2 = void 0;
        r11 = Reflect.apply(r10, r2, [r11]);
        r11 = r11.withTiming;
        r6[4] = r11;
        r11 = r9[3];
        r11 = Reflect.apply(r10, r2, [r11]);
        r11 = r11.Easing;
        r6[5] = r11;
        r9 = r9[1];
        r9 = Reflect.apply(r10, r2, [r9]);
        r9 = r9.withSequence;
        r6[6] = r9;
        r6[7] = r8;
        r7 = r7[5];
        r6[8] = r7;
        r6[9] = r5;
        r5 = H.scope(null);
        r5[0] = r2;
        r5[1] = r2;
        r5[2] = r2;
        r5[3] = r2;
        r5[4] = r2;
        r5[5] = r2;
        r5[6] = r2;
        r5[7] = r2;
        r5[8] = r2;
        r17 = r6;
        r7 = H.begin(r17);
        r6 = r17;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r6 = r7;
        r1 = r6 === r2;
        r6 = void 0;
        if (!(r1)) {
          r6 = r8;
        }
        r16 = void 0;
        if (!(r1)) {
          r8 = r17;
          step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
          r9 = r7;
          r3 = r9 === r2;
          r16 = void 0;
          r1 = r3;
          if (!(r3)) {
            r16 = r8;
            r1 = r3;
          }
        }
        r5[0] = r16;
        r15 = void 0;
        if (!(r1)) {
          r8 = r17;
          step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
          r9 = r7;
          r3 = r9 === r2;
          r15 = void 0;
          r1 = r3;
          if (!(r3)) {
            r15 = r8;
            r1 = r3;
          }
        }
        r5[1] = r15;
        r14 = void 0;
        if (!(r1)) {
          r8 = r17;
          step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
          r9 = r7;
          r3 = r9 === r2;
          r14 = void 0;
          r1 = r3;
          if (!(r3)) {
            r14 = r8;
            r1 = r3;
          }
        }
        r5[2] = r14;
        r13 = void 0;
        if (!(r1)) {
          r8 = r17;
          step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
          r9 = r7;
          r3 = r9 === r2;
          r13 = void 0;
          r1 = r3;
          if (!(r3)) {
            r13 = r8;
            r1 = r3;
          }
        }
        r5[3] = r13;
        r12 = void 0;
        if (!(r1)) {
          r8 = r17;
          step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
          r9 = r7;
          r3 = r9 === r2;
          r12 = void 0;
          r1 = r3;
          if (!(r3)) {
            r12 = r8;
            r1 = r3;
          }
        }
        r5[4] = r12;
        r11 = void 0;
        if (!(r1)) {
          r8 = r17;
          step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
          r9 = r7;
          r3 = r9 === r2;
          r11 = void 0;
          r1 = r3;
          if (!(r3)) {
            r11 = r8;
            r1 = r3;
          }
        }
        r5[5] = r11;
        r10 = void 0;
        if (!(r1)) {
          r8 = r17;
          step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
          r9 = r7;
          r3 = r9 === r2;
          r10 = void 0;
          r1 = r3;
          if (!(r3)) {
            r10 = r8;
            r1 = r3;
          }
        }
        r5[6] = r10;
        r9 = void 0;
        if (!(r1)) {
          r8 = r17;
          step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
          r18 = r7;
          r3 = r18 === r2;
          r9 = void 0;
          r1 = r3;
          if (!(r3)) {
            r9 = r8;
            r1 = r3;
          }
        }
        r5[7] = r9;
        r8 = void 0;
        if (!(r1)) {
          step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
          r18 = r7;
          r3 = r18 === r2;
          r8 = void 0;
          r1 = r3;
          if (!(r3)) {
            r8 = r17;
            r1 = r3;
          }
        }
        r5[8] = r8;
        if (!(r1)) {
          H.close(r7, false);
        }
        r5 = make36091(r5);
        r7 = [];
        r7[0] = r16;
        r7[1] = r15;
        r7[2] = r14;
        r7[3] = r13;
        r7[4] = r12;
        r7[5] = r11;
        r7[6] = r10;
        r7[7] = r9;
        r7[8] = r8;
        r5.__closure = r7;
        r0 = 1208705628459.0;
        r5.__workletHash = r0;
        r5.__initData = r6;
        r4.parsedAnimation = r5;
        r5 = r4.parsedAnimation;
        return r5;
      }
      r4 = r4.parsedAnimation;
      return r4;
    }, env);
  }

  // F20659
  function make20659(env) {
    return H.capture(function fn20659(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = arg1;
      r2 = "transform";
      if (!(r4 === r2)) {
        r3 = r1[1];
        r2 = [];
        r3[r4] = r2;
      } else {
        r2 = globalThis;
        r5 = H.globalValue("Array");
        r4 = r5.isArray;
        r2 = r1[2];
        r3 = r2.transform;
        r3 = Reflect.apply(r4, r5, [r3]);
        if (!(r3)) {
          r0 = void 0;
          return r0;
        }
        r3 = r2.transform;
        r2 = r3.forEach;
        r1 = make30948(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20660 · getAnimationDuration
  function make20660(env) {
    return H.capture(function getAnimationDuration(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F20661 · addKeyPoint
  function make20661(env) {
    return H.capture(function addKeyPoint(arg1) {
      "use strict";
    }, env);
  }

  // F20662
  function make20662(env) {
    return H.capture(function fn20662(arg1) {
      "use strict";
      return arg1 !== 0;
    }, env);
  }

  // F20663
  function make20663(env) {
    return H.capture(function fn20663(arg1, arg2) {
      "use strict";
      return arg1 - arg2;
    }, env);
  }

  // F20664
  function make20664(env) {
    return H.capture(function fn20664(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(env);
      r4 = arg1;
      r2[0] = r4;
      r0 = 0;
      if (!(r4 < r0)) {
        r0 = 100;
        if (!(r4 > r0)) {
          r3 = env;
          r3 = r3[5];
          r3 = r3.definitions;
          r5 = r3[r4];
          r2[1] = r5;
          r3 = r5.easing;
          r2[2] = r3;
          r3 = "easing";
          r1 = delete r5[r3];
          r3 = make30950(r2);
          r2[3] = r3;
          r3 = globalThis;
          r4 = H.globalValue("Object");
          r3 = r4.keys;
          r4 = Reflect.apply(r3, r4, [r5]);
          r3 = r4.forEach;
          r2 = make30951(r2);
          r2 = Reflect.apply(r3, r4, [r2]);
          r1 = void 0;
          return r1;
        }
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r6 = "[Reanimated] Keyframe should be in between range 0 - 100.";
      r7 = r3;
      r2 = Reflect.construct(r4, [r6]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F20665 · makeKeyframeKey
  function make20665(env) {
    return H.capture(function makeKeyframeKey(arg1, arg2) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "_transform:", arg2]);
    }, env);
  }

  // F30948
  function make30948(env) {
    return H.capture(function fn30948(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg2;
      const global_Object = H.globalValue("Object");
      const get_keys = global_Object.keys;
      const value = Reflect.apply(get_keys, global_Object, [arg1]);
      const get_forEach = value.forEach;
      const value2 = make36092(scope);
      Reflect.apply(get_forEach, value, [value2]);
      return void 0;
    }, env);
  }

  // F30949
  function make30949(env) {
    return H.capture(function fn30949(arg1, arg2) {
      "use strict";
      const get_duration = arg2.duration;
      return arg1 + get_duration;
    }, env);
  }

  // F30950 · addKeyPointWith
  function make30950(env) {
    return H.capture(function addKeyPointWith(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F30951
  function make30951(env) {
    return H.capture(function fn30951(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = env;
      r10 = arg1;
      r4 = "transform";
      if (!(r10 === r4)) {
        r4 = r3[3];
        r5 = r3[1];
        r8 = r5[r10];
        if (!(typeof r4 === "function")) {
          r14 = "Trying to call a non-function";
          r4 = H.invalid(r14);
        }
        r11 = env.p;
        r4 = r11[0];
        r12 = r3[0];
        r7 = r3[2];
        if (!(typeof r4 === "function")) {
          r14 = "Trying to call a non-function";
          r4 = H.invalid(r14);
        }
        r9 = r11[1];
        r2 = r10 in r9;
        if (!(r2)) {
          r4 = globalThis;
          r6 = H.globalValue("Error");
          r5 = void 0;
          r14 = "[Reanimated] Keyframe can contain only that set of properties that were provide with initial values (keyframe 0 or 'from')";
          r15 = r5;
          r4 = Reflect.construct(r6, [r14]);
          r4 = H.isObject(r4) ? r4 : r5;
          throw r4;
        }
        r6 = r9[r10];
        r5 = r6.push;
        r4 = r11[4];
        if (!(typeof r4 === "function")) {
          r14 = "Trying to call a non-function";
          r4 = H.invalid(r14);
        }
        r4 = {duration: null, value: null, easing: null};
        r0 = 100;
        r0 = r12 / r0;
        r11 = r11[3];
        r0 = r0 * r11;
        r11 = r9[r10];
        r10 = r11.reduce;
        r1 = 0;
        r2 = void 0;
        r9 = make30949(r2);
        r9 = Reflect.apply(r10, r11, [r9, r1]);
        r0 = r0 - r9;
        r4.duration = r0;
        r4.value = r8;
        r4.easing = r7;
        r4 = Reflect.apply(r5, r6, [r4]);
      } else {
        r4 = globalThis;
        r7 = H.globalValue("Array");
        r6 = r7.isArray;
        r4 = r3[1];
        r5 = r4.transform;
        r5 = Reflect.apply(r6, r7, [r5]);
        if (!(r5)) {
          r2 = void 0;
          return r2;
        }
        r5 = r4.transform;
        r4 = r5.forEach;
        r3 = make36093(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F30952 · pnpm_KeyframeTs1
  function make30952(env) {
    return H.capture(function pnpm_KeyframeTs1(arg1, arg2) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      return value(arg1, arg2, value2);
    }, env);
  }

  // F30953 · pnpm_KeyframeTs2
  function make30953(env) {
    return H.capture(function pnpm_KeyframeTs2(arg1, arg2) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value(value2);
      arg2.reduceMotion = value3;
      return arg2;
    }, env);
  }

  // F36091 · pnpm_KeyframeTs3
  function make36091(env) {
    return H.capture(function pnpm_KeyframeTs3() {
      "use strict";
      const scope = H.scope(env);
      const value = {};
      scope[0] = value;
      scope[1] = make38154(scope);
      const global_Object = H.globalValue("Object");
      const get_keys = global_Object.keys;
      const value2 = env[6];
      const value3 = Reflect.apply(get_keys, global_Object, [value2]);
      const get_forEach = value3.forEach;
      const value4 = make38155(scope);
      Reflect.apply(get_forEach, value3, [value4]);
      const value5 = {animations: null, initialValues: null, callback: null};
      value5.animations = value;
      value5.initialValues = value2;
      const value6 = env[8];
      value5.callback = value6;
      return value5;
    }, env);
  }

  // F36092
  function make36092(env) {
    return H.capture(function fn36092(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env.p;
      r3 = r1[1];
      r1 = env.p.p;
      r1 = r1[5];
      r2 = env;
      r6 = r2[0];
      if (!(typeof r1 === "function")) {
        r9 = "Trying to call a non-function";
        r1 = H.invalid(r9);
      }
      r5 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r2 = "_transform:";
      r1 = "";
      r2 = Reflect.apply(r4, r1, [r6, r2, r5]);
      r1 = [];
      r3[r2] = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36093
  function make36093(env) {
    return H.capture(function fn36093(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const global_Object = H.globalValue("Object");
      const get_keys = global_Object.keys;
      const value = Reflect.apply(get_keys, global_Object, [arg1]);
      const get_forEach = value.forEach;
      const value2 = make38156(scope);
      Reflect.apply(get_forEach, value, [value2]);
      return void 0;
    }, env);
  }

  // F38154 · addAnimation
  function make38154(env) {
    return H.capture(function addAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r10 = arg1;
      r11 = env.p;
      r4 = r11[0];
      r12 = r4[r10];
      r4 = r12.length;
      r0 = 0;
      if (!(r4 === r0)) {
        r7 = r11[1];
        r6 = r11[2];
        r4 = r12.length;
        r1 = 1;
        if (!(r4 === r1)) {
          r5 = r11[5];
          r8 = r12.map;
          r4 = make38834(r11);
          r15 = Reflect.apply(r8, r12, [r4]);
          r4 = [];
          r16 = r4;
          r14 = 0;
          r0 = H.append(r16, r15, r14);
          r14 = void 0;
          r16 = r5;
          r15 = r4;
          r5 = Reflect.apply(r16, r14, r15);
        } else {
          r9 = r11[3];
          r4 = r12[0];
          r8 = r4.value;
          r4 = {duration: null, easing: null};
          r13 = r12[0];
          r13 = r13.duration;
          r4.duration = r13;
          r13 = r12[0];
          r13 = r13.easing;
          if (!(r13)) {
            r11 = r11[4];
            r11 = r11.linear;
          } else {
            r12 = r12[0];
            r11 = r12.easing;
          }
          r4.easing = r11;
          r2 = void 0;
          r5 = Reflect.apply(r9, r2, [r8, r4]);
        }
        r4 = env;
        r2 = void 0;
        r8 = Reflect.apply(r7, r2, [r6, r5]);
        r6 = r10.includes;
        r5 = "transform";
        r6 = Reflect.apply(r6, r10, [r5]);
        r4 = r4[0];
        if (!(r6)) {
          r4[r10] = r8;
        } else {
          r3 = r5 in r4;
          if (!(r3)) {
            r5 = [];
            r4.transform = r5;
          }
          r6 = r4.transform;
          r5 = r6.push;
          r4 = {};
          r9 = r10.split;
          r7 = ":";
          r7 = Reflect.apply(r9, r10, [r7]);
          r7 = r7[1];
          H.own(r4, r7, r8, true);
          r4 = Reflect.apply(r5, r6, [r4]);
        }
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F38155
  function make38155(env) {
    return H.capture(function fn38155(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = arg1;
      r5 = r4.includes;
      r3 = "transform";
      r3 = Reflect.apply(r5, r4, [r3]);
      if (!(r3)) {
        r3 = r2[1];
        r0 = 0;
        r1 = Reflect.apply(r3, r0, [r4]);
      } else {
        r3 = env.p;
        r3 = r3[6];
        r4 = r3[r4];
        r3 = r4.forEach;
        r2 = make38835(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F38156
  function make38156(env) {
    return H.capture(function fn38156(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = env;
      r5 = env.p;
      r4 = r5[3];
      r3 = env.p.p.p;
      r3 = r3[5];
      r11 = r6[1];
      if (!(typeof r3 === "function")) {
        r14 = "Trying to call a non-function";
        r3 = H.invalid(r14);
      }
      r7 = arg1;
      r3 = globalThis;
      r8 = H.globalValue("HermesInternal");
      r10 = r8.concat;
      r9 = "_transform:";
      r8 = "";
      r9 = Reflect.apply(r10, r8, [r11, r9, r7]);
      r6 = r6[0];
      r7 = r6[r7];
      if (!(typeof r4 === "function")) {
        r14 = "Trying to call a non-function";
        r4 = H.invalid(r14);
      }
      r10 = r5.p;
      r4 = r10[0];
      r11 = r5[0];
      r6 = r5[2];
      if (!(typeof r4 === "function")) {
        r14 = "Trying to call a non-function";
        r4 = H.invalid(r14);
      }
      r8 = r10[1];
      r2 = r9 in r8;
      if (!(r2)) {
        r5 = H.globalValue("Error");
        r4 = void 0;
        r14 = "[Reanimated] Keyframe can contain only that set of properties that were provide with initial values (keyframe 0 or 'from')";
        r15 = r4;
        r3 = Reflect.construct(r5, [r14]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r5 = r8[r9];
      r4 = r5.push;
      r3 = r10[4];
      if (!(typeof r3 === "function")) {
        r14 = "Trying to call a non-function";
        r3 = H.invalid(r14);
      }
      r3 = {duration: null, value: null, easing: null};
      r0 = 100;
      r0 = r11 / r0;
      r10 = r10[3];
      r0 = r0 * r10;
      r10 = r8[r9];
      r9 = r10.reduce;
      r1 = 0;
      r2 = void 0;
      r8 = make30949(r2);
      r8 = Reflect.apply(r9, r10, [r8, r1]);
      r0 = r0 - r8;
      r3.duration = r0;
      r3.value = r7;
      r3.easing = r6;
      r3 = Reflect.apply(r4, r5, [r3]);
      return r2;
    }, env);
  }

  // F38834
  function make38834(env) {
    return H.capture(function fn38834(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r5 = arg1;
      r3 = r4[3];
      r2 = r5.value;
      r1 = {duration: null, easing: null};
      r6 = r5.duration;
      r1.duration = r6;
      r6 = r5.easing;
      if (!(r6)) {
        r4 = r4[4];
        r4 = r4.linear;
      } else {
        r4 = r5.easing;
      }
      r1.easing = r4;
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F38835
  function make38835(env) {
    return H.capture(function fn38835(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg2;
      const global_Object = H.globalValue("Object");
      const get_keys = global_Object.keys;
      const value = Reflect.apply(get_keys, global_Object, [arg1]);
      const get_forEach = value.forEach;
      const value2 = make39176(scope);
      Reflect.apply(get_forEach, value, [value2]);
      return void 0;
    }, env);
  }

  // F39176
  function make39176(env) {
    return H.capture(function fn39176(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env.p.p;
      const value3 = value2[7];
      const value4 = env[0];
      const value5 = value3(value4, arg1);
      Reflect.apply(value, 0, [value5]);
      return void 0;
    }, env);
  }

  return make753(void 0);
};
