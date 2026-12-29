// Metro 746 · withRepeat
module.exports = function(H) {
  // F747
  function make747(env) {
    return H.capture(function module746(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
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
      r5.withRepeat = r2;
      r6 = [];
      r8 = {code: "(function pnpm_repeatTs2(_nextAnimation,numberOfReps=2,reverse=false,callback,reduceMotion){let[defineAnimation,_worklet_9348431970429_init_data,getReduceMotionForAnimation]=this.__closure;return defineAnimation(_nextAnimation,function pnpm_repeatTs1Factory([_worklet_9348431970429_init_data,_nextAnimation,numberOfReps,reverse,callback,getReduceMotionForAnimation,reduceMotion]){const pnpm_repeatTs1=function(){const nextAnimation=typeof _nextAnimation==='function'?_nextAnimation():_nextAnimation;function repeat(animation,now){const finished=nextAnimation.onFrame(nextAnimation,now);animation.current=nextAnimation.current;if(finished){animation.reps+=1;if(nextAnimation.callback){nextAnimation.callback(true,animation.current);}if(animation.reduceMotion||numberOfReps>0&&animation.reps>=numberOfReps){return true;}const startValue=reverse?nextAnimation.current:animation.startValue;if(reverse){nextAnimation.toValue=animation.startValue;animation.startValue=startValue;}nextAnimation.onStart(nextAnimation,startValue,now,nextAnimation.previousAnimation);return false;}return false;}const repCallback=function(finished){if(callback){callback(finished);}if(!finished&&nextAnimation.callback){nextAnimation.callback(false);}};function onStart(animation,value,now,previousAnimation){animation.startValue=value;animation.reps=0;if(nextAnimation.reduceMotion===undefined){nextAnimation.reduceMotion=animation.reduceMotion;}if(animation.reduceMotion&&reverse&&(numberOfReps<=0||numberOfReps%2===0)){animation.current=animation.startValue;animation.onFrame=function(){return true;};}else{nextAnimation.onStart(nextAnimation,value,now,previousAnimation);}}return{isHigherOrder:true,onFrame:repeat,onStart:onStart,reps:0,current:nextAnimation.current,callback:repCallback,startValue:0,reduceMotion:getReduceMotionForAnimation(reduceMotion)};};pnpm_repeatTs1.__closure=[_nextAnimation,numberOfReps,reverse,callback,getReduceMotionForAnimation,reduceMotion];pnpm_repeatTs1.__workletHash=9348431970429;pnpm_repeatTs1.__initData=_worklet_9348431970429_init_data;return pnpm_repeatTs1;}([_worklet_9348431970429_init_data,_nextAnimation,numberOfReps,reverse,callback,getReduceMotionForAnimation,reduceMotion]));})"};
      r6[0] = r8;
      r8 = r4[0];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.defineAnimation;
      r6[1] = r8;
      r8 = {code: "(function pnpm_repeatTs1(){let[_nextAnimation,numberOfReps,reverse,callback,getReduceMotionForAnimation,reduceMotion]=this.__closure;const nextAnimation=typeof _nextAnimation==='function'?_nextAnimation():_nextAnimation;function repeat(animation,now){const finished=nextAnimation.onFrame(nextAnimation,now);animation.current=nextAnimation.current;if(finished){animation.reps+=1;if(nextAnimation.callback){nextAnimation.callback(true,animation.current);}if(animation.reduceMotion||numberOfReps>0&&animation.reps>=numberOfReps){return true;}const startValue=reverse?nextAnimation.current:animation.startValue;if(reverse){nextAnimation.toValue=animation.startValue;animation.startValue=startValue;}nextAnimation.onStart(nextAnimation,startValue,now,nextAnimation.previousAnimation);return false;}return false;}const repCallback=function(finished){if(callback){callback(finished);}if(!finished&&nextAnimation.callback){nextAnimation.callback(false);}};function onStart(animation,value,now,previousAnimation){animation.startValue=value;animation.reps=0;if(nextAnimation.reduceMotion===undefined){nextAnimation.reduceMotion=animation.reduceMotion;}if(animation.reduceMotion&&reverse&&(numberOfReps<=0||numberOfReps%2===0)){animation.current=animation.startValue;animation.onFrame=function(){return true;};}else{nextAnimation.onStart(nextAnimation,value,now,previousAnimation);}}return{isHigherOrder:true,onFrame:repeat,onStart:onStart,reps:0,current:nextAnimation.current,callback:repCallback,startValue:0,reduceMotion:getReduceMotionForAnimation(reduceMotion)};})"};
      r6[2] = r8;
      r4 = r4[0];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.getReduceMotionForAnimation;
      r6[3] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r11 = r6;
      r7 = H.begin(r11);
      r6 = r11;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r10 = void 0;
      if (!(r1)) {
        r8 = r11;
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
      r4[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r11;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[1] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r4[2] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20633(r4);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r4.__closure = r7;
      r0 = 6313809781548.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.withRepeat = r4;
      return r2;
    }, env);
  }

  // F20633 · pnpm_repeatTs2
  function make20633(env) {
    return H.capture(function pnpm_repeatTs2(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r9 = arguments[1];
      r2 = void 0;
      if (!(!(r9 === r2))) {
        r9 = 2;
      }
      r8 = arguments[2];
      if (!(!(r8 === r2))) {
        r8 = false;
      }
      r7 = env;
      r6 = arg1;
      r5 = r7[0];
      r10 = r7[1];
      r4 = [];
      r4[0] = r10;
      r4[1] = r6;
      r4[2] = r9;
      r4[3] = r8;
      r8 = arguments[3];
      r4[4] = r8;
      r7 = r7[2];
      r4[5] = r7;
      r7 = arguments[4];
      r4[6] = r7;
      r15 = r4;
      r8 = H.begin(r15);
      r4 = r15;
      step = H.next(r8); if (step) { r4 = step.value; } else { r8 = r4 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r4;
      }
      r14 = void 0;
      if (!(r1)) {
        r4 = r15;
        step = H.next(r8); if (step) { r4 = step.value; } else { r8 = r4 = void 0; };
        r9 = r8;
        r3 = r9 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r9 = r15;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r9;
          r1 = r3;
        }
      }
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r9 = r15;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r9;
          r1 = r3;
        }
      }
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r15;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r9;
          r1 = r3;
        }
      }
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r15;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r16 = r8;
        r3 = r16 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
        r16 = r8;
        r3 = r16 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r15;
          r1 = r3;
        }
      }
      r4[5] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make36077(r4);
      r8 = [];
      r8[0] = r14;
      r8[1] = r13;
      r8[2] = r12;
      r8[3] = r11;
      r8[4] = r10;
      r8[5] = r9;
      r4.__closure = r8;
      r0 = 9348431970429.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r2, [r6, r4]);
      return r4;
    }, env);
  }

  // F36077 · pnpm_repeatTs1
  function make36077(env) {
    return H.capture(function pnpm_repeatTs1() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[0];
      r4 = r1;
      if (!(!(typeof r4 === "function"))) {
        r0 = void 0;
        r4 = Reflect.apply(r1, r0, []);
      }
      r3 = H.scope(env);
      r6 = make38138(r3);
      r5 = make38139(r3);
      r3[0] = r4;
      r1 = {isHigherOrder: true, onFrame: null, onStart: null, reps: 0, current: null, callback: null, startValue: 0, reduceMotion: null};
      r1.onFrame = r6;
      r1.onStart = r5;
      r4 = r4.current;
      r1.current = r4;
      r3 = make38140(r3);
      r1.callback = r3;
      r3 = r2[4];
      r2 = r2[5];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.reduceMotion = r2;
      return r1;
    }, env);
  }

  // F38138 · repeat
  function make38138(env) {
    return H.capture(function repeat(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r6 = arg2;
            r3 = env;
            r5 = r3[0];
            r3 = r5.onFrame;
            r3 = Reflect.apply(r3, r5, [r5, r6]);
            r4 = r5.current;
            r2.current = r4;
            if (r3) { block = 43; continue; }
            r1 = false;
            return r1;
          case 43:
            r3 = r2.reps;
            r0 = 1;
            r3 = r3 + r0;
            r2.reps = r3;
            r3 = r5.callback;
            if (!r3) { block = 88; continue; }
            r4 = r5.callback;
            r3 = r2.current;
            r1 = true;
            r3 = Reflect.apply(r4, r5, [r1, r3]);
          case 88:
            r3 = r2.reduceMotion;
            if (r3) { block = 193; continue; }
            r3 = env.p;
            r7 = r3[1];
            r0 = 0;
            if (!(r7 > r0)) { block = 120; continue; }
            r4 = r2.reps;
            if (r4 >= r7) { block = 193; continue; }
          case 120:
            r3 = r3[2];
            if (r3) { block = 135; continue; }
            r4 = r2.startValue;
            block = 140; continue;
          case 135:
            r4 = r5.current;
          case 140:
            if (!r3) { block = 161; continue; }
            r3 = r2.startValue;
            r5.toValue = r3;
            r2.startValue = r4;
          case 161:
            r3 = r5.onStart;
            r8 = r5.previousAnimation;
            r12 = r5;
            r11 = r5;
            r10 = r4;
            r9 = r6;
            r2 = Reflect.apply(r3, r12, [r11, r10, r9, r8]);
            r1 = false;
            return r1;
          case 193:
            r1 = true;
            return r1;
        }
      }
    }, env);
  }

  // F38139 · onStart
  function make38139(env) {
    return H.capture(function onStart(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r8 = arg2;
            r4.startValue = r8;
            r1 = 0;
            r4.reps = r1;
            r3 = env;
            r7 = r3[0];
            r3 = r7.reduceMotion;
            r2 = void 0;
            if (!(r3 === r2)) { block = 51; continue; }
            r3 = r4.reduceMotion;
            r7.reduceMotion = r3;
          case 51:
            r3 = r4.reduceMotion;
            if (!r3) { block = 89; continue; }
            r3 = env.p;
            r5 = r3[2];
            if (!r5) { block = 89; continue; }
            r3 = r3[1];
            if (r3 <= r1) { block = 116; continue; }
            r0 = 2;
            r0 = r3 % r0;
            if (r0 === r1) { block = 116; continue; }
          case 89:
            r10 = arg3;
            r9 = arg4;
            r3 = r7.onStart;
            r13 = r7;
            r12 = r7;
            r11 = r8;
            r3 = Reflect.apply(r3, r13, [r12, r11, r10, r9]);
            block = 139; continue;
          case 116:
            r3 = r4.startValue;
            r4.current = r3;
            r3 = make38831(r2);
            r4.onFrame = r3;
          case 139:
            return r2;
        }
      }
    }, env);
  }

  // F38140 · repCallback
  function make38140(env) {
    return H.capture(function repCallback(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r2 = env.p;
      r2 = r2[3];
      if (r2) {
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      if (!(r1)) {
        r1 = env;
        r2 = r1[0];
        r1 = r2.callback;
        if (r1) {
          r1 = r2.callback;
          r0 = false;
          r1 = Reflect.apply(r1, r2, [r0]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38831
  function make38831(env) {
    return H.capture(function fn38831() {
      "use strict";
      return true;
    }, env);
  }

  return make747(void 0);
};
