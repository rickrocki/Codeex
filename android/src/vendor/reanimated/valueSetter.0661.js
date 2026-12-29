// Metro 661 · valueSetter
module.exports = function(H) {
  // F662
  function make662(env) {
    return H.capture(function module661(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r3 = H.scope(env);
      r4 = global;
      r3[0] = r4;
      r4 = exports;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r4, r6, r5]);
      r1 = void 0;
      r4.valueSetter = r1;
      r7 = [];
      r5 = {code: "(function valueSetter_Pnpm_valueSetterTs1(mutable,value,forceUpdate=false){const previousAnimation=mutable._animation;if(previousAnimation){mutable._animation=null;if(!previousAnimation.finished){var _previousAnimation$ca;previousAnimation.cancelled=true;(_previousAnimation$ca=previousAnimation.callback)===null||_previousAnimation$ca===void 0||_previousAnimation$ca.call(previousAnimation,false);}}if(typeof value==='function'||value!==null&&typeof value==='object'&&value.onFrame!==undefined&&value.onStart!==undefined){const animation=typeof value==='function'?value():value;if(mutable._value===animation.current&&!animation.isHigherOrder&&!forceUpdate){var _animation$callback;(_animation$callback=animation.callback)===null||_animation$callback===void 0||_animation$callback.call(animation,true);return;}const initializeAnimation=function(timestamp){animation.onStart(animation,mutable.value,timestamp,previousAnimation);};const currentTimestamp=global.__frameTimestamp||global._getAnimationTimestamp();initializeAnimation(currentTimestamp);const step=function(timestamp){if(animation.cancelled){return;}const finished=animation.onFrame(animation,timestamp);animation.timestamp=timestamp;mutable._value=animation.current;if(finished){var _animation$callback2;animation.finished=true;(_animation$callback2=animation.callback)===null||_animation$callback2===void 0||_animation$callback2.call(animation,true);}else{requestAnimationFrame(step);}};mutable._animation=animation;step(currentTimestamp);}else{if(mutable._value===value&&!forceUpdate){return;}mutable._value=value;}})"};
      r7[0] = r5;
      r5 = r7;
      r6 = H.begin(r5);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r7;
      }
      if (!(r2)) {
        H.close(r6, false);
      }
      r3 = make20449(r3);
      r0 = 1294788161356.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.valueSetter = r3;
      return r1;
    }, env);
  }

  // F20449 · valueSetter
  function make20449(env) {
    return H.capture(function valueSetter(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = H.scope(null);
            r7 = arg1;
            r3[0] = r7;
            r5 = arguments[2];
            r1 = void 0;
            if (!(r5 === r1)) { block = 24; continue; }
            r5 = false;
          case 24:
            r3[1] = r1;
            r3[2] = r1;
            r9 = r7._animation;
            if (!r9) { block = 82; continue; }
            r0 = null;
            r7._animation = r0;
            r4 = r9.finished;
            if (r4) { block = 82; continue; }
            r2 = true;
            r9.cancelled = r2;
            r4 = r9.callback;
            if (r4 == r0) { block = 82; continue; }
            r0 = false;
            r4 = Reflect.apply(r4, r9, [r0]);
          case 82:
            r6 = arg2;
            if (typeof r6 === "function") { block = 153; continue; }
            r0 = null;
            if (r6 === r0) { block = 127; continue; }
            if (!(typeof r6 === "object")) { block = 127; continue; }
            r4 = r6.onFrame;
            if (r4 === r1) { block = 127; continue; }
            r4 = r6.onStart;
            if (!(r4 === r1)) { block = 153; continue; }
          case 127:
            r4 = r7._value;
            if (!(r4 === r6)) { block = 142; continue; }
            if (r5) { block = 142; continue; }
            return r1;
          case 142:
            r7._value = r6;
            block = 367; continue;
          case 153:
            r4 = r6;
            if (!(typeof r4 === "function")) { block = 168; continue; }
            r4 = Reflect.apply(r6, r1, []);
          case 168:
            r3[1] = r4;
            r8 = r7._value;
            r6 = r4.current;
            if (!(r8 === r6)) { block = 219; continue; }
            r6 = r4.isHigherOrder;
            if (r6) { block = 219; continue; }
            if (r5) { block = 219; continue; }
            r5 = r4.callback;
            r0 = null;
            if (r5 == r0) { block = 217; continue; }
            r0 = true;
            r5 = Reflect.apply(r5, r4, [r0]);
          case 217:
            return r1;
          case 219:
            r5 = env;
            r8 = r5[0];
            r6 = r8.__frameTimestamp;
            if (r6) { block = 245; continue; }
            r5 = r8._getAnimationTimestamp;
            r6 = Reflect.apply(r5, r8, []);
          case 245:
            r8 = r4.onStart;
            r12 = r7.value;
            r14 = r4;
            r13 = r4;
            r11 = r6;
            r10 = r9;
            r5 = Reflect.apply(r8, r14, [r13, r12, r11, r10]);
            r5 = make30859(r3);
            r3[2] = r5;
            r7._animation = r4;
            r3 = r4.cancelled;
            if (r3) { block = 367; continue; }
            r3 = r4.onFrame;
            r3 = Reflect.apply(r3, r4, [r4, r6]);
            r4.timestamp = r6;
            r6 = r4.current;
            r7._value = r6;
            if (r3) { block = 343; continue; }
            r3 = globalThis;
            r3 = H.globalValue("requestAnimationFrame");
            r3 = Reflect.apply(r3, r1, [r5]);
            block = 367; continue;
          case 343:
            r0 = true;
            r4.finished = r0;
            r3 = r4.callback;
            r2 = null;
            if (r3 == r2) { block = 367; continue; }
            r3 = Reflect.apply(r3, r4, [r0]);
          case 367:
            return r1;
        }
      }
    }, env);
  }

  // F30859 · step
  function make30859(env) {
    return H.capture(function step(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[1];
      r4 = r3.cancelled;
      if (!(r4)) {
        r5 = arg1;
        r4 = r3.onFrame;
        r4 = Reflect.apply(r4, r3, [r3, r5]);
        r3.timestamp = r5;
        r6 = r2[0];
        r5 = r3.current;
        r6._value = r5;
        if (!(r4)) {
          r4 = globalThis;
          r4 = H.globalValue("requestAnimationFrame");
          r2 = r2[2];
          r0 = void 0;
          r2 = Reflect.apply(r4, r0, [r2]);
        } else {
          r0 = true;
          r3.finished = r0;
          r2 = r3.callback;
          r1 = null;
          if (!(r2 == r1)) {
            r2 = Reflect.apply(r2, r3, [r0]);
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make662(void 0);
};
