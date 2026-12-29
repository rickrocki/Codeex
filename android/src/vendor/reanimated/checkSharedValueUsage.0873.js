// Metro 873 · checkSharedValueUsage
module.exports = function(H) {
  // F874
  function make874(env) {
    return H.capture(function module873(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r4 = H.scope(env);
      r5 = global;
      r4[0] = r5;
      r5 = exports;
      r6 = make7356(r4);
      r4[1] = r6;
      r7 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r9, r10, [r5, r8, r7]);
      r2 = void 0;
      r7 = make7357(r2);
      r5.buildWorkletsHash = r7;
      r5.checkSharedValueUsage = r6;
      r6 = make7355(r2);
      r5.createAnimatedStyleHandle = r6;
      r5.prepareAnimation = r2;
      r5.runAnimations = r2;
      r5.styleUpdater = r2;
      r8 = [];
      r6 = {code: "(function prepareAnimation_Pnpm_useAnimatedStyleCommonTs1(frameTimestamp,animatedProp,lastAnimation,lastValue){const prepareAnimation_Pnpm_useAnimatedStyleCommonTs1=this._recur;if(Array.isArray(animatedProp)){animatedProp.forEach(function(prop,index){prepareAnimation_Pnpm_useAnimatedStyleCommonTs1(frameTimestamp,prop,lastAnimation&&lastAnimation[index],lastValue&&lastValue[index]);});}if(typeof animatedProp==='object'&&animatedProp.onFrame){const animation=animatedProp;let value=animation.current;if(lastValue!==undefined&&lastValue!==null){if(typeof lastValue==='object'){if(lastValue.value!==undefined){value=lastValue.value;}else if(lastValue.onFrame!==undefined){if((lastAnimation===null||lastAnimation===void 0?void 0:lastAnimation.current)!==undefined){value=lastAnimation.current;}else if((lastValue===null||lastValue===void 0?void 0:lastValue.current)!==undefined){value=lastValue.current;}}}else{value=lastValue;}}animation.callStart=function(timestamp){animation.onStart(animation,value,timestamp,lastAnimation);};animation.callStart(frameTimestamp);animation.callStart=null;}else if(typeof animatedProp==='object'){Object.keys(animatedProp).forEach(function(key){return prepareAnimation_Pnpm_useAnimatedStyleCommonTs1(frameTimestamp,animatedProp[key],lastAnimation&&lastAnimation[key],lastValue&&lastValue[key]);});}})"};
      r8[0] = r6;
      r6 = r8;
      r7 = H.begin(r6);
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = H.scope(env);
      r10 = make20923(r7);
      r7[0] = r10;
      r0 = 15689660036081.0;
      r10.__workletHash = r0;
      r10.__initData = r6;
      r5.prepareAnimation = r10;
      r8 = [];
      r6 = {code: "(function runAnimations_Pnpm_useAnimatedStyleCommonTs2(animation,timestamp,key,result,animationsActive,forceCopyAnimation){const runAnimations_Pnpm_useAnimatedStyleCommonTs2=this._recur;if(!animationsActive.value){return true;}if(Array.isArray(animation)){result[key]=[];let allFinished=true;forceCopyAnimation=key==='boxShadow';animation.forEach(function(entry,index){if(!runAnimations_Pnpm_useAnimatedStyleCommonTs2(entry,timestamp,index,result[key],animationsActive,forceCopyAnimation)){allFinished=false;}});return allFinished;}else if(typeof animation==='object'&&animation.onFrame){let finished=true;if(!animation.finished){if(animation.callStart){animation.callStart(timestamp);animation.callStart=null;}finished=animation.onFrame(animation,timestamp);animation.timestamp=timestamp;if(finished){var _animation$callback;animation.finished=true;(_animation$callback=animation.callback)===null||_animation$callback===void 0||_animation$callback.call(animation,true);}}if(forceCopyAnimation&&typeof animation.current==='object'){result[key]={...animation.current};}else{result[key]=animation.current;}return finished;}else if(typeof animation==='object'){result[key]={};let allFinished=true;Object.keys(animation).forEach(function(k){if(!runAnimations_Pnpm_useAnimatedStyleCommonTs2(animation[k],timestamp,k,result[key],animationsActive,forceCopyAnimation)){allFinished=false;}});return allFinished;}else{result[key]=animation;return true;}})"};
      r8[0] = r6;
      r6 = r8;
      r7 = H.begin(r6);
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r8 = metroRequire;
      r7 = dependencies;
      r11 = H.scope(env);
      r9 = make20924(r11);
      r11[0] = r9;
      r0 = 302621435996.0;
      r9.__workletHash = r0;
      r9.__initData = r6;
      r5.runAnimations = r9;
      r6 = [];
      r11 = {code: "(function styleUpdater_Pnpm_useAnimatedStyleCommonTs3(viewDescriptors,updater,state,animationsActive,isAnimatedProps=false,forceUpdate){let[isAnimated,prepareAnimation,runAnimations,updateProps,shallowEqual]=this.__closure;var _state$animations,_updater;const animations=(_state$animations=state.animations)!==null&&_state$animations!==void 0?_state$animations:{};const newValues=(_updater=updater())!==null&&_updater!==void 0?_updater:{};const oldValues=state.last;const nonAnimatedNewValues={};let hasAnimations=false;let frameTimestamp;let hasNonAnimatedValues=false;for(const key in newValues){const value=newValues[key];if(isAnimated(value)){frameTimestamp=global.__frameTimestamp||global._getAnimationTimestamp();prepareAnimation(frameTimestamp,value,animations[key],oldValues[key]);animations[key]=value;hasAnimations=true;}else{hasNonAnimatedValues=true;nonAnimatedNewValues[key]=value;delete animations[key];}}if(hasAnimations){const frame=function(timestamp){const{animations:animations,last:last,isAnimationCancelled:isAnimationCancelled}=state;if(isAnimationCancelled){state.isAnimationRunning=false;return;}const updates={};let allFinished=true;for(const propName in animations){const finished=runAnimations(animations[propName],timestamp,propName,updates,animationsActive);if(finished){if(Array.isArray(updates[propName])){updates[propName].forEach(function(obj){for(const prop in obj){if(!last[propName]||typeof last[propName]!=='object'){last[propName]={};}last[propName][prop]=obj[prop];}});}else{last[propName]=updates[propName];}delete animations[propName];}else{allFinished=false;}}if(updates){updateProps(viewDescriptors,updates,isAnimatedProps);}if(!allFinished){requestAnimationFrame(frame);}else{state.isAnimationRunning=false;}};state.animations=animations;if(!state.isAnimationRunning){state.isAnimationCancelled=false;state.isAnimationRunning=true;frame(frameTimestamp);}if(hasNonAnimatedValues){updateProps(viewDescriptors,nonAnimatedNewValues,isAnimatedProps);}}else{state.isAnimationCancelled=true;state.animations=[];if(!shallowEqual(oldValues,newValues)||forceUpdate){updateProps(viewDescriptors,newValues,isAnimatedProps);}}state.last=newValues;})"};
      r6[0] = r11;
      r11 = r7[0];
      r11 = Reflect.apply(r8, r2, [r11]);
      r11 = r11.isAnimated;
      r6[1] = r11;
      r6[2] = r10;
      r6[3] = r9;
      r9 = r7[1];
      r9 = Reflect.apply(r8, r2, [r9]);
      r9 = r9.updateProps;
      r6[4] = r9;
      r7 = r7[0];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.shallowEqual;
      r6[5] = r7;
      r4 = H.scope(r4);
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
      r4 = make20925(r4);
      r7 = [];
      r7[0] = r12;
      r7[1] = r11;
      r7[2] = r10;
      r7[3] = r9;
      r7[4] = r8;
      r4.__closure = r7;
      r0 = 11128039097092.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.styleUpdater = r4;
      return r2;
    }, env);
  }

  // F7355 · createAnimatedStyleHandle
  function make7355(env) {
    return H.capture(function createAnimatedStyleHandle(arg1, arg2) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {enumerable: false, value: null};
      value.value = arg2;
      Reflect.apply(get_defineProperty, global_Object, [arg1, "styleUpdaterContainer", value]);
      return arg1;
    }, env);
  }

  // F7356 · checkSharedValueUsage
  function make7356(env) {
    return H.capture(function checkSharedValueUsage(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r0 = arg1;
              r3 = arg2;
              r1 = globalThis;
              r5 = H.globalValue("Array");
              r2 = r5.isArray;
              r2 = Reflect.apply(r2, r5, [r0]);
              if (r2) { block = 207; continue; }
              if (!(typeof r0 === "object")) { block = 58; continue; }
              r2 = null;
              if (r0 === r2) { block = 58; continue; }
              r2 = r0.value;
              r5 = void 0;
              if (r2 === r5) { block = 148; continue; }
            case 58:
              handler = -1;
              r6 = void 0;
              if (r3 === r6) { block = 248; continue; }
              if (!(typeof r0 === "object")) { block = 248; continue; }
              r2 = null;
              if (r0 === r2) { block = 248; continue; }
              r2 = r0.value;
              if (r2 === r6) { block = 248; continue; }
              r7 = H.globalValue("Error");
              r2 = H.globalValue("HermesInternal");
              r8 = r2.concat;
              r6 = "`, maybe you forgot to use `.value`?";
              r2 = "[Reanimated] Invalid value passed to `";
              r10 = Reflect.apply(r8, r2, [r3, r6]);
              r6 = void 0;
              r11 = r6;
              r2 = Reflect.construct(r7, [r10]);
              r2 = H.isObject(r2) ? r2 : r6;
              throw r2;
            case 148:
              handler = -1;
              r2 = H.globalValue("Object");
              r1 = r2.keys;
              r6 = Reflect.apply(r1, r2, [r0]);
              r1 = r6;
              r2 = H.begin(r1);
            case 170:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r6 = r2;
              if (r6 === r5) { block = 248; continue; }
              handler = 200;
              r7 = r4[1];
              r6 = r0[r8];
              r6 = Reflect.apply(r7, r5, [r6, r8]);
              block = 170; continue;
            case 200:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 207:
              handler = -1;
              r2 = r0;
              r1 = H.begin(r2);
              r0 = void 0;
            case 215:
              handler = -1;
              r5 = r2;
              step = H.next(r1); if (step) { r6 = step.value; } else { r1 = r6 = void 0; };
              r5 = r1;
              if (r5 === r0) { block = 248; continue; }
              handler = 241;
              r5 = r4[1];
              r5 = Reflect.apply(r5, r0, [r6, r3]);
              block = 215; continue;
            case 241:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 248:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F7357 · buildWorkletsHash
  function make7357(env) {
    return H.capture(function buildWorkletsHash(arg1) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_values = global_Object.values;
      const value = Reflect.apply(get_values, global_Object, [arg1]);
      const get_reduce = value.reduce;
      const value2 = make20922(void 0);
      return Reflect.apply(get_reduce, value, [value2, ""]);
    }, env);
  }

  // F20922
  function make20922(env) {
    return H.capture(function fn20922(arg1, arg2) {
      "use strict";
      const get___workletHash = arg2.__workletHash;
      const get_toString = get___workletHash.toString;
      const value = Reflect.apply(get_toString, get___workletHash, []);
      return arg1 + value;
    }, env);
  }

  // F20923 · prepareAnimation
  function make20923(env) {
    return H.capture(function prepareAnimation(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r5 = arg1;
            r4[0] = r5;
            r3 = arg2;
            r4[1] = r3;
            r7 = arg3;
            r4[2] = r7;
            r6 = arg4;
            r4[3] = r6;
            r8 = globalThis;
            r10 = H.globalValue("Array");
            r9 = r10.isArray;
            r9 = Reflect.apply(r9, r10, [r3]);
            if (!r9) { block = 67; continue; }
            r10 = r3.forEach;
            r9 = make31020(r4);
            r9 = Reflect.apply(r10, r3, [r9]);
          case 67:
            if (!(typeof r3 === "object")) { block = 84; continue; }
            r9 = r3.onFrame;
            if (r9) { block = 128; continue; }
          case 84:
            if (!(typeof r3 === "object")) { block = 283; continue; }
            r9 = H.globalValue("Object");
            r8 = r9.keys;
            r10 = Reflect.apply(r8, r9, [r3]);
            r9 = r10.forEach;
            r8 = make31022(r4);
            r8 = Reflect.apply(r9, r10, [r8]);
            block = 283; continue;
          case 128:
            r4[4] = r3;
            r8 = r3.current;
            r4[5] = r8;
            r0 = void 0;
            if (r6 === r0) { block = 253; continue; }
            r1 = null;
            if (r6 === r1) { block = 253; continue; }
            if (typeof r6 === "object") { block = 167; continue; }
            r4[5] = r6;
            block = 253; continue;
          case 167:
            r8 = r6.value;
            if (!(r8 === r0)) { block = 244; continue; }
            r8 = r6.onFrame;
            if (r8 === r0) { block = 253; continue; }
            r2 = r7 == r1;
            r8 = void 0;
            if (r2) { block = 200; continue; }
            r8 = r7.current;
          case 200:
            if (!(r8 === r0)) { block = 233; continue; }
            r1 = r6 == r1;
            r8 = void 0;
            if (r1) { block = 218; continue; }
            r8 = r6.current;
          case 218:
            if (r8 === r0) { block = 253; continue; }
            r8 = r6.current;
            r4[5] = r8;
            block = 253; continue;
          case 233:
            r7 = r7.current;
            r4[5] = r7;
            block = 253; continue;
          case 244:
            r6 = r6.value;
            r4[5] = r6;
          case 253:
            r4 = make31021(r4);
            r3.callStart = r4;
            r4 = r3.callStart;
            r4 = Reflect.apply(r4, r3, [r5]);
            r0 = null;
            r3.callStart = r0;
          case 283:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F20924 · runAnimations
  function make20924(env) {
    return H.capture(function runAnimations(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.scope(env);
            r5 = arg1;
            r2[0] = r5;
            r9 = arg2;
            r2[1] = r9;
            r4 = arg3;
            r2[2] = r4;
            r6 = arg4;
            r2[3] = r6;
            r3 = arg5;
            r2[4] = r3;
            r7 = arg6;
            r2[5] = r7;
            r3 = r3.value;
            if (r3) { block = 57; continue; }
            r0 = true;
            return r0;
          case 57:
            r3 = globalThis;
            r10 = H.globalValue("Array");
            r8 = r10.isArray;
            r8 = Reflect.apply(r8, r10, [r5]);
            if (r8) { block = 303; continue; }
            if (!(typeof r5 === "object")) { block = 98; continue; }
            r8 = r5.onFrame;
            if (r8) { block = 163; continue; }
          case 98:
            if (typeof r5 === "object") { block = 114; continue; }
            r6[r4] = r5;
            r0 = true;
            return r0;
          case 114:
            r8 = {};
            r6[r4] = r8;
            r0 = true;
            r2[7] = r0;
            r8 = H.globalValue("Object");
            r3 = r8.keys;
            r10 = Reflect.apply(r3, r8, [r5]);
            r8 = r10.forEach;
            r3 = make31024(r2);
            r3 = Reflect.apply(r8, r10, [r3]);
            r0 = r2[7];
            return r0;
          case 163:
            r8 = r5.finished;
            r0 = true;
            r3 = true;
            if (r8) { block = 256; continue; }
            r8 = r5.callStart;
            if (!r8) { block = 204; continue; }
            r8 = r5.callStart;
            r8 = Reflect.apply(r8, r5, [r9]);
            r1 = null;
            r5.callStart = r1;
          case 204:
            r8 = r5.onFrame;
            r8 = Reflect.apply(r8, r5, [r5, r9]);
            r5.timestamp = r9;
            r3 = r8;
            if (!r3) { block = 256; continue; }
            r5.finished = r0;
            r9 = r5.callback;
            r1 = null;
            r3 = r8;
            if (r9 == r1) { block = 256; continue; }
            r9 = Reflect.apply(r9, r5, [r0]);
            r3 = r8;
          case 256:
            if (!r7) { block = 272; continue; }
            r7 = r5.current;
            if (typeof r7 === "object") { block = 283; continue; }
          case 272:
            r7 = r5.current;
            r6[r4] = r7;
            block = 301; continue;
          case 283:
            r7 = {};
            r11 = r5.current;
            r12 = r7;
            r8 = H.spread(r12, r11);
            r6[r4] = r7;
          case 301:
            return r3;
          case 303:
            r3 = [];
            r6[r4] = r3;
            r0 = true;
            r2[6] = r0;
            r3 = "boxShadow";
            r0 = r4 === r3;
            r2[5] = r0;
            r4 = r5.forEach;
            r3 = make31023(r2);
            r3 = Reflect.apply(r4, r5, [r3]);
            r0 = r2[6];
            return r0;
        }
      }
    }, env);
  }

  // F20925 · styleUpdater
  function make20925(env) {
    return H.capture(function styleUpdater(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r21 = H.scope(env);
            r17 = arg1;
            r21[0] = r17;
            r13 = arg3;
            r21[1] = r13;
            r12 = arg4;
            r21[2] = r12;
            r16 = arguments[4];
            r6 = void 0;
            if (!(r16 === r6)) { block = 35; continue; }
            r16 = false;
          case 35:
            r21[3] = r16;
            r21[4] = r6;
            r20 = r13.animations;
            r8 = null;
            if (!(r20 == r8)) { block = 57; continue; }
            r20 = {};
          case 57:
            r12 = arg2;
            r12 = Reflect.apply(r12, r6, []);
            if (!(r12 == r8)) { block = 70; continue; }
            r12 = {};
          case 70:
            r14 = env;
            r22 = r13.last;
            r15 = {};
            r25 = r12;
            r11 = false;
            r7 = true;
            r23 = env.p;
            r2 = false;
            r18 = void 0;
            r3 = false;
            r8 = false;
            r19 = void 0;
            r9 = false;
            r26 = H.keys(r25); r0 = 0; r1 = r26 && r26.length;
            if (r26 === void 0) { block = 240; continue; }
          case 114:
            r5 = r2;
            r27 = r18;
            r4 = r3;
            r8 = r5;
            r19 = r27;
            r9 = r4;
            r24 = r26[r0++];
            if (r24 === void 0) { block = 240; continue; }
            r29 = r24;
            r28 = r12[r29];
            r30 = r14[0];
            r30 = Reflect.apply(r30, r6, [r28]);
            if (r30) { block = 179; continue; }
            r15[r29] = r28;
            r10 = delete r20[r29];
            r2 = true;
            r18 = r27;
            r3 = r4;
            block = 114; continue;
          case 179:
            r31 = r23[0];
            r27 = r31.__frameTimestamp;
            if (r27) { block = 202; continue; }
            r30 = r31._getAnimationTimestamp;
            r27 = Reflect.apply(r30, r31, []);
          case 202:
            r32 = r14[1];
            r34 = r20[r29];
            r33 = r22[r29];
            r37 = void 0;
            r36 = r27;
            r35 = r28;
            r30 = Reflect.apply(r32, r37, [r36, r35, r34, r33]);
            r20[r29] = r28;
            r18 = r27;
            r2 = r5;
            r3 = true;
            block = 114; continue;
          case 240:
            if (r9) { block = 291; continue; }
            r13.isAnimationCancelled = r7;
            r18 = [];
            r13.animations = r18;
            r18 = r14[4];
            r18 = Reflect.apply(r18, r6, [r22, r12]);
            if (!r18) { block = 278; continue; }
            r18 = arguments[5];
            if (!r18) { block = 346; continue; }
          case 278:
            r18 = r14[3];
            r18 = Reflect.apply(r18, r6, [r17, r12, r16]);
            block = 346; continue;
          case 291:
            r18 = make31025(r21);
            r21[4] = r18;
            r13.animations = r20;
            r20 = r13.isAnimationRunning;
            if (r20) { block = 332; continue; }
            r13.isAnimationCancelled = r11;
            r13.isAnimationRunning = r7;
            r7 = Reflect.apply(r18, r6, [r19]);
          case 332:
            if (!r8) { block = 346; continue; }
            r14 = r14[3];
            r14 = Reflect.apply(r14, r6, [r17, r15, r16]);
          case 346:
            r13.last = r12;
            return r6;
        }
      }
    }, env);
  }

  // F31020
  function make31020(env) {
    return H.capture(function fn31020(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r7 = arg2;
      r3 = env.p;
      r6 = r3[0];
      r5 = r2[0];
      r3 = r2[2];
      r4 = r3;
      if (r4) {
        r4 = r3[r7];
      }
      r2 = r2[3];
      r3 = r2;
      if (r3) {
        r3 = r2[r7];
      }
      r10 = arg1;
      r0 = void 0;
      r12 = void 0;
      r11 = r5;
      r9 = r4;
      r8 = r3;
      r1 = Reflect.apply(r6, r12, [r11, r10, r9, r8]);
      return r0;
    }, env);
  }

  // F31021
  function make31021(env) {
    return H.capture(function fn31021(arg1) {
      "use strict";
      const value = env[4];
      const get_onStart = value.onStart;
      const value2 = env[5];
      const value3 = env[2];
      Reflect.apply(get_onStart, value, [value, value2, arg1, value3]);
      return void 0;
    }, env);
  }

  // F31022
  function make31022(env) {
    return H.capture(function fn31022(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r8 = arg1;
      r3 = env.p;
      r6 = r3[0];
      r5 = r2[0];
      r3 = r2[1];
      r4 = r3[r8];
      r7 = r2[2];
      r3 = r7;
      if (r3) {
        r3 = r7[r8];
      }
      r7 = r2[3];
      r2 = r7;
      if (r2) {
        r2 = r7[r8];
      }
      r0 = void 0;
      r13 = void 0;
      r12 = r5;
      r11 = r4;
      r10 = r3;
      r9 = r2;
      r1 = Reflect.apply(r6, r13, [r12, r11, r10, r9]);
      return r0;
    }, env);
  }

  // F31023
  function make31023(env) {
    return H.capture(function fn31023(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = env;
      r3 = env.p;
      r9 = r3[0];
      r14 = r2[1];
      r4 = r2[3];
      r3 = r2[2];
      r12 = r4[r3];
      r11 = r2[4];
      r10 = r2[5];
      r0 = void 0;
      r13 = arg2;
      r15 = arg1;
      r16 = void 0;
      r3 = Reflect.apply(r9, r16, [r15, r14, r13, r12, r11, r10]);
      if (!(r3)) {
        r1 = false;
        r2[6] = r1;
      }
      return r0;
    }, env);
  }

  // F31024
  function make31024(env) {
    return H.capture(function fn31024(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = env;
      r9 = arg1;
      r3 = env.p;
      r8 = r3[0];
      r3 = r2[0];
      r15 = r3[r9];
      r14 = r2[1];
      r4 = r2[3];
      r3 = r2[2];
      r12 = r4[r3];
      r11 = r2[4];
      r10 = r2[5];
      r0 = void 0;
      r16 = void 0;
      r13 = r9;
      r3 = Reflect.apply(r8, r16, [r15, r14, r13, r12, r11, r10]);
      if (!(r3)) {
        r1 = false;
        r2[7] = r1;
      }
      return r0;
    }, env);
  }

  // F31025 · frame
  function make31025(env) {
    return H.capture(function frame(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r20 = H.scope(null);
            r19 = arg1;
            r9 = r10[1];
            r18 = r9.animations;
            r17 = r9.last;
            r20[0] = r17;
            r11 = r9.isAnimationCancelled;
            if (r11) { block = 246; continue; }
            r15 = {};
            r14 = r18;
            r3 = true;
            r11 = globalThis;
            r12 = env.p;
            r6 = void 0;
            r7 = false;
            r5 = true;
            r16 = H.keys(r14); r0 = 0; r1 = r16 && r16.length;
            if (r16 === void 0) { block = 195; continue; }
          case 73:
            r4 = r3;
            r5 = r4;
            r13 = r16[r0++];
            if (r13 === void 0) { block = 195; continue; }
            r21 = r13;
            r22 = H.scope(r20);
            r22[0] = r21;
            r25 = r12[2];
            r30 = r18[r21];
            r26 = r10[2];
            r31 = void 0;
            r29 = r19;
            r28 = r21;
            r27 = r15;
            r23 = Reflect.apply(r25, r31, [r30, r29, r28, r27, r26]);
            r2 = false;
            if (!r23) { block = 190; continue; }
            r25 = H.globalValue("Array");
            r24 = r25.isArray;
            r23 = r15[r21];
            r23 = Reflect.apply(r24, r25, [r23]);
            r24 = r15[r21];
            if (r23) { block = 167; continue; }
            r17[r21] = r24;
            block = 182; continue;
          case 167:
            r23 = r24.forEach;
            r22 = make38174(r22);
            r22 = Reflect.apply(r23, r24, [r22]);
          case 182:
            r8 = delete r18[r21];
            r2 = r4;
          case 190:
            r3 = r2;
            block = 73; continue;
          case 195:
            r14 = r12[3];
            r13 = r10[0];
            r12 = r10[3];
            r12 = Reflect.apply(r14, r6, [r13, r15, r12]);
            if (r5) { block = 234; continue; }
            r12 = H.globalValue("requestAnimationFrame");
            r11 = r10[4];
            r11 = Reflect.apply(r12, r6, [r11]);
            block = 244; continue;
          case 234:
            r10 = r10[1];
            r10.isAnimationRunning = r7;
          case 244:
            return r6;
          case 246:
            r6 = false;
            r9.isAnimationRunning = r6;
            r6 = void 0;
            return r6;
        }
      }
    }, env);
  }

  // F38174
  function make38174(env) {
    return H.capture(function fn38174(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = arg1;
            r5 = r7;
            r3 = env.p;
            r6 = H.keys(r5); r0 = 0; r1 = r6 && r6.length;
            if (r6 === void 0) { block = 79; continue; }
          case 20:
            r4 = r6[r0++];
            if (r4 === void 0) { block = 79; continue; }
            r11 = r4;
            r10 = r3[0];
            r9 = r8[0];
            r12 = r10[r9];
            if (!r12) { block = 59; continue; }
            r12 = r10[r9];
            if (typeof r12 === "object") { block = 65; continue; }
          case 59:
            r12 = {};
            r10[r9] = r12;
          case 65:
            r10 = r10[r9];
            r9 = r7[r11];
            r10[r11] = r9;
            block = 20; continue;
          case 79:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  return make874(void 0);
};
