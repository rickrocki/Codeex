// Metro 745 · withDelay
module.exports = function(H) {
  // F746
  function make746(env) {
    return H.capture(function module745(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r5.withDelay = r2;
      r6 = [];
      r8 = {code: "(function pnpm_delayTs2(delayMs,_nextAnimation,reduceMotion){let[defineAnimation,_worklet_15588234640402_init_data,getReduceMotionForAnimation]=this.__closure;return defineAnimation(_nextAnimation,function pnpm_delayTs1Factory([_worklet_15588234640402_init_data,_nextAnimation,delayMs,getReduceMotionForAnimation,reduceMotion]){const pnpm_delayTs1=function(){const nextAnimation=typeof _nextAnimation==='function'?_nextAnimation():_nextAnimation;function delay(animation,now){const{startTime:startTime,started:started,previousAnimation:previousAnimation}=animation;const current=animation.current;if(now-startTime>=delayMs||animation.reduceMotion){if(!started){nextAnimation.onStart(nextAnimation,current,now,previousAnimation);animation.previousAnimation=null;animation.started=true;}const finished=nextAnimation.onFrame(nextAnimation,now);animation.current=nextAnimation.current;return finished;}else if(previousAnimation){const finished=previousAnimation.finished||previousAnimation.onFrame(previousAnimation,now);animation.current=previousAnimation.current;if(finished){animation.previousAnimation=null;}}return false;}function onStart(animation,value,now,previousAnimation){animation.startTime=now;animation.started=false;animation.current=value;if(previousAnimation===animation){animation.previousAnimation=previousAnimation.previousAnimation;}else{animation.previousAnimation=previousAnimation;}if(nextAnimation.reduceMotion===undefined){nextAnimation.reduceMotion=animation.reduceMotion;}}const callback=function(finished){if(nextAnimation.callback){nextAnimation.callback(finished);}};return{isHigherOrder:true,onFrame:delay,onStart:onStart,current:nextAnimation.current,callback:callback,previousAnimation:null,startTime:0,started:false,reduceMotion:getReduceMotionForAnimation(reduceMotion)};};pnpm_delayTs1.__closure=[_nextAnimation,delayMs,getReduceMotionForAnimation,reduceMotion];pnpm_delayTs1.__workletHash=15588234640402;pnpm_delayTs1.__initData=_worklet_15588234640402_init_data;return pnpm_delayTs1;}([_worklet_15588234640402_init_data,_nextAnimation,delayMs,getReduceMotionForAnimation,reduceMotion]));})"};
      r6[0] = r8;
      r8 = r4[0];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.defineAnimation;
      r6[1] = r8;
      r8 = {code: "(function pnpm_delayTs1(){let[_nextAnimation,delayMs,getReduceMotionForAnimation,reduceMotion]=this.__closure;const nextAnimation=typeof _nextAnimation==='function'?_nextAnimation():_nextAnimation;function delay(animation,now){const{startTime:startTime,started:started,previousAnimation:previousAnimation}=animation;const current=animation.current;if(now-startTime>=delayMs||animation.reduceMotion){if(!started){nextAnimation.onStart(nextAnimation,current,now,previousAnimation);animation.previousAnimation=null;animation.started=true;}const finished=nextAnimation.onFrame(nextAnimation,now);animation.current=nextAnimation.current;return finished;}else if(previousAnimation){const finished=previousAnimation.finished||previousAnimation.onFrame(previousAnimation,now);animation.current=previousAnimation.current;if(finished){animation.previousAnimation=null;}}return false;}function onStart(animation,value,now,previousAnimation){animation.startTime=now;animation.started=false;animation.current=value;if(previousAnimation===animation){animation.previousAnimation=previousAnimation.previousAnimation;}else{animation.previousAnimation=previousAnimation;}if(nextAnimation.reduceMotion===undefined){nextAnimation.reduceMotion=animation.reduceMotion;}}const callback=function(finished){if(nextAnimation.callback){nextAnimation.callback(finished);}};return{isHigherOrder:true,onFrame:delay,onStart:onStart,current:nextAnimation.current,callback:callback,previousAnimation:null,startTime:0,started:false,reduceMotion:getReduceMotionForAnimation(reduceMotion)};})"};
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
      r4 = make20632(r4);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r4.__closure = r7;
      r0 = 5309238334465.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.withDelay = r4;
      return r2;
    }, env);
  }

  // F20632 · pnpm_delayTs2
  function make20632(env) {
    return H.capture(function pnpm_delayTs2(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r7 = env;
      r6 = arg2;
      r5 = r7[0];
      r8 = r7[1];
      r4 = [];
      r4[0] = r8;
      r4[1] = r6;
      r8 = arg1;
      r4[2] = r8;
      r7 = r7[2];
      r4[3] = r7;
      r7 = arg3;
      r4[4] = r7;
      r13 = r4;
      r8 = H.begin(r13);
      r4 = r13;
      step = H.next(r8); if (step) { r4 = step.value; } else { r8 = r4 = void 0; };
      r7 = r8;
      r2 = void 0;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r4;
      }
      r12 = void 0;
      if (!(r1)) {
        r4 = r13;
        step = H.next(r8); if (step) { r4 = step.value; } else { r8 = r4 = void 0; };
        r9 = r8;
        r3 = r9 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r13;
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
      r4[1] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r13;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r14 = r8;
        r3 = r14 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[2] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
        r14 = r8;
        r3 = r14 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r13;
          r1 = r3;
        }
      }
      r4[3] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make36076(r4);
      r8 = [];
      r8[0] = r12;
      r8[1] = r11;
      r8[2] = r10;
      r8[3] = r9;
      r4.__closure = r8;
      r0 = 15588234640402.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r2, [r6, r4]);
      return r4;
    }, env);
  }

  // F36076 · pnpm_delayTs1
  function make36076(env) {
    return H.capture(function pnpm_delayTs1() {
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
      r6 = make38135(r3);
      r5 = make38136(r3);
      r3[0] = r4;
      r1 = {isHigherOrder: true, onFrame: null, onStart: null, current: null, callback: null, previousAnimation: null, startTime: 0, started: false, reduceMotion: null};
      r1.onFrame = r6;
      r1.onStart = r5;
      r4 = r4.current;
      r1.current = r4;
      r3 = make38137(r3);
      r1.callback = r3;
      r3 = r2[2];
      r2 = r2[3];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.reduceMotion = r2;
      return r1;
    }, env);
  }

  // F38135 · delay
  function make38135(env) {
    return H.capture(function delay(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arg1;
      r4 = arg2;
      r1 = r3.startTime;
      r2 = r3.started;
      r7 = r3.previousAnimation;
      r6 = r3.current;
      r5 = r4 - r1;
      r1 = env.p;
      r1 = r1[1];
      if (!(r5 >= r1)) {
        r1 = r3.reduceMotion;
        if (!(r1)) {
          if (r7) {
            r1 = r7.finished;
            if (!(r1)) {
              r5 = r7.onFrame;
              r1 = Reflect.apply(r5, r7, [r7, r4]);
            }
            r5 = r7.current;
            r3.current = r5;
            if (r1) {
              r0 = null;
              r3.previousAnimation = r0;
            }
          }
          r0 = false;
          return r0;
        }
      }
      r1 = env;
      if (!(r2)) {
        r5 = r1[0];
        r2 = r5.onStart;
        r12 = r5;
        r11 = r5;
        r10 = r6;
        r9 = r4;
        r8 = r7;
        r2 = Reflect.apply(r2, r12, [r11, r10, r9, r8]);
        r0 = null;
        r3.previousAnimation = r0;
        r0 = true;
        r3.started = r0;
      }
      r2 = r1[0];
      r1 = r2.onFrame;
      r1 = Reflect.apply(r1, r2, [r2, r4]);
      r2 = r2.current;
      r3.current = r2;
      return r1;
    }, env);
  }

  // F38136 · onStart
  function make38136(env) {
    return H.capture(function onStart(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = arg4;
      r3 = arg3;
      r1.startTime = r3;
      r0 = false;
      r1.started = r0;
      r3 = arg2;
      r1.current = r3;
      if (!(r2 === r1)) {
        r1.previousAnimation = r2;
      } else {
        r2 = r2.previousAnimation;
        r1.previousAnimation = r2;
      }
      r2 = env;
      r2 = r2[0];
      r3 = r2.reduceMotion;
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = r1.reduceMotion;
        r2.reduceMotion = r1;
      }
      return r0;
    }, env);
  }

  // F38137 · callback
  function make38137(env) {
    return H.capture(function callback(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r1 = r3.callback;
      if (r1) {
        r2 = arg1;
        r1 = r3.callback;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make746(void 0);
};
