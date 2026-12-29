// Metro 738 · withClamp
module.exports = function(H) {
  // F739
  function make739(env) {
    return H.capture(function module738(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r5.withClamp = r2;
      r6 = [];
      r8 = {code: H.text[7]};
      r6[0] = r8;
      r8 = r4[0];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.defineAnimation;
      r6[1] = r8;
      r8 = {code: "(function pnpm_clampTs1(){let[_animationToClamp,config,recognizePrefixSuffix,logger,getReduceMotionForAnimation]=this.__closure;const animationToClamp=typeof _animationToClamp==='function'?_animationToClamp():_animationToClamp;const strippedMin=config.min===undefined?undefined:recognizePrefixSuffix(config.min).strippedValue;const strippedMax=config.max===undefined?undefined:recognizePrefixSuffix(config.max).strippedValue;function clampOnFrame(animation,now){const finished=animationToClamp.onFrame(animationToClamp,now);if(animationToClamp.current===undefined){logger.warn(\"Error inside 'withClamp' animation, the inner animation has invalid current value\");return true;}else{const{prefix:prefix,strippedValue:strippedValue,suffix:suffix}=recognizePrefixSuffix(animationToClamp.current);let newValue;if(strippedMax!==undefined&&strippedMax<strippedValue){newValue=strippedMax;}else if(strippedMin!==undefined&&strippedMin>strippedValue){newValue=strippedMin;}else{newValue=strippedValue;}animation.current=typeof animationToClamp.current==='number'?newValue:\"\"+(prefix===undefined?'':prefix)+newValue+(suffix===undefined?'':suffix);}return finished;}function onStart(animation,value,now,previousAnimation){animation.current=value;animation.previousAnimation=animationToClamp;const animationBeforeClamped=previousAnimation===null||previousAnimation===void 0?void 0:previousAnimation.previousAnimation;if(config.max!==undefined&&config.min!==undefined&&config.max<config.min){logger.warn('Wrong config was provided to withClamp. Min value is bigger than max');}animationToClamp.onStart(animationToClamp,(animationBeforeClamped===null||animationBeforeClamped===void 0?void 0:animationBeforeClamped.current)||value,now,animationBeforeClamped);}const callback=function(finished){if(animationToClamp.callback){animationToClamp.callback(finished);}};return{isHigherOrder:true,onFrame:clampOnFrame,onStart:onStart,current:animationToClamp.current,callback:callback,previousAnimation:null,reduceMotion:getReduceMotionForAnimation(config.reduceMotion)};})"};
      r6[2] = r8;
      r8 = r4[0];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.recognizePrefixSuffix;
      r6[3] = r8;
      r8 = r4[1];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.logger;
      r6[4] = r8;
      r4 = r4[0];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.getReduceMotionForAnimation;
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
      r4 = make20626(r4);
      r7 = [];
      r7[0] = r12;
      r7[1] = r11;
      r7[2] = r10;
      r7[3] = r9;
      r7[4] = r8;
      r4.__closure = r7;
      r0 = 12159446004858.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.withClamp = r4;
      return r2;
    }, env);
  }

  // F20626 · pnpm_clampTs2
  function make20626(env) {
    return H.capture(function pnpm_clampTs2(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r7 = env;
      r6 = arg2;
      r5 = r7[0];
      r8 = r7[1];
      r4 = [];
      r4[0] = r8;
      r4[1] = r6;
      r8 = arg1;
      r4[2] = r8;
      r8 = r7[2];
      r4[3] = r8;
      r8 = r7[3];
      r4[4] = r8;
      r7 = r7[4];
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
      r4 = make36074(r4);
      r8 = [];
      r8[0] = r13;
      r8[1] = r12;
      r8[2] = r11;
      r8[3] = r10;
      r8[4] = r9;
      r4.__closure = r8;
      r0 = 8063857137304.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r2, [r6, r4]);
      return r4;
    }, env);
  }

  // F36074 · pnpm_clampTs1
  function make36074(env) {
    return H.capture(function pnpm_clampTs1() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = r3[0];
      r5 = r1;
      if (!(!(typeof r5 === "function"))) {
        r0 = void 0;
        r5 = Reflect.apply(r1, r0, []);
      }
      r4 = H.scope(env);
      r4[0] = r5;
      r2 = r3[1];
      r6 = r2.min;
      r0 = void 0;
      r1 = void 0;
      if (!(r6 === r0)) {
        r7 = r3[2];
        r6 = r2.min;
        r6 = Reflect.apply(r7, r0, [r6]);
        r1 = r6.strippedValue;
      }
      r4[1] = r1;
      r6 = r2.max;
      r1 = void 0;
      if (!(r6 === r1)) {
        r7 = r3[2];
        r6 = r2.max;
        r6 = Reflect.apply(r7, r0, [r6]);
        r1 = r6.strippedValue;
      }
      r7 = make38128(r4);
      r6 = make38129(r4);
      r4[2] = r1;
      r1 = {isHigherOrder: true, onFrame: null, onStart: null, current: null, callback: null, previousAnimation: null, reduceMotion: null};
      r1.onFrame = r7;
      r1.onStart = r6;
      r5 = r5.current;
      r1.current = r5;
      r4 = make38130(r4);
      r1.callback = r4;
      r3 = r3[4];
      r2 = r2.reduceMotion;
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.reduceMotion = r2;
      return r1;
    }, env);
  }

  // F38128 · clampOnFrame
  function make38128(env) {
    return H.capture(function clampOnFrame(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r3 = r6[0];
            r2 = r3.onFrame;
            r1 = arg2;
            r1 = Reflect.apply(r2, r3, [r3, r1]);
            r2 = r3.current;
            r0 = void 0;
            if (r2 === r0) { block = 172; continue; }
            r2 = env.p;
            r4 = r2[2];
            r2 = r3.current;
            r2 = Reflect.apply(r4, r0, [r2]);
            r4 = r2.prefix;
            r5 = r2.strippedValue;
            r2 = r2.suffix;
            r7 = r6[2];
            if (r7 === r0) { block = 83; continue; }
            if (r7 < r5) { block = 101; continue; }
          case 83:
            r6 = r6[1];
            if (r6 === r0) { block = 98; continue; }
            r7 = r6;
            if (r7 > r5) { block = 101; continue; }
          case 98:
            r7 = r5;
          case 101:
            r5 = r3.current;
            r3 = r7;
            if (typeof r5 === "number") { block = 161; continue; }
            r6 = "";
            r5 = r6;
            if (r4 === r0) { block = 131; continue; }
            r5 = r4;
          case 131:
            r4 = r6;
            if (r2 === r0) { block = 141; continue; }
            r4 = r2;
          case 141:
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r2 = r2.concat;
            r3 = Reflect.apply(r2, r6, [r5, r7, r4]);
          case 161:
            r2 = arg1;
            r2.current = r3;
            return r1;
          case 172:
            r1 = env.p;
            r3 = r1[3];
            r2 = r3.warn;
            r1 = "Error inside 'withClamp' animation, the inner animation has invalid current value";
            r1 = Reflect.apply(r2, r3, [r1]);
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  // F38129 · onStart
  function make38129(env) {
    return H.capture(function onStart(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = arg1;
      r3 = arg2;
      r4 = arg4;
      r5.current = r3;
      r6 = env;
      r7 = r6[0];
      r5.previousAnimation = r7;
      r0 = null;
      r2 = r4 == r0;
      r1 = void 0;
      r6 = void 0;
      if (!(r2)) {
        r6 = r4.previousAnimation;
      }
      r4 = env.p;
      r5 = r4[1];
      r8 = r5.max;
      if (!(r8 === r1)) {
        r8 = r5.min;
        if (!(r8 === r1)) {
          r8 = r5.max;
          r5 = r5.min;
          if (!(!(r8 < r5))) {
            r8 = r4[3];
            r5 = r8.warn;
            r4 = "Wrong config was provided to withClamp. Min value is bigger than max";
            r4 = Reflect.apply(r5, r8, [r4]);
          }
        }
      }
      r5 = r7.onStart;
      r0 = r6 == r0;
      r4 = void 0;
      if (!(r0)) {
        r4 = r6.current;
      }
      if (!(r4)) {
        r4 = r3;
      }
      r10 = arg3;
      r13 = r7;
      r12 = r7;
      r11 = r4;
      r9 = r6;
      r3 = Reflect.apply(r5, r13, [r12, r11, r10, r9]);
      return r1;
    }, env);
  }

  // F38130 · callback
  function make38130(env) {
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

  return make739(void 0);
};
