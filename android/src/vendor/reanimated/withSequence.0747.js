// Metro 747 · withSequence
module.exports = function(H) {
  // F748
  function make748(env) {
    return H.capture(function module747(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r7 = metroRequire;
      r5 = exports;
      r4 = dependencies;
      r6 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r5, r8, r6]);
      r2 = void 0;
      r5.withSequence = r2;
      r6 = [];
      r8 = {code: H.text[8]};
      r6[0] = r8;
      r8 = r4[0];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.logger;
      r6[1] = r8;
      r8 = r4[1];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.defineAnimation;
      r6[2] = r8;
      r8 = {code: "(function pnpm_sequenceTs1(){let[getReduceMotionForAnimation,reduceMotion]=this.__closure;return{onStart:function(animation,value){return animation.current=value;},onFrame:function(){return true;},current:0,animationIndex:0,reduceMotion:getReduceMotionForAnimation(reduceMotion)};})"};
      r6[3] = r8;
      r4 = r4[1];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.getReduceMotionForAnimation;
      r6[4] = r4;
      r4 = {code: "(function pnpm_sequenceTs2(){let[_animations,getReduceMotionForAnimation,reduceMotion]=this.__closure;const animations=_animations.map(function(a){const result=typeof a==='function'?a():a;result.finished=false;return result;});function findNextNonReducedMotionAnimationIndex(index){while(index<animations.length-1&&animations[index].reduceMotion){if(typeof animations[index].callback==='function'){var _animations$index$cal,_animations$index;(_animations$index$cal=(_animations$index=animations[index]).callback)===null||_animations$index$cal===void 0||_animations$index$cal.call(_animations$index,true);}index++;}return index;}const callback=function(finished){if(finished){return;}animations.forEach(function(animation){if(typeof animation.callback==='function'&&!animation.finished){animation.callback(finished);}});};function sequence(animation,now){const currentAnim=animations[animation.animationIndex];const finished=currentAnim.onFrame(currentAnim,now);animation.current=currentAnim.current;if(finished){if(currentAnim.callback){currentAnim.callback(true);}currentAnim.finished=true;animation.animationIndex=findNextNonReducedMotionAnimationIndex(animation.animationIndex+1);if(animation.animationIndex<animations.length){const nextAnim=animations[animation.animationIndex];nextAnim.onStart(nextAnim,currentAnim.current,now,currentAnim);return false;}return true;}return false;}function onStart(animation,value,now,previousAnimation){animations.forEach(function(anim){if(anim.reduceMotion===undefined){anim.reduceMotion=animation.reduceMotion;}});animation.animationIndex=findNextNonReducedMotionAnimationIndex(0);if(previousAnimation===undefined){previousAnimation=animations[animations.length-1];}const currentAnimation=animations[animation.animationIndex];currentAnimation.onStart(currentAnimation,value,now,previousAnimation);}return{isHigherOrder:true,onFrame:sequence,onStart:onStart,animationIndex:0,current:animations[0].current,callback:callback,reduceMotion:getReduceMotionForAnimation(reduceMotion)};})"};
      r6[5] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r13 = r6;
      r7 = H.begin(r13);
      r6 = r13;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r12 = void 0;
      if (!(r1)) {
        r8 = r13;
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
      r4[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r13;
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
      r4[1] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r13;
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
      r4[2] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r13;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r14 = r7;
        r3 = r14 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[3] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
        r14 = r7;
        r3 = r14 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r13;
          r1 = r3;
        }
      }
      r4[4] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20634(r4);
      r7 = [];
      r7[0] = r12;
      r7[1] = r11;
      r7[2] = r10;
      r7[3] = r9;
      r7[4] = r8;
      r4.__closure = r7;
      r0 = 8592597901848.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.withSequence = r4;
      return r2;
    }, env);
  }

  // F20634 · withSequence
  function make20634(env) {
    return H.capture(function withSequence(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r8 = arg1;
      r18 = 1;
      r6 = H.rest(arguments, r18);
      r3 = void 0;
      r5 = void 0;
      if (r8) {
        r5 = r8;
        if (!(typeof r5 === "string")) {
          r7 = r6.unshift;
          r7 = Reflect.apply(r7, r6, [r8]);
          r5 = void 0;
        }
      }
      r8 = env;
      r7 = r6.length;
      r0 = 0;
      if (!(r7 === r0)) {
        r9 = r8[1];
        r7 = r6[0];
        r11 = r8[4];
        r10 = [];
        r10[0] = r11;
        r10[1] = r6;
        r6 = r8[3];
        r10[2] = r6;
        r10[3] = r5;
        r6 = H.scope(null);
        r6[0] = r3;
        r6[1] = r3;
        r6[2] = r3;
        r15 = r10;
        r11 = H.begin(r15);
        r10 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r10 = r11;
        r2 = r10 === r3;
        r10 = void 0;
        if (!(r2)) {
          r10 = r12;
        }
        r14 = void 0;
        if (!(r2)) {
          r12 = r15;
          step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
          r13 = r11;
          r4 = r13 === r3;
          r14 = void 0;
          r2 = r4;
          if (!(r4)) {
            r14 = r12;
            r2 = r4;
          }
        }
        r6[0] = r14;
        r13 = void 0;
        if (!(r2)) {
          r12 = r15;
          step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
          r16 = r11;
          r4 = r16 === r3;
          r13 = void 0;
          r2 = r4;
          if (!(r4)) {
            r13 = r12;
            r2 = r4;
          }
        }
        r6[1] = r13;
        r12 = void 0;
        if (!(r2)) {
          step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
          r16 = r11;
          r4 = r16 === r3;
          r12 = void 0;
          r2 = r4;
          if (!(r4)) {
            r12 = r15;
            r2 = r4;
          }
        }
        r6[2] = r12;
        if (!(r2)) {
          H.close(r11, false);
        }
        r6 = make36079(r6);
        r11 = [];
        r11[0] = r14;
        r11[1] = r13;
        r11[2] = r12;
        r6.__closure = r11;
        r1 = 14840811636801.0;
        r6.__workletHash = r1;
        r6.__initData = r10;
        r6 = Reflect.apply(r9, r3, [r7, r6]);
        return r6;
      }
      r9 = r8[0];
      r7 = r9.warn;
      r6 = "No animation was provided for the sequence";
      r6 = Reflect.apply(r7, r9, [r6]);
      r6 = r8[1];
      r9 = r8[2];
      r7 = [];
      r7[0] = r9;
      r8 = r8[3];
      r7[1] = r8;
      r7[2] = r5;
      r5 = H.scope(null);
      r5[0] = r3;
      r5[1] = r3;
      r11 = r7;
      r8 = H.begin(r11);
      r7 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r9;
      }
      r10 = void 0;
      if (!(r2)) {
        r9 = r11;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r12 = r8;
        r4 = r12 === r3;
        r10 = void 0;
        r2 = r4;
        if (!(r4)) {
          r10 = r9;
          r2 = r4;
        }
      }
      r5[0] = r10;
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r4 = r12 === r3;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r11;
          r2 = r4;
        }
      }
      r5[1] = r9;
      if (!(r2)) {
        H.close(r8, false);
      }
      r5 = make36078(r5);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r5.__closure = r8;
      r1 = 2747258199056.0;
      r5.__workletHash = r1;
      r5.__initData = r7;
      r5 = Reflect.apply(r6, r3, [r0, r5]);
      return r5;
    }, env);
  }

  // F36078 · pnpm_sequenceTs1
  function make36078(env) {
    return H.capture(function pnpm_sequenceTs1() {
      "use strict";
      const value = {onStart: null, onFrame: null, current: 0, animationIndex: 0, reduceMotion: null};
      value.onStart = make38141(void 0);
      value.onFrame = make38142(void 0);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value2(value3);
      value.reduceMotion = value4;
      return value;
    }, env);
  }

  // F36079 · pnpm_sequenceTs2
  function make36079(env) {
    return H.capture(function pnpm_sequenceTs2() {
      "use strict";
      const scope = H.scope(null);
      const value = env[0];
      const get_map = value.map;
      const value2 = make38145(void 0);
      const value3 = Reflect.apply(get_map, value, [value2]);
      scope[0] = value3;
      const value4 = {isHigherOrder: true, onFrame: null, onStart: null, animationIndex: 0, current: null, callback: null, reduceMotion: null};
      value4.onFrame = make38143(scope);
      value4.onStart = make38144(scope);
      const value5 = value3[0];
      const get_current = value5.current;
      value4.current = get_current;
      value4.callback = make38146(scope);
      const value6 = env[1];
      const value7 = env[2];
      const value8 = value6(value7);
      value4.reduceMotion = value8;
      return value4;
    }, env);
  }

  // F38141 · onStart
  function make38141(env) {
    return H.capture(function onStart(arg1, arg2) {
      "use strict";
      arg1.current = arg2;
      return arg2;
    }, env);
  }

  // F38142 · onFrame
  function make38142(env) {
    return H.capture(function onFrame() {
      "use strict";
      return true;
    }, env);
  }

  // F38143 · sequence
  function make38143(env) {
    return H.capture(function sequence(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r5 = arg1;
            r9 = arg2;
            r6 = r12[0];
            r7 = r5.animationIndex;
            r8 = r6[r7];
            r7 = r8.onFrame;
            r7 = Reflect.apply(r7, r8, [r8, r9]);
            r10 = r8.current;
            r5.current = r10;
            if (r7) { block = 53; continue; }
            r3 = false;
            return r3;
          case 53:
            r7 = r8.callback;
            if (!r7) { block = 73; continue; }
            r7 = r8.callback;
            r3 = true;
            r7 = Reflect.apply(r7, r8, [r3]);
          case 73:
            r3 = true;
            r8.finished = r3;
            r7 = r5.animationIndex;
            r1 = 1;
            r13 = r7 + r1;
            r7 = r6.length;
            r0 = r7 - r1;
            r7 = r13;
            if (!(r13 < r0)) { block = 211; continue; }
            r10 = r6[r13];
            r10 = r10.reduceMotion;
            r4 = null;
            r11 = r13;
            r7 = r11;
            if (!r10) { block = 211; continue; }
          case 131:
            r10 = r12[0];
            r13 = r10[r11];
            r14 = r13.callback;
            r13 = r11;
            if (!(typeof r14 === "function")) { block = 173; continue; }
            r15 = r10[r13];
            r14 = r15.callback;
            if (r14 == r4) { block = 173; continue; }
            r14 = Reflect.apply(r14, r15, [r3]);
          case 173:
            r0 = H.inc(r13);
            r13 = r10.length;
            r2 = r13 - r1;
            r7 = r0;
            if (!(r0 < r2)) { block = 211; continue; }
            r10 = r10[r0];
            r10 = r10.reduceMotion;
            r11 = r0;
            r7 = r11;
            if (r10) { block = 131; continue; }
          case 211:
            r5.animationIndex = r7;
            r10 = r5.animationIndex;
            r7 = r6.length;
            if (r10 < r7) { block = 234; continue; }
            return r3;
          case 234:
            r5 = r5.animationIndex;
            r7 = r6[r5];
            r6 = r7.onStart;
            r18 = r8.current;
            r20 = r7;
            r19 = r7;
            r17 = r9;
            r16 = r8;
            r5 = Reflect.apply(r6, r20, [r19, r18, r17, r16]);
            r3 = false;
            return r3;
        }
      }
    }, env);
  }

  // F38144 · onStart
  function make38144(env) {
    return H.capture(function onStart(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r9 = H.scope(null);
            r7 = arg1;
            r9[0] = r7;
            r8 = r10[0];
            r11 = r8.forEach;
            r9 = make38832(r9);
            r9 = Reflect.apply(r11, r8, [r9]);
            r9 = r8.length;
            r3 = 1;
            r1 = r9 - r3;
            r0 = 0;
            r2 = 0;
            if (!(r0 < r1)) { block = 157; continue; }
            r9 = r8[0];
            r9 = r9.reduceMotion;
            r5 = true;
            r6 = null;
            r1 = 0;
            r2 = 0;
            if (!r9) { block = 157; continue; }
          case 76:
            r9 = r10[0];
            r11 = r9[r1];
            r11 = r11.callback;
            r0 = r1;
            if (!(typeof r11 === "function")) { block = 118; continue; }
            r12 = r9[r0];
            r11 = r12.callback;
            if (r11 == r6) { block = 118; continue; }
            r11 = Reflect.apply(r11, r12, [r5]);
          case 118:
            r0 = r0 + r3;
            r11 = r9.length;
            r4 = r11 - r3;
            r2 = r0;
            if (!(r0 < r4)) { block = 157; continue; }
            r9 = r9[r0];
            r9 = r9.reduceMotion;
            r1 = r0;
            r2 = r1;
            if (r9) { block = 76; continue; }
          case 157:
            r11 = arg4;
            r7.animationIndex = r2;
            r6 = void 0;
            if (!(r11 === r6)) { block = 185; continue; }
            r9 = r8.length;
            r3 = r9 - r3;
            r11 = r8[r3];
          case 185:
            r15 = arg2;
            r14 = arg3;
            r7 = r7.animationIndex;
            r8 = r8[r7];
            r7 = r8.onStart;
            r17 = r8;
            r16 = r8;
            r13 = r11;
            r7 = Reflect.apply(r7, r17, [r16, r15, r14, r13]);
            return r6;
        }
      }
    }, env);
  }

  // F38145
  function make38145(env) {
    return H.capture(function fn38145(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = arg1;
      r1 = r2;
      if (!(!(typeof r1 === "function"))) {
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, []);
      }
      r0 = false;
      r1.finished = r0;
      return r1;
    }, env);
  }

  // F38146 · callback
  function make38146(env) {
    return H.capture(function callback(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      r0 = void 0;
      if (!(r2)) {
        r2 = env;
        r3 = r2[0];
        r2 = r3.forEach;
        r1 = make38833(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F38832
  function make38832(env) {
    return H.capture(function fn38832(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2.reduceMotion;
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = env;
        r1 = r1[0];
        r1 = r1.reduceMotion;
        r2.reduceMotion = r1;
      }
      return r0;
    }, env);
  }

  // F38833
  function make38833(env) {
    return H.capture(function fn38833(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = r3.callback;
      if (!(!(typeof r1 === "function"))) {
        r1 = r3.finished;
        if (!(r1)) {
          r1 = env;
          r2 = r3.callback;
          r1 = r1[0];
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make748(void 0);
};
