// Metro 743 · rubberBandDecay
module.exports = function(H) {
  // F744
  function make744(env) {
    return H.capture(function module743(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r5.rubberBandDecay = r2;
      r6 = [];
      r8 = {code: "(function rubberBandDecay_Pnpm_rubberBandDecayTs1(animation,now,config){let[SLOPE_FACTOR,DERIVATIVE_EPS,VELOCITY_EPS]=this.__closure;const{lastTimestamp:lastTimestamp,startTimestamp:startTimestamp,current:current,velocity:velocity}=animation;const deltaTime=Math.min(Math.max(now-lastTimestamp,0),64);const clampIndex=Math.abs(current-config.clamp[0])<Math.abs(current-config.clamp[1])?0:1;let derivative=0;if(current<config.clamp[0]||current>config.clamp[1]){derivative=current-config.clamp[clampIndex];}const v=velocity*Math.exp(-(1-config.deceleration)*(now-startTimestamp)*SLOPE_FACTOR)-derivative*config.rubberBandFactor;if(Math.abs(derivative)>DERIVATIVE_EPS){animation.springActive=true;}else if(animation.springActive){animation.current=config.clamp[clampIndex];return true;}else if(Math.abs(v)<VELOCITY_EPS){return true;}animation.current=current+v*config.velocityFactor*deltaTime/1000;animation.velocity=v;animation.lastTimestamp=now;return false;})"};
      r6[0] = r8;
      r8 = r4[0];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.SLOPE_FACTOR;
      r6[1] = r8;
      r0 = 0.1;
      r6[2] = r0;
      r4 = r4[0];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.VELOCITY_EPS;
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
      r4 = make20630(r4);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r4.__closure = r7;
      r0 = 11200745760217.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.rubberBandDecay = r4;
      return r2;
    }, env);
  }

  // F20630 · rubberBandDecay
  function make20630(env) {
    return H.capture(function rubberBandDecay(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = arg2;
            r8 = arg3;
            r6 = r5.lastTimestamp;
            r15 = r5.startTimestamp;
            r7 = r5.current;
            r12 = r5.velocity;
            r11 = globalThis;
            r10 = H.globalValue("Math");
            r9 = r10.min;
            r14 = H.globalValue("Math");
            r13 = r14.max;
            r6 = r4 - r6;
            r2 = 0;
            r6 = Reflect.apply(r13, r14, [r6, r2]);
            r0 = 64;
            r9 = Reflect.apply(r9, r10, [r6, r0]);
            r13 = H.globalValue("Math");
            r10 = r13.abs;
            r6 = r8.clamp;
            r6 = r6[0];
            r6 = r7 - r6;
            r10 = Reflect.apply(r10, r13, [r6]);
            r14 = H.globalValue("Math");
            r13 = r14.abs;
            r6 = r8.clamp;
            r6 = r6[1];
            r6 = r7 - r6;
            r6 = Reflect.apply(r13, r14, [r6]);
            r3 = r10 < r6;
            r1 = 1;
            r0 = r1;
            if (!r3) { block = 152; continue; }
            r0 = 0;
          case 152:
            r6 = r8.clamp;
            r6 = r6[0];
            if (r7 < r6) { block = 185; continue; }
            r6 = r8.clamp;
            r6 = r6[1];
            r3 = r7 > r6;
            r14 = 0;
            if (!r3) { block = 199; continue; }
          case 185:
            r6 = r8.clamp;
            r6 = r6[r0];
            r14 = r7 - r6;
          case 199:
            r10 = env;
            r13 = H.globalValue("Math");
            r6 = r13.exp;
            r16 = r8.deceleration;
            r1 = r1 - r16;
            r15 = r4 - r15;
            r1 = -r1;
            r1 = r1 * r15;
            r15 = r10[0];
            r1 = r1 * r15;
            r6 = Reflect.apply(r6, r13, [r1]);
            r12 = r12 * r6;
            r6 = r8.rubberBandFactor;
            r6 = r14 * r6;
            r6 = r12 - r6;
            r13 = H.globalValue("Math");
            r12 = r13.abs;
            r13 = Reflect.apply(r12, r13, [r14]);
            r12 = r10[1];
            if (r13 > r12) { block = 347; continue; }
            r12 = r5.springActive;
            if (r12) { block = 327; continue; }
            r12 = H.globalValue("Math");
            r11 = r12.abs;
            r11 = Reflect.apply(r11, r12, [r6]);
            r10 = r10[2];
            if (!(r11 < r10)) { block = 355; continue; }
            r3 = true;
            return r3;
          case 327:
            r10 = r8.clamp;
            r10 = r10[r0];
            r5.current = r10;
            r3 = true;
            return r3;
          case 347:
            r3 = true;
            r5.springActive = r3;
          case 355:
            r8 = r8.velocityFactor;
            r8 = r6 * r8;
            r8 = r8 * r9;
            r0 = 1000;
            r0 = r8 / r0;
            r7 = r7 + r0;
            r5.current = r7;
            r5.velocity = r6;
            r5.lastTimestamp = r4;
            r3 = false;
            return r3;
        }
      }
    }, env);
  }

  return make744(void 0);
};
