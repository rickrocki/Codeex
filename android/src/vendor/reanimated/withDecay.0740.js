// Metro 740 · withDecay
module.exports = function(H) {
  // F741
  function make741(env) {
    return H.capture(function module740(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.withDecay = r2;
      r7 = [];
      r4 = {code: "(function validateConfig_Pnpm_decayTs1(config){if(config.clamp){if(!Array.isArray(config.clamp)){throw new Error(\"[Reanimated] `config.clamp` must be an array but is \"+typeof config.clamp+\".\");}if(config.clamp.length!==2){throw new Error(\"[Reanimated] `clamp array` must contain 2 items but is given \"+config.clamp.length+\".\");}}if(config.velocityFactor<=0){throw new Error(\"[Reanimated] `config.velocityFactor` must be greater than 0 but is \"+config.velocityFactor+\".\");}if(config.rubberBandEffect&&!config.clamp){throw new Error('[Reanimated] You need to set `clamp` property when using `rubberBandEffect`.');}})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r7;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r7 = metroRequire;
      r4 = dependencies;
      r8 = make20627(r2);
      r0 = 567415303619.0;
      r8.__workletHash = r0;
      r8.__initData = r6;
      r6 = [];
      r9 = {code: "(function pnpm_decayTs3(userConfig,callback){let[defineAnimation,_worklet_12615362997077_init_data,isValidRubberBandConfig,rubberBandDecay,rigidDecay,validateConfig,getReduceMotionForAnimation]=this.__closure;return defineAnimation(0,function pnpm_decayTs2Factory([_worklet_12615362997077_init_data,userConfig,isValidRubberBandConfig,rubberBandDecay,rigidDecay,validateConfig,callback,getReduceMotionForAnimation]){const pnpm_decayTs2=function(){var _config$velocity;const config={deceleration:0.998,velocityFactor:1,velocity:0,rubberBandFactor:0.6};if(userConfig){Object.keys(userConfig).forEach(function(key){return(config[key]=userConfig[key]);});}const decay=isValidRubberBandConfig(config)?function(animation,now){return rubberBandDecay(animation,now,config);}:function(animation,now){return rigidDecay(animation,now,config);};function onStart(animation,value,now){const initialVelocity=config.velocity;animation.current=value;animation.lastTimestamp=now;animation.startTimestamp=now;animation.initialVelocity=initialVelocity;animation.velocity=initialVelocity;validateConfig(config);if(animation.reduceMotion&&config.clamp){if(value<config.clamp[0]){animation.current=config.clamp[0];}else if(value>config.clamp[1]){animation.current=config.clamp[1];}}}return{onFrame:decay,onStart:onStart,callback:callback,velocity:(_config$velocity=config.velocity)!==null&&_config$velocity!==void 0?_config$velocity:0,initialVelocity:0,current:undefined,lastTimestamp:0,startTimestamp:0,reduceMotion:getReduceMotionForAnimation(config.reduceMotion)};};pnpm_decayTs2.__closure=[userConfig,isValidRubberBandConfig,rubberBandDecay,rigidDecay,validateConfig,callback,getReduceMotionForAnimation];pnpm_decayTs2.__workletHash=12615362997077;pnpm_decayTs2.__initData=_worklet_12615362997077_init_data;return pnpm_decayTs2;}([_worklet_12615362997077_init_data,userConfig,isValidRubberBandConfig,rubberBandDecay,rigidDecay,validateConfig,callback,getReduceMotionForAnimation]));})"};
      r6[0] = r9;
      r9 = r4[0];
      r9 = Reflect.apply(r7, r2, [r9]);
      r9 = r9.defineAnimation;
      r6[1] = r9;
      r9 = {code: "(function pnpm_decayTs2(){let[userConfig,isValidRubberBandConfig,rubberBandDecay,rigidDecay,validateConfig,callback,getReduceMotionForAnimation]=this.__closure;var _config$velocity;const config={deceleration:0.998,velocityFactor:1,velocity:0,rubberBandFactor:0.6};if(userConfig){Object.keys(userConfig).forEach(function(key){return(config[key]=userConfig[key]);});}const decay=isValidRubberBandConfig(config)?function(animation,now){return rubberBandDecay(animation,now,config);}:function(animation,now){return rigidDecay(animation,now,config);};function onStart(animation,value,now){const initialVelocity=config.velocity;animation.current=value;animation.lastTimestamp=now;animation.startTimestamp=now;animation.initialVelocity=initialVelocity;animation.velocity=initialVelocity;validateConfig(config);if(animation.reduceMotion&&config.clamp){if(value<config.clamp[0]){animation.current=config.clamp[0];}else if(value>config.clamp[1]){animation.current=config.clamp[1];}}}return{onFrame:decay,onStart:onStart,callback:callback,velocity:(_config$velocity=config.velocity)!==null&&_config$velocity!==void 0?_config$velocity:0,initialVelocity:0,current:undefined,lastTimestamp:0,startTimestamp:0,reduceMotion:getReduceMotionForAnimation(config.reduceMotion)};})"};
      r6[2] = r9;
      r9 = r4[1];
      r9 = Reflect.apply(r7, r2, [r9]);
      r9 = r9.isValidRubberBandConfig;
      r6[3] = r9;
      r9 = r4[2];
      r9 = Reflect.apply(r7, r2, [r9]);
      r9 = r9.rubberBandDecay;
      r6[4] = r9;
      r9 = r4[3];
      r9 = Reflect.apply(r7, r2, [r9]);
      r9 = r9.rigidDecay;
      r6[5] = r9;
      r6[6] = r8;
      r4 = r4[0];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.getReduceMotionForAnimation;
      r6[7] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r15 = r6;
      r7 = H.begin(r15);
      r6 = r15;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r14 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[5] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r15;
          r1 = r3;
        }
      }
      r4[6] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20628(r4);
      r7 = [];
      r7[0] = r14;
      r7[1] = r13;
      r7[2] = r12;
      r7[3] = r11;
      r7[4] = r10;
      r7[5] = r9;
      r7[6] = r8;
      r4.__closure = r7;
      r0 = 7052935405285.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.withDecay = r4;
      return r2;
    }, env);
  }

  // F20627 · validateConfig
  function make20627(env) {
    return H.capture(function validateConfig(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.clamp;
            if (!r2) { block = 121; continue; }
            r2 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r4 = r3.clamp;
            r4 = Reflect.apply(r5, r6, [r4]);
            if (r4) { block = 100; continue; }
            r6 = H.globalValue("Error");
            r4 = r3.clamp;
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r7 = ".";
            r5 = "[Reanimated] `config.clamp` must be an array but is ";
            r4 = typeof r4;
            r10 = Reflect.apply(r8, r5, [r4, r7]);
            r5 = void 0;
            r11 = r5;
            r4 = Reflect.construct(r6, [r10]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 100:
            r4 = r3.clamp;
            r4 = r4.length;
            r0 = 2;
            if (!(r4 === r0)) { block = 246; continue; }
          case 121:
            r4 = r3.velocityFactor;
            r0 = 0;
            if (r4 <= r0) { block = 186; continue; }
            r4 = r3.rubberBandEffect;
            if (!r4) { block = 182; continue; }
            r4 = r3.clamp;
            if (r4) { block = 182; continue; }
            r4 = globalThis;
            r6 = H.globalValue("Error");
            r5 = void 0;
            r10 = "[Reanimated] You need to set `clamp` property when using `rubberBandEffect`.";
            r11 = r5;
            r4 = Reflect.construct(r6, [r10]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 182:
            r1 = void 0;
            return r1;
          case 186:
            r4 = globalThis;
            r6 = H.globalValue("Error");
            r8 = r3.velocityFactor;
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r5 = ".";
            r4 = "[Reanimated] `config.velocityFactor` must be greater than 0 but is ";
            r10 = Reflect.apply(r7, r4, [r8, r5]);
            r5 = void 0;
            r11 = r5;
            r4 = Reflect.construct(r6, [r10]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 246:
            r4 = H.globalValue("Error");
            r3 = r3.clamp;
            r6 = r3.length;
            r2 = H.globalValue("HermesInternal");
            r5 = r2.concat;
            r3 = ".";
            r2 = "[Reanimated] `clamp array` must contain 2 items but is given ";
            r10 = Reflect.apply(r5, r2, [r6, r3]);
            r3 = void 0;
            r11 = r3;
            r2 = Reflect.construct(r4, [r10]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F20628 · pnpm_decayTs3
  function make20628(env) {
    return H.capture(function pnpm_decayTs3(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r6 = env;
      r5 = r6[0];
      r7 = r6[1];
      r4 = [];
      r4[0] = r7;
      r7 = arg1;
      r4[1] = r7;
      r7 = r6[2];
      r4[2] = r7;
      r7 = r6[3];
      r4[3] = r7;
      r7 = r6[4];
      r4[4] = r7;
      r7 = r6[5];
      r4[5] = r7;
      r7 = arg2;
      r4[6] = r7;
      r6 = r6[6];
      r4[7] = r6;
      r15 = r4;
      r7 = H.begin(r15);
      r4 = r15;
      step = H.next(r7); if (step) { r4 = step.value; } else { r7 = r4 = void 0; };
      r6 = r7;
      r2 = void 0;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r4;
      }
      r14 = void 0;
      if (!(r1)) {
        r4 = r15;
        step = H.next(r7); if (step) { r4 = step.value; } else { r7 = r4 = void 0; };
        r8 = r7;
        r3 = r8 === r2;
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
        r8 = r15;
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
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[5] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r15;
          r1 = r3;
        }
      }
      r4[6] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make36075(r4);
      r7 = [];
      r7[0] = r14;
      r7[1] = r13;
      r7[2] = r12;
      r7[3] = r11;
      r7[4] = r10;
      r7[5] = r9;
      r7[6] = r8;
      r4.__closure = r7;
      r0 = 12615362997077.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r0 = 0;
      r4 = Reflect.apply(r5, r2, [r0, r4]);
      return r4;
    }, env);
  }

  // F36075 · pnpm_decayTs2
  function make36075(env) {
    return H.capture(function pnpm_decayTs2() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r3 = H.scope(env);
      r4 = {deceleration: 0.998, velocityFactor: 1, velocity: 0, rubberBandFactor: 0.6};
      r3[0] = r4;
      r8 = r5[0];
      if (r8) {
        r6 = globalThis;
        r7 = H.globalValue("Object");
        r6 = r7.keys;
        r8 = Reflect.apply(r6, r7, [r8]);
        r7 = r8.forEach;
        r6 = make38132(r3);
        r6 = Reflect.apply(r7, r8, [r6]);
      }
      r6 = r5[1];
      r1 = void 0;
      r6 = Reflect.apply(r6, r1, [r4]);
      if (!(r6)) {
        r7 = make38134(r3);
      } else {
        r7 = make38133(r3);
      }
      r6 = make38131(r3);
      r3 = {onFrame: null, onStart: null, callback: null, velocity: null, initialVelocity: 0, current: void 0, lastTimestamp: 0, startTimestamp: 0, reduceMotion: null};
      r3.onFrame = r7;
      r3.onStart = r6;
      r6 = r5[5];
      r3.callback = r6;
      r6 = r4.velocity;
      r2 = null;
      if (!(!(r6 == r2))) {
        r6 = 0;
      }
      r3.velocity = r6;
      r5 = r5[6];
      r4 = r4.reduceMotion;
      r4 = Reflect.apply(r5, r1, [r4]);
      r3.reduceMotion = r4;
      return r3;
    }, env);
  }

  // F38131 · onStart
  function make38131(env) {
    return H.capture(function onStart(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r4 = arg2;
            r5 = arg3;
            r1 = env;
            r1 = r1[0];
            r3 = r1.velocity;
            r2.current = r4;
            r2.lastTimestamp = r5;
            r2.startTimestamp = r5;
            r2.initialVelocity = r3;
            r2.velocity = r3;
            r3 = env.p;
            r3 = r3[4];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r1]);
            r3 = r2.reduceMotion;
            if (!r3) { block = 146; continue; }
            r3 = r1.clamp;
            if (!r3) { block = 146; continue; }
            r3 = r1.clamp;
            r3 = r3[0];
            if (r4 < r3) { block = 130; continue; }
            r3 = r1.clamp;
            r3 = r3[1];
            if (!(r4 > r3)) { block = 146; continue; }
            r3 = r1.clamp;
            r3 = r3[1];
            r2.current = r3;
            block = 146; continue;
          case 130:
            r1 = r1.clamp;
            r1 = r1[0];
            r2.current = r1;
          case 146:
            return r0;
        }
      }
    }, env);
  }

  // F38132
  function make38132(env) {
    return H.capture(function fn38132(arg1) {
      "use strict";
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = value2[arg1];
      value[arg1] = value3;
      return value3;
    }, env);
  }

  // F38133
  function make38133(env) {
    return H.capture(function fn38133(arg1, arg2) {
      "use strict";
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      return value(arg1, arg2, value2);
    }, env);
  }

  // F38134
  function make38134(env) {
    return H.capture(function fn38134(arg1, arg2) {
      "use strict";
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[0];
      return value(arg1, arg2, value2);
    }, env);
  }

  return make741(void 0);
};
