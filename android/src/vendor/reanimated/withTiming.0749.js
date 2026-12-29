// Metro 749 · withTiming
module.exports = function(H) {
  // F750
  function make750(env) {
    return H.capture(function module749(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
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
      r5.withTiming = r2;
      r6 = [];
      r8 = {code: "(function pnpm_timingTs2(toValue,userConfig,callback){let[__DEV__,assertEasingIsWorklet,defineAnimation,_worklet_11501885537311_init_data,Easing,getReduceMotionForAnimation]=this.__closure;if(__DEV__&&userConfig!==null&&userConfig!==void 0&&userConfig.easing){assertEasingIsWorklet(userConfig.easing);}return defineAnimation(toValue,function pnpm_timingTs1Factory([_worklet_11501885537311_init_data,Easing,userConfig,toValue,callback,getReduceMotionForAnimation]){const pnpm_timingTs1=function(){const config={duration:300,easing:Easing.inOut(Easing.quad)};if(userConfig){Object.keys(userConfig).forEach(function(key){return(config[key]=userConfig[key]);});}function timing(animation,now){const{toValue:toValue,startTime:startTime,startValue:startValue}=animation;let runtime=now-startTime;if(runtime<0){animation.startTime=now;runtime=0;}if(runtime>=config.duration){animation.startTime=0;animation.current=toValue;return true;}const normalizedTime=Math.min(Math.max(runtime/config.duration,0),1);const progress=animation.easing(normalizedTime);animation.current=startValue+(toValue-startValue)*progress;return false;}function onStart(animation,value,now,previousAnimation){if(previousAnimation&&previousAnimation.type==='timing'&&previousAnimation.toValue===toValue&&previousAnimation.startTime){animation.startTime=previousAnimation.startTime;animation.startValue=previousAnimation.startValue;}else{animation.startTime=now;animation.startValue=value;}animation.current=value;if(typeof config.easing==='object'){animation.easing=config.easing.factory();}else{animation.easing=config.easing;}}return{type:'timing',onFrame:timing,onStart:onStart,progress:0,toValue:toValue,startValue:0,startTime:0,easing:function(){return 0;},current:toValue,callback:callback,reduceMotion:getReduceMotionForAnimation(userConfig===null||userConfig===void 0?void 0:userConfig.reduceMotion)};};pnpm_timingTs1.__closure=[Easing,userConfig,toValue,callback,getReduceMotionForAnimation];pnpm_timingTs1.__workletHash=11501885537311;pnpm_timingTs1.__initData=_worklet_11501885537311_init_data;return pnpm_timingTs1;}([_worklet_11501885537311_init_data,Easing,userConfig,toValue,callback,getReduceMotionForAnimation]));})"};
      r6[0] = r8;
      r1 = false;
      r6[1] = r1;
      r8 = r4[0];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.assertEasingIsWorklet;
      r6[2] = r8;
      r8 = r4[0];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.defineAnimation;
      r6[3] = r8;
      r8 = {code: "(function pnpm_timingTs1(){let[Easing,userConfig,toValue,callback,getReduceMotionForAnimation]=this.__closure;var _userConfig;const config={duration:300,easing:Easing.inOut(Easing.quad)};if(userConfig){Object.keys(userConfig).forEach(function(key){return(config[key]=userConfig[key]);});}function timing(animation,now){const{toValue:toValue,startTime:startTime,startValue:startValue}=animation;let runtime=now-startTime;if(runtime<0){animation.startTime=now;runtime=0;}if(runtime>=config.duration){animation.startTime=0;animation.current=toValue;return true;}const normalizedTime=Math.min(Math.max(runtime/config.duration,0),1);const progress=animation.easing(normalizedTime);animation.current=startValue+(toValue-startValue)*progress;return false;}function onStart(animation,value,now,previousAnimation){if(previousAnimation&&previousAnimation.type==='timing'&&previousAnimation.toValue===toValue&&previousAnimation.startTime){animation.startTime=previousAnimation.startTime;animation.startValue=previousAnimation.startValue;}else{animation.startTime=now;animation.startValue=value;}animation.current=value;if(typeof config.easing==='object'){animation.easing=config.easing.factory();}else{animation.easing=config.easing;}}return{type:'timing',onFrame:timing,onStart:onStart,progress:0,toValue:toValue,startValue:0,startTime:0,easing:function(){return 0;},current:toValue,callback:callback,reduceMotion:getReduceMotionForAnimation((_userConfig=userConfig)===null||_userConfig===void 0?void 0:_userConfig.reduceMotion)};})"};
      r6[4] = r8;
      r8 = r4[1];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.Easing;
      r6[5] = r8;
      r4 = r4[0];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.getReduceMotionForAnimation;
      r6[6] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r14 = r6;
      r7 = H.begin(r14);
      r6 = r14;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r13 = void 0;
      if (!(r1)) {
        r8 = r14;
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
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r14;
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
      r4[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r14;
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
      r4[2] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r14;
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
      r4[3] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r15 = r7;
        r3 = r15 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[4] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
        r15 = r7;
        r3 = r15 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r14;
          r1 = r3;
        }
      }
      r4[5] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20638(r4);
      r7 = [];
      r7[0] = r13;
      r7[1] = r12;
      r7[2] = r11;
      r7[3] = r10;
      r7[4] = r9;
      r7[5] = r8;
      r4.__closure = r7;
      r0 = 15093841665276.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.withTiming = r4;
      return r2;
    }, env);
  }

  // F20638 · pnpm_timingTs2
  function make20638(env) {
    return H.capture(function pnpm_timingTs2(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r7 = env;
      r9 = arg2;
      r4 = r7[0];
      if (r4) {
        r2 = null;
        r1 = r9 == r2;
        r2 = void 0;
        r4 = void 0;
        if (!(r1)) {
          r4 = r9.easing;
        }
        if (r4) {
          r5 = r7[1];
          r4 = r9.easing;
          r4 = Reflect.apply(r5, r2, [r4]);
        }
      }
      r6 = arg1;
      r8 = arg3;
      r5 = r7[2];
      r10 = r7[3];
      r4 = [];
      r4[0] = r10;
      r10 = r7[4];
      r4[1] = r10;
      r4[2] = r9;
      r4[3] = r6;
      r4[4] = r8;
      r7 = r7[5];
      r4[5] = r7;
      r14 = r4;
      r8 = H.begin(r14);
      r4 = r14;
      step = H.next(r8); if (step) { r4 = step.value; } else { r8 = r4 = void 0; };
      r7 = r8;
      r2 = void 0;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r4;
      }
      r13 = void 0;
      if (!(r1)) {
        r4 = r14;
        step = H.next(r8); if (step) { r4 = step.value; } else { r8 = r4 = void 0; };
        r9 = r8;
        r3 = r9 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r9 = r14;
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
      r4[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r14;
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
      r4[2] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r14;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r15 = r8;
        r3 = r15 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[3] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
        r15 = r8;
        r3 = r15 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r14;
          r1 = r3;
        }
      }
      r4[4] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make36081(r4);
      r8 = [];
      r8[0] = r13;
      r8[1] = r12;
      r8[2] = r11;
      r8[3] = r10;
      r8[4] = r9;
      r4.__closure = r8;
      r0 = 11501885537311.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r2, [r6, r4]);
      return r4;
    }, env);
  }

  // F36081 · pnpm_timingTs1
  function make36081(env) {
    return H.capture(function pnpm_timingTs1() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = H.scope(env);
      r4 = {duration: 300, easing: null};
      r7 = r3[0];
      r6 = r7.inOut;
      r5 = r7.quad;
      r5 = Reflect.apply(r6, r7, [r5]);
      r4.easing = r5;
      r2[0] = r4;
      r5 = r3[1];
      if (r5) {
        r4 = globalThis;
        r6 = H.globalValue("Object");
        r4 = r6.keys;
        r7 = Reflect.apply(r4, r6, [r5]);
        r6 = r7.forEach;
        r4 = make38152(r2);
        r4 = Reflect.apply(r6, r7, [r4]);
      }
      r6 = make38150(r2);
      r4 = make38151(r2);
      r2 = {type: "timing", onFrame: null, onStart: null, progress: 0, toValue: null, startValue: 0, startTime: 0, easing: null, current: null, callback: null, reduceMotion: null};
      r2.onFrame = r6;
      r2.onStart = r4;
      r4 = r3[2];
      r2.toValue = r4;
      r0 = void 0;
      r6 = make38153(r0);
      r2.easing = r6;
      r2.current = r4;
      r4 = r3[3];
      r2.callback = r4;
      r4 = r3[4];
      r1 = null;
      r1 = r5 == r1;
      r3 = void 0;
      if (!(r1)) {
        r3 = r5.reduceMotion;
      }
      r3 = Reflect.apply(r4, r0, [r3]);
      r2.reduceMotion = r3;
      return r2;
    }, env);
  }

  // F38150 · timing
  function make38150(env) {
    return H.capture(function timing(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = arg1;
      r5 = arg2;
      r3 = r4.toValue;
      r7 = r4.startTime;
      r6 = r4.startValue;
      r11 = r5 - r7;
      r0 = 0;
      if (!(!(r11 < r0))) {
        r4.startTime = r5;
        r11 = 0;
      }
      r5 = env;
      r5 = r5[0];
      r7 = r5.duration;
      if (!(r11 >= r7)) {
        r9 = globalThis;
        r8 = H.globalValue("Math");
        r7 = r8.min;
        r10 = H.globalValue("Math");
        r9 = r10.max;
        r5 = r5.duration;
        r5 = r11 / r5;
        r5 = Reflect.apply(r9, r10, [r5, r0]);
        r1 = 1;
        r7 = Reflect.apply(r7, r8, [r5, r1]);
        r5 = r4.easing;
        r7 = Reflect.apply(r5, r4, [r7]);
        r5 = r3 - r6;
        r5 = r5 * r7;
        r5 = r6 + r5;
        r4.current = r5;
        r2 = false;
        return r2;
      }
      r4.startTime = r0;
      r4.current = r3;
      r2 = true;
      return r2;
    }, env);
  }

  // F38151 · onStart
  function make38151(env) {
    return H.capture(function onStart(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = arg2;
            r1 = arg4;
            if (!r1) { block = 51; continue; }
            r5 = r1.type;
            r4 = "timing";
            if (!(r5 === r4)) { block = 51; continue; }
            r5 = r1.toValue;
            r4 = env.p;
            r4 = r4[2];
            if (!(r5 === r4)) { block = 51; continue; }
            r4 = r1.startTime;
            if (r4) { block = 68; continue; }
          case 51:
            r4 = arg3;
            r2.startTime = r4;
            r2.startValue = r3;
            block = 92; continue;
          case 68:
            r4 = r1.startTime;
            r2.startTime = r4;
            r1 = r1.startValue;
            r2.startValue = r1;
          case 92:
            r1 = env;
            r2.current = r3;
            r1 = r1[0];
            r3 = r1.easing;
            if (typeof r3 === "object") { block = 133; continue; }
            r3 = r1.easing;
            r2.easing = r3;
            block = 155; continue;
          case 133:
            r3 = r1.easing;
            r1 = r3.factory;
            r1 = Reflect.apply(r1, r3, []);
            r2.easing = r1;
          case 155:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F38152
  function make38152(env) {
    return H.capture(function fn38152(arg1) {
      "use strict";
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[1];
      const value3 = value2[arg1];
      value[arg1] = value3;
      return value3;
    }, env);
  }

  // F38153 · easing
  function make38153(env) {
    return H.capture(function easing() {
      "use strict";
      return 0;
    }, env);
  }

  return make750(void 0);
};
