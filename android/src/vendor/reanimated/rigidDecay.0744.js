// Metro 744 · rigidDecay
module.exports = function(H) {
  // F745
  function make745(env) {
    return H.capture(function module744(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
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
      r5.rigidDecay = r2;
      r6 = [];
      r8 = {code: "(function rigidDecay_Pnpm_rigidDecayTs1(animation,now,config){let[SLOPE_FACTOR,VELOCITY_EPS]=this.__closure;const{lastTimestamp:lastTimestamp,startTimestamp:startTimestamp,initialVelocity:initialVelocity,current:current,velocity:velocity}=animation;const deltaTime=Math.min(Math.max(now-lastTimestamp,0),64);const v=velocity*Math.exp(-(1-config.deceleration)*(now-startTimestamp)*SLOPE_FACTOR);animation.current=current+v*config.velocityFactor*deltaTime/1000;animation.velocity=v;animation.lastTimestamp=now;if(config.clamp){if(initialVelocity<0&&animation.current<=config.clamp[0]){animation.current=config.clamp[0];return true;}else if(initialVelocity>0&&animation.current>=config.clamp[1]){animation.current=config.clamp[1];return true;}}return Math.abs(v)<VELOCITY_EPS;})"};
      r6[0] = r8;
      r8 = r4[0];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.SLOPE_FACTOR;
      r6[1] = r8;
      r4 = r4[0];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.VELOCITY_EPS;
      r6[2] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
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
      r4[0] = r9;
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
      r4[1] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20631(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 10971882511426.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.rigidDecay = r4;
      return r2;
    }, env);
  }

  // F20631 · rigidDecay
  function make20631(env) {
    return H.capture(function rigidDecay(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = arg1;
            r9 = arg2;
            r3 = arg3;
            r8 = r4.lastTimestamp;
            r14 = r4.startTimestamp;
            r7 = r4.initialVelocity;
            r10 = r4.current;
            r11 = r4.velocity;
            r6 = globalThis;
            r13 = H.globalValue("Math");
            r12 = r13.min;
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r8 = r9 - r8;
            r1 = 0;
            r8 = Reflect.apply(r15, r16, [r8, r1]);
            r0 = 64;
            r12 = Reflect.apply(r12, r13, [r8, r0]);
            r13 = H.globalValue("Math");
            r8 = r13.exp;
            r15 = r3.deceleration;
            r0 = 1;
            r0 = r0 - r15;
            r14 = r9 - r14;
            r0 = -r0;
            r0 = r0 * r14;
            r14 = r5[0];
            r0 = r0 * r14;
            r8 = Reflect.apply(r8, r13, [r0]);
            r8 = r11 * r8;
            r11 = r3.velocityFactor;
            r11 = r8 * r11;
            r11 = r11 * r12;
            r0 = 1000;
            r0 = r11 / r0;
            r10 = r10 + r0;
            r4.current = r10;
            r4.velocity = r8;
            r4.lastTimestamp = r9;
            r9 = r3.clamp;
            if (!r9) { block = 240; continue; }
            if (!(r7 < r1)) { block = 217; continue; }
            r10 = r4.current;
            r9 = r3.clamp;
            r9 = r9[0];
            if (r10 <= r9) { block = 286; continue; }
          case 217:
            if (!(r7 > r1)) { block = 240; continue; }
            r9 = r4.current;
            r7 = r3.clamp;
            r7 = r7[1];
            if (r9 >= r7) { block = 266; continue; }
          case 240:
            r7 = H.globalValue("Math");
            r6 = r7.abs;
            r6 = Reflect.apply(r6, r7, [r8]);
            r5 = r5[1];
            r2 = r6 < r5;
            return r2;
          case 266:
            r5 = r3.clamp;
            r5 = r5[1];
            r4.current = r5;
            r2 = true;
            return r2;
          case 286:
            r3 = r3.clamp;
            r3 = r3[0];
            r4.current = r3;
            r2 = true;
            return r2;
        }
      }
    }, env);
  }

  return make745(void 0);
};
