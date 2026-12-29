// Metro 737 · checkIfConfigIsValid
module.exports = function(H) {
  // F738
  function make738(env) {
    return H.capture(function module737(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.calculateNewStiffnessToMatchDuration = r2;
      r5.checkIfConfigIsValid = r2;
      r5.criticallyDampedSpringCalculations = r2;
      r5.getEnergy = r2;
      r5.initialCalculations = r2;
      r5.isAnimationTerminatingCalculation = r2;
      r5.safeMergeConfigs = r2;
      r5.scaleZetaToMatchClamps = r2;
      r5.underDampedSpringCalculations = r2;
      r6 = [];
      r4 = {code: "(function checkIfConfigIsValid_Pnpm_springUtilsTs1(config){let[logger]=this.__closure;var _config$clamp,_config$clamp2;let errorMessage='';['stiffness','damping','dampingRatio','mass','energyThreshold'].forEach(function(prop){const value=config[prop];if(value<=0){errorMessage+=\", \"+prop+\" must be grater than zero but got \"+value;}});if(config.duration<0){errorMessage+=\", duration can't be negative, got \"+config.duration;}if((_config$clamp=config.clamp)!==null&&_config$clamp!==void 0&&_config$clamp.min&&(_config$clamp2=config.clamp)!==null&&_config$clamp2!==void 0&&_config$clamp2.max&&config.clamp.min>config.clamp.max){errorMessage+=\", clamp.min should be lower than clamp.max, got clamp: {min: \"+config.clamp.min+\", max: \"+config.clamp.max+\"} \";}if(errorMessage!==''){logger.warn('Invalid spring config'+errorMessage);}return errorMessage==='';})"};
      r6[0] = r4;
      r4 = dependencies;
      r7 = r4[0];
      r4 = metroRequire;
      r4 = Reflect.apply(r4, r2, [r7]);
      r4 = r4.logger;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20616(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 15778119702171.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.checkIfConfigIsValid = r4;
      r7 = [];
      r4 = {code: "(function safeMergeConfigs_Pnpm_springUtilsTs2(defaults,userConfig){if(!userConfig){return defaults;}const filtered=Object.fromEntries(Object.entries(userConfig).filter(function([,v]){return v!==undefined;}));return{...defaults,...filtered};})"};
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
      r4 = make20617(r2);
      r0 = 2276866117392.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.safeMergeConfigs = r4;
      r7 = [];
      r4 = {code: "(function bisectRoot_Pnpm_springUtilsTs3({min:min,max:max,func:func,precision:precision,maxIterations=20}){const direction=func(max)>=func(min)?1:-1;let idx=maxIterations;let current=(max+min)/2;while(Math.abs(func(current))>precision&&idx>0){idx-=1;if(func(current)*direction<0){min=current;}else{max=current;}current=(min+max)/2;}return current;})"};
      r7[0] = r4;
      r4 = r7;
      r6 = H.begin(r4);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = make20618(r2);
      r0 = 6602020059064.0;
      r6.__workletHash = r0;
      r6.__initData = r4;
      r8 = [];
      r4 = {code: "(function initialCalculations_Pnpm_springUtilsTs4(stiffness=0,config){if(config.skipAnimation){return{zeta:0,omega0:0,omega1:0};}if(config.useDuration){const{mass:m,dampingRatio:zeta}=config;const omega0=Math.sqrt(stiffness/m);const omega1=zeta<1?omega0*Math.sqrt(1-zeta**2):0;return{zeta:zeta,omega0:omega0,omega1:omega1};}else{const{damping:c,mass:m,stiffness:k}=config;const zeta=c/(2*Math.sqrt(k*m));const omega0=Math.sqrt(k/m);const omega1=zeta<1?omega0*Math.sqrt(1-zeta**2):0;return{zeta:zeta,omega0:omega0,omega1:omega1};}})"};
      r8[0] = r4;
      r7 = r8;
      r4 = H.begin(r7);
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r7 = r4;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20619(r2);
      r0 = 5590436975855.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r5.initialCalculations = r4;
      r8 = [];
      r4 = {code: "(function scaleZetaToMatchClamps_Pnpm_springUtilsTs5(animation,clamp){const{zeta:zeta,toValue:toValue,startValue:startValue}=animation;const toValueNum=Number(toValue);if(startValue===0){return zeta;}const[firstBound,secondBound]=startValue<=0?[clamp.min,clamp.max]:[clamp.max,clamp.min];const relativeExtremum1=secondBound!==undefined?Math.abs((secondBound-toValueNum)/startValue):undefined;const relativeExtremum2=firstBound!==undefined?Math.abs((firstBound-toValueNum)/startValue):undefined;const newZeta1=relativeExtremum1!==undefined?Math.abs(Math.log(relativeExtremum1)/Math.PI):undefined;const newZeta2=relativeExtremum2!==undefined?Math.abs(Math.log(relativeExtremum2)/(2*Math.PI)):undefined;const zetaSatisfyingClamp=[newZeta1,newZeta2].filter(function(x){return x!==undefined;});return Math.max(...zetaSatisfyingClamp,zeta);})"};
      r8[0] = r4;
      r7 = r8;
      r4 = H.begin(r7);
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r7 = r4;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20620(r2);
      r0 = 13462210769105.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r5.scaleZetaToMatchClamps = r4;
      r8 = [];
      r4 = {code: "(function getEnergy_Pnpm_springUtilsTs6(displacement,velocity,stiffness,mass){const potentialEnergy=0.5*stiffness*displacement**2;const kineticEnergy=0.5*mass*velocity**2;return potentialEnergy+kineticEnergy;})"};
      r8[0] = r4;
      r7 = r8;
      r4 = H.begin(r7);
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r7 = r4;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20621(r2);
      r0 = 11775029992789.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r5.getEnergy = r4;
      r7 = [];
      r8 = {code: "(function calculateNewStiffnessToMatchDuration_Pnpm_springUtilsTs8(x0,config,v0){let[_worklet_771691174020_init_data,getEnergy,bisectRoot]=this.__closure;if(config.skipAnimation){return 0;}const{dampingRatio:zeta,energyThreshold:threshold,mass:m,duration:targetDuration}=config;const energyDiffForStiffness=function calculateNewStiffnessToMatchDuration_Pnpm_springUtilsTs8([_worklet_771691174020_init_data,targetDuration,m,zeta,x0,v0,getEnergy,threshold]){const pnpm_springUtilsTs7=function(stiffness){const perceptualCoefficient=1.5;const MILLISECONDS_IN_SECOND=1000;const settlingDuration=targetDuration*perceptualCoefficient/MILLISECONDS_IN_SECOND;const omega0=Math.sqrt(stiffness/m)*zeta;const xtk=(x0+(v0+x0*omega0)*settlingDuration)*Math.exp(-omega0*settlingDuration);const vtk=(x0+(v0+x0*omega0)*settlingDuration)*Math.exp(-omega0*settlingDuration)*-omega0+(v0+x0*omega0)*Math.exp(-omega0*settlingDuration);const e0=getEnergy(x0,v0,stiffness,m);const etk=getEnergy(xtk,vtk,stiffness,m);const energyFraction=etk/e0;return energyFraction-threshold;};pnpm_springUtilsTs7.__closure=[targetDuration,m,zeta,x0,v0,getEnergy,threshold];pnpm_springUtilsTs7.__workletHash=771691174020;pnpm_springUtilsTs7.__initData=_worklet_771691174020_init_data;return pnpm_springUtilsTs7;}([_worklet_771691174020_init_data,targetDuration,m,zeta,x0,v0,getEnergy,threshold]);const precision=config.energyThreshold*1e-3;return bisectRoot({min:Number.EPSILON,max:8e3,func:energyDiffForStiffness,precision:precision,maxIterations:100});})"};
      r7[0] = r8;
      r8 = {code: "(function pnpm_springUtilsTs7(stiffness){let[targetDuration,m,zeta,x0,v0,getEnergy,threshold]=this.__closure;const perceptualCoefficient=1.5;const MILLISECONDS_IN_SECOND=1000;const settlingDuration=targetDuration*perceptualCoefficient/MILLISECONDS_IN_SECOND;const omega0=Math.sqrt(stiffness/m)*zeta;const xtk=(x0+(v0+x0*omega0)*settlingDuration)*Math.exp(-omega0*settlingDuration);const vtk=(x0+(v0+x0*omega0)*settlingDuration)*Math.exp(-omega0*settlingDuration)*-omega0+(v0+x0*omega0)*Math.exp(-omega0*settlingDuration);const e0=getEnergy(x0,v0,stiffness,m);const etk=getEnergy(xtk,vtk,stiffness,m);const energyFraction=etk/e0;return energyFraction-threshold;})"};
      r7[1] = r8;
      r7[2] = r4;
      r7[3] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r12 = r7;
      r8 = H.begin(r12);
      r7 = r12;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r11 = void 0;
      if (!(r1)) {
        r9 = r12;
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
      r6[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r12;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r13 = r8;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r6[1] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
        r13 = r8;
        r3 = r13 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r12;
          r1 = r3;
        }
      }
      r6[2] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r6 = make20622(r6);
      r8 = [];
      r8[0] = r11;
      r8[1] = r10;
      r8[2] = r9;
      r6.__closure = r8;
      r0 = 15893775780128.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r5.calculateNewStiffnessToMatchDuration = r6;
      r8 = [];
      r6 = {code: "(function criticallyDampedSpringCalculations_Pnpm_springUtilsTs9(animation,precalculatedValues){const{toValue:toValue}=animation;const{v0:v0,x0:x0,omega0:omega0,t:t}=precalculatedValues;const criticallyDampedEnvelope=Math.exp(-omega0*t);const criticallyDampedPosition=toValue+criticallyDampedEnvelope*(x0+(v0+omega0*x0)*t);const criticallyDampedVelocity=criticallyDampedEnvelope*-omega0*(x0+(v0+omega0*x0)*t)+criticallyDampedEnvelope*(v0+omega0*x0);return{position:criticallyDampedPosition,velocity:criticallyDampedVelocity};})"};
      r8[0] = r6;
      r7 = r8;
      r6 = H.begin(r7);
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r7 = r6;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = make20623(r2);
      r0 = 10425818397531.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r5.criticallyDampedSpringCalculations = r6;
      r8 = [];
      r6 = {code: "(function underDampedSpringCalculations_Pnpm_springUtilsTs10(animation,precalculatedValues){const{toValue:toValue}=animation;const{zeta:zeta,t:t,omega0:omega0,omega1:omega1,x0:x0,v0:v0}=precalculatedValues;const sin1=Math.sin(omega1*t);const cos1=Math.cos(omega1*t);const underDampedEnvelope=Math.exp(-zeta*omega0*t);const underDampedFrag1=underDampedEnvelope*(sin1*((v0+zeta*omega0*x0)/omega1)+x0*cos1);const underDampedPosition=toValue+underDampedFrag1;const underDampedVelocity=-zeta*omega0*underDampedFrag1+underDampedEnvelope*(cos1*(v0+zeta*omega0*x0)-omega1*x0*sin1);return{position:underDampedPosition,velocity:underDampedVelocity};})"};
      r8[0] = r6;
      r7 = r8;
      r6 = H.begin(r7);
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r7 = r6;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = make20624(r2);
      r0 = 45105755244.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r5.underDampedSpringCalculations = r6;
      r6 = [];
      r7 = {code: "(function isAnimationTerminatingCalculation_Pnpm_springUtilsTs11(animation,config){let[getEnergy]=this.__closure;const{toValue:toValue,velocity:velocity,startValue:startValue,current:current,initialEnergy:initialEnergy}=animation;if(config.overshootClamping){const leftBound=startValue>=0?toValue:toValue+startValue;const rightBound=leftBound+Math.abs(startValue);if(current<leftBound||current>rightBound){return true;}}const currentEnergy=getEnergy(toValue-current,velocity,config.stiffness,config.mass);return initialEnergy===0||currentEnergy/initialEnergy<=config.energyThreshold;})"};
      r6[0] = r7;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20625(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 7980704508490.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.isAnimationTerminatingCalculation = r4;
      return r2;
    }, env);
  }

  // F20616 · checkIfConfigIsValid
  function make20616(env) {
    return H.capture(function checkIfConfigIsValid(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = H.scope(null);
      r5 = arg1;
      r3[0] = r5;
      r4 = "";
      r3[1] = r4;
      r8 = ["stiffness", "damping", "dampingRatio", "mass", "energyThreshold"];
      r7 = r8.forEach;
      r6 = make30944(r3);
      r6 = Reflect.apply(r7, r8, [r6]);
      r6 = r5.duration;
      r0 = 0;
      if (!(!(r6 < r0))) {
        r7 = r3[1];
        r9 = r5.duration;
        r6 = globalThis;
        r6 = H.globalValue("HermesInternal");
        r8 = r6.concat;
        r6 = ", duration can't be negative, got ";
        r6 = Reflect.apply(r8, r6, [r9]);
        r6 = r7 + r6;
        r3[1] = r6;
      }
      r8 = r5.clamp;
      r1 = null;
      r2 = r8 == r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r8.min;
      }
      if (r7) {
        r7 = r5.clamp;
        r1 = r7 == r1;
        r6 = void 0;
        if (!(r1)) {
          r6 = r7.max;
        }
        if (r6) {
          r6 = r5.clamp;
          r7 = r6.min;
          r6 = r5.clamp;
          r6 = r6.max;
          if (!(!(r7 > r6))) {
            r6 = r3[1];
            r7 = r5.clamp;
            r15 = r7.min;
            r5 = r5.clamp;
            r13 = r5.max;
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r9 = r5.concat;
            r12 = "} ";
            r14 = ", max: ";
            r16 = ", clamp.min should be lower than clamp.max, got clamp: {min: ";
            r5 = Reflect.apply(r9, r16, [r15, r14, r13, r12]);
            r5 = r6 + r5;
            r3[1] = r5;
          }
        }
      }
      r5 = r3[1];
      if (!(r5 === r4)) {
        r5 = env;
        r7 = r5[0];
        r6 = r7.warn;
        r8 = r3[1];
        r5 = "Invalid spring config";
        r5 = r5 + r8;
        r5 = Reflect.apply(r6, r7, [r5]);
      }
      r3 = r3[1];
      r1 = r3 === r4;
      return r1;
    }, env);
  }

  // F20617 · safeMergeConfigs
  function make20617(env) {
    return H.capture(function safeMergeConfigs(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r6 = arg2;
      if (!(r6)) {
        return r3;
      }
      r1 = globalThis;
      r4 = H.globalValue("Object");
      r2 = r4.fromEntries;
      r5 = H.globalValue("Object");
      r1 = r5.entries;
      r6 = Reflect.apply(r1, r5, [r6]);
      r5 = r6.filter;
      r0 = void 0;
      r1 = make30945(r0);
      r1 = Reflect.apply(r5, r6, [r1]);
      r2 = Reflect.apply(r2, r4, [r1]);
      r1 = {};
      r8 = r1;
      r7 = r3;
      r3 = H.spread(r8, r7);
      r8 = r1;
      r7 = r2;
      r2 = H.spread(r8, r7);
      return r1;
    }, env);
  }

  // F20618 · bisectRoot
  function make20618(env) {
    return H.capture(function bisectRoot(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg1;
            r11 = r13.min;
            r12 = r13.max;
            r16 = r13.func;
            r15 = r13.precision;
            r14 = r13.maxIterations;
            r9 = void 0;
            if (!(r14 === r9)) { block = 40; continue; }
            r14 = 20;
          case 40:
            r17 = Reflect.apply(r16, r9, [r12]);
            r13 = Reflect.apply(r16, r9, [r11]);
            r10 = r17 >= r13;
            r4 = -1;
            if (!r10) { block = 66; continue; }
            r4 = 1;
          case 66:
            r13 = r12 + r11;
            r5 = 2;
            r3 = r13 / r5;
            r13 = globalThis;
            r19 = H.globalValue("Math");
            r18 = r19.abs;
            r17 = Reflect.apply(r16, r9, [r3]);
            r17 = Reflect.apply(r18, r19, [r17]);
            r2 = r3;
            if (!(r17 > r15)) { block = 212; continue; }
            r8 = 0;
            r6 = 1;
            r0 = r3;
            r2 = r0;
            if (!(r14 > r8)) { block = 212; continue; }
          case 122:
            r3 = r14 - r6;
            r17 = Reflect.apply(r16, r9, [r0]);
            r7 = r17 * r4;
            r1 = r0;
            r18 = r12;
            r19 = r11;
            r17 = r1;
            if (r7 < r8) { block = 157; continue; }
            r18 = r1;
            r17 = r19;
          case 157:
            r19 = r17 + r18;
            r1 = r19 / r5;
            r21 = H.globalValue("Math");
            r20 = r21.abs;
            r19 = Reflect.apply(r16, r9, [r1]);
            r19 = Reflect.apply(r20, r21, [r19]);
            r2 = r1;
            if (!(r19 > r15)) { block = 212; continue; }
            r0 = r1;
            r12 = r18;
            r11 = r17;
            r2 = r0;
            r14 = r3;
            if (r8 < r14) { block = 122; continue; }
          case 212:
            return r2;
        }
      }
    }, env);
  }

  // F20619 · initialCalculations
  function make20619(env) {
    return H.capture(function initialCalculations() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r9 = arguments[0];
      r3 = void 0;
      if (!(!(r9 === r3))) {
        r9 = 0;
      }
      r4 = arguments[1];
      r5 = r4.skipAnimation;
      if (!(r5)) {
        r5 = r4.useDuration;
        if (!(r5)) {
          r7 = r4.damping;
          r10 = r4.mass;
          r6 = r4.stiffness;
          r5 = globalThis;
          r12 = H.globalValue("Math");
          r11 = r12.sqrt;
          r8 = r6 * r10;
          r8 = Reflect.apply(r11, r12, [r8]);
          r0 = 2;
          r1 = r0 * r8;
          r1 = r7 / r1;
          r8 = H.globalValue("Math");
          r7 = r8.sqrt;
          r6 = r6 / r10;
          r7 = Reflect.apply(r7, r8, [r6]);
          r2 = 1;
          r6 = 0;
          if (!(!(r1 < r2))) {
            r8 = H.globalValue("Math");
            r5 = r8.sqrt;
            r14 = r1;
            r13 = r0;
            r0 = r14 ** r13;
            r0 = r2 - r0;
            r5 = Reflect.apply(r5, r8, [r0]);
            r6 = r7 * r5;
          }
          r5 = {zeta: null, omega0: null, omega1: null};
          r5.zeta = r1;
          r5.omega0 = r7;
          r5.omega1 = r6;
          return r5;
        }
        r5 = r4.mass;
        r7 = r4.dampingRatio;
        r4 = globalThis;
        r8 = H.globalValue("Math");
        r6 = r8.sqrt;
        r5 = r9 / r5;
        r6 = Reflect.apply(r6, r8, [r5]);
        r0 = 1;
        r3 = r7 < r0;
        r5 = 0;
        if (r3) {
          r8 = H.globalValue("Math");
          r4 = r8.sqrt;
          r13 = 2;
          r14 = r7;
          r1 = r14 ** r13;
          r1 = r0 - r1;
          r4 = Reflect.apply(r4, r8, [r1]);
          r5 = r6 * r4;
        }
        r4 = {zeta: null, omega0: null, omega1: null};
        r4.zeta = r7;
        r4.omega0 = r6;
        r4.omega1 = r5;
        return r4;
      }
      r4 = {zeta: 0, omega0: 0, omega1: 0};
      return r4;
    }, env);
  }

  // F20620 · scaleZetaToMatchClamps
  function make20620(env) {
    return H.capture(function scaleZetaToMatchClamps(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r6 = arg1;
      r5 = r6.zeta;
      r8 = r6.toValue;
      r10 = r6.startValue;
      r6 = globalThis;
      r7 = H.globalValue("Number");
      r2 = void 0;
      r11 = Reflect.apply(r7, r2, [r8]);
      r1 = 0;
      if (!(r10 === r1)) {
        r9 = arg2;
        if (!(r10 <= r1)) {
          r8 = r9.max;
          r7 = [];
          r7[0] = r8;
          r8 = r9.min;
          r7[1] = r8;
        } else {
          r12 = r9.min;
          r8 = [];
          r8[0] = r12;
          r9 = r9.max;
          r8[1] = r9;
          r7 = r8;
        }
        r12 = r7;
        r9 = H.begin(r12);
        r7 = r12;
        step = H.next(r9); if (step) { r8 = step.value; } else { r9 = r8 = void 0; };
        r7 = r9;
        r3 = r7 === r2;
        r7 = void 0;
        if (!(r3)) {
          r7 = r8;
        }
        r8 = void 0;
        if (!(r3)) {
          step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
          r13 = r9;
          r4 = r13 === r2;
          r8 = void 0;
          r3 = r4;
          if (!(r4)) {
            r8 = r12;
            r3 = r4;
          }
        }
        if (!(r3)) {
          H.close(r9, false);
        }
        r12 = void 0;
        if (!(r8 === r2)) {
          r13 = H.globalValue("Math");
          r9 = r13.abs;
          r8 = r8 - r11;
          r8 = r8 / r10;
          r12 = Reflect.apply(r9, r13, [r8]);
        }
        r13 = void 0;
        if (!(r7 === r2)) {
          r9 = H.globalValue("Math");
          r8 = r9.abs;
          r7 = r7 - r11;
          r7 = r7 / r10;
          r13 = Reflect.apply(r8, r9, [r7]);
        }
        r8 = void 0;
        if (!(r12 === r2)) {
          r10 = H.globalValue("Math");
          r9 = r10.abs;
          r11 = H.globalValue("Math");
          r7 = r11.log;
          r11 = Reflect.apply(r7, r11, [r12]);
          r7 = H.globalValue("Math");
          r7 = r7.PI;
          r7 = r11 / r7;
          r8 = Reflect.apply(r9, r10, [r7]);
        }
        r7 = void 0;
        if (!(r13 === r7)) {
          r10 = H.globalValue("Math");
          r9 = r10.abs;
          r12 = H.globalValue("Math");
          r11 = r12.log;
          r11 = Reflect.apply(r11, r12, [r13]);
          r12 = H.globalValue("Math");
          r12 = r12.PI;
          r0 = 2;
          r0 = r0 * r12;
          r0 = r11 / r0;
          r7 = Reflect.apply(r9, r10, [r0]);
        }
        r9 = [];
        r9[0] = r8;
        r9[1] = r7;
        r8 = r9.filter;
        r7 = make30946(r2);
        r15 = Reflect.apply(r8, r9, [r7]);
        r8 = H.globalValue("Math");
        r7 = r8.max;
        r6 = [];
        r16 = r6;
        r14 = 0;
        r1 = H.append(r16, r15, r14);
        H.own(r6, r1, r5, true);
        r16 = r7;
        r15 = r6;
        r14 = r8;
        r6 = Reflect.apply(r16, r14, r15);
        return r6;
      }
      return r5;
    }, env);
  }

  // F20621 · getEnergy
  function make20621(env) {
    return H.capture(function getEnergy(arg1, arg2, arg3, arg4) {
      "use strict";
      const get_5 = 0.5;
      const value = get_5 * arg3;
      const value2 = arg1 ** 2;
      const value3 = get_5 * arg4;
      const value4 = arg2 ** 2;
      const value5 = value3 * value4;
      const value6 = value * value2;
      return value6 + value5;
    }, env);
  }

  // F20622 · calculateNewStiffnessToMatchDuration
  function make20622(env) {
    return H.capture(function calculateNewStiffnessToMatchDuration(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r5 = arg2;
      r4 = r5.skipAnimation;
      if (!(r4)) {
        r4 = env;
        r9 = arg1;
        r8 = arg3;
        r10 = r5.dampingRatio;
        r6 = r5.energyThreshold;
        r11 = r5.mass;
        r12 = r5.duration;
        r13 = r4[0];
        r7 = [];
        r7[0] = r13;
        r7[1] = r12;
        r7[2] = r11;
        r7[3] = r10;
        r7[4] = r9;
        r7[5] = r8;
        r8 = r4[1];
        r7[6] = r8;
        r7[7] = r6;
        r6 = H.scope(null);
        r2 = void 0;
        r6[0] = r2;
        r6[1] = r2;
        r6[2] = r2;
        r6[3] = r2;
        r6[4] = r2;
        r6[5] = r2;
        r6[6] = r2;
        r16 = r7;
        r8 = H.begin(r16);
        r7 = r16;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r7 = r8;
        r1 = r7 === r2;
        r7 = void 0;
        if (!(r1)) {
          r7 = r9;
        }
        r15 = void 0;
        if (!(r1)) {
          r9 = r16;
          step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
          r10 = r8;
          r3 = r10 === r2;
          r15 = void 0;
          r1 = r3;
          if (!(r3)) {
            r15 = r9;
            r1 = r3;
          }
        }
        r6[0] = r15;
        r14 = void 0;
        if (!(r1)) {
          r9 = r16;
          step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
          r10 = r8;
          r3 = r10 === r2;
          r14 = void 0;
          r1 = r3;
          if (!(r3)) {
            r14 = r9;
            r1 = r3;
          }
        }
        r6[1] = r14;
        r13 = void 0;
        if (!(r1)) {
          r9 = r16;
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
        r6[2] = r13;
        r12 = void 0;
        if (!(r1)) {
          r9 = r16;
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
        r6[3] = r12;
        r11 = void 0;
        if (!(r1)) {
          r9 = r16;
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
        r6[4] = r11;
        r10 = void 0;
        if (!(r1)) {
          r9 = r16;
          step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
          r17 = r8;
          r3 = r17 === r2;
          r10 = void 0;
          r1 = r3;
          if (!(r3)) {
            r10 = r9;
            r1 = r3;
          }
        }
        r6[5] = r10;
        r9 = void 0;
        if (!(r1)) {
          step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
          r17 = r8;
          r3 = r17 === r2;
          r9 = void 0;
          r1 = r3;
          if (!(r3)) {
            r9 = r16;
            r1 = r3;
          }
        }
        r6[6] = r9;
        if (!(r1)) {
          H.close(r8, false);
        }
        r6 = make36073(r6);
        r8 = [];
        r8[0] = r15;
        r8[1] = r14;
        r8[2] = r13;
        r8[3] = r12;
        r8[4] = r11;
        r8[5] = r10;
        r8[6] = r9;
        r6.__closure = r8;
        r0 = 771691174020.0;
        r6.__workletHash = r0;
        r6.__initData = r7;
        r5 = r5.energyThreshold;
        r0 = 0.001;
        r0 = r5 * r0;
        r5 = r4[2];
        r4 = {min: null, max: 8000, func: null, precision: null, maxIterations: 100};
        r7 = globalThis;
        r7 = H.globalValue("Number");
        r7 = r7.EPSILON;
        r4.min = r7;
        r4.func = r6;
        r4.precision = r0;
        r4 = Reflect.apply(r5, r2, [r4]);
        return r4;
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F20623 · criticallyDampedSpringCalculations
  function make20623(env) {
    return H.capture(function criticallyDampedSpringCalculations(arg1, arg2) {
      "use strict";
      const get_toValue = arg1.toValue;
      const get_v0 = arg2.v0;
      const get_x0 = arg2.x0;
      const get_omega0 = arg2.omega0;
      const get_t = arg2.t;
      const global_Math = H.globalValue("Math");
      const get_exp = global_Math.exp;
      const value = -get_omega0;
      const value2 = value * get_t;
      const value3 = Reflect.apply(get_exp, global_Math, [value2]);
      const value4 = get_omega0 * get_x0;
      const value5 = get_v0 + value4;
      const value6 = value5 * get_t;
      const value7 = get_x0 + value6;
      const value8 = value3 * value7;
      const value9 = get_toValue + value8;
      const value10 = -get_omega0;
      const value11 = value3 * value10;
      const value12 = get_omega0 * get_x0;
      const value13 = get_v0 + value12;
      const value14 = value13 * get_t;
      const value15 = get_x0 + value14;
      const value16 = value11 * value15;
      const value17 = get_omega0 * get_x0;
      const value18 = get_v0 + value17;
      const value19 = value3 * value18;
      const value20 = value16 + value19;
      const value21 = {position: null, velocity: null};
      value21.position = value9;
      value21.velocity = value20;
      return value21;
    }, env);
  }

  // F20624 · underDampedSpringCalculations
  function make20624(env) {
    return H.capture(function underDampedSpringCalculations(arg1, arg2) {
      "use strict";
      const get_toValue = arg1.toValue;
      const get_zeta = arg2.zeta;
      const get_t = arg2.t;
      const get_omega0 = arg2.omega0;
      const get_omega1 = arg2.omega1;
      const get_x0 = arg2.x0;
      const get_v0 = arg2.v0;
      const global_Math = H.globalValue("Math");
      const get_sin = global_Math.sin;
      const value = get_omega1 * get_t;
      const value2 = Reflect.apply(get_sin, global_Math, [value]);
      const global_Math2 = H.globalValue("Math");
      const get_cos = global_Math2.cos;
      const value3 = get_omega1 * get_t;
      const value4 = Reflect.apply(get_cos, global_Math2, [value3]);
      const global_Math3 = H.globalValue("Math");
      const get_exp = global_Math3.exp;
      const value5 = -get_zeta;
      const value6 = value5 * get_omega0;
      const value7 = value6 * get_t;
      const value8 = Reflect.apply(get_exp, global_Math3, [value7]);
      const value9 = get_zeta * get_omega0;
      const value10 = value9 * get_x0;
      const value11 = get_v0 + value10;
      const value12 = value11 / get_omega1;
      const value13 = value2 * value12;
      const value14 = get_x0 * value4;
      const value15 = value13 + value14;
      const value16 = value8 * value15;
      const value17 = get_toValue + value16;
      const value18 = -get_zeta;
      const value19 = value18 * get_omega0;
      const value20 = value19 * value16;
      const value21 = get_zeta * get_omega0;
      const value22 = value21 * get_x0;
      const value23 = get_v0 + value22;
      const value24 = value4 * value23;
      const value25 = get_omega1 * get_x0;
      const value26 = value25 * value2;
      const value27 = value24 - value26;
      const value28 = value8 * value27;
      const value29 = value20 + value28;
      const value30 = {position: null, velocity: null};
      value30.position = value17;
      value30.velocity = value29;
      return value30;
    }, env);
  }

  // F20625 · isAnimationTerminatingCalculation
  function make20625(env) {
    return H.capture(function isAnimationTerminatingCalculation(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r3 = arg2;
            r6 = r5.toValue;
            r9 = r5.velocity;
            r11 = r5.startValue;
            r4 = r5.current;
            r5 = r5.initialEnergy;
            r7 = r3.overshootClamping;
            if (!r7) { block = 87; continue; }
            r0 = 0;
            r8 = r6;
            if (r11 >= r0) { block = 57; continue; }
            r8 = r6 + r11;
          case 57:
            r7 = globalThis;
            r10 = H.globalValue("Math");
            r7 = r10.abs;
            r7 = Reflect.apply(r7, r10, [r11]);
            r7 = r8 + r7;
            if (r4 < r8) { block = 144; continue; }
            if (r4 > r7) { block = 144; continue; }
          case 87:
            r7 = env;
            r8 = r7[0];
            r15 = r6 - r4;
            r13 = r3.stiffness;
            r12 = r3.mass;
            r16 = void 0;
            r14 = r9;
            r4 = Reflect.apply(r8, r16, [r15, r14, r13, r12]);
            r0 = 0;
            r1 = r5 === r0;
            if (r1) { block = 142; continue; }
            r4 = r4 / r5;
            r3 = r3.energyThreshold;
            r1 = r4 <= r3;
          case 142:
            return r1;
          case 144:
            r1 = true;
            return r1;
        }
      }
    }, env);
  }

  // F30944
  function make30944(env) {
    return H.capture(function fn30944(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r8 = arg1;
      r2 = r3[0];
      r7 = r2[r8];
      r0 = 0;
      if (!(!(r7 <= r0))) {
        r4 = r3[1];
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r5 = " must be grater than zero but got ";
        r2 = ", ";
        r2 = Reflect.apply(r6, r2, [r8, r5, r7]);
        r2 = r4 + r2;
        r3[1] = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F30945
  function make30945(env) {
    return H.capture(function fn30945(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, step, caught;
      r4 = arg1;
      r1 = H.begin(r4);
      r0 = r4;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r2 = void 0;
      r3 = r0 === r2;
      r0 = void 0;
      if (!(r3)) {
        step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
        r4 = r1;
        r4 = r4 === r2;
        r0 = void 0;
        r3 = r4;
        if (!(r4)) {
          r0 = r5;
          r3 = r4;
        }
      }
      if (!(r3)) {
        r3 = r1;
        H.close(r3, false);
      }
      r0 = r0 !== r2;
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F30946
  function make30946(env) {
    return H.capture(function fn30946(arg1) {
      "use strict";
      return arg1 !== void 0;
    }, env);
  }

  // F36073 · pnpm_springUtilsTs7
  function make36073(env) {
    return H.capture(function pnpm_springUtilsTs7(arg1) {
      "use strict";
      const value = env[0];
      const get_5 = 1.5;
      const value2 = value * get_5;
      const value3 = value2 / 1000;
      const global_Math = H.globalValue("Math");
      const get_sqrt = global_Math.sqrt;
      const value4 = env[1];
      const value5 = arg1 / value4;
      const value6 = Reflect.apply(get_sqrt, global_Math, [value5]);
      const value7 = env[2];
      const value8 = value6 * value7;
      const value9 = env[3];
      const value10 = env[4];
      const value11 = value9 * value8;
      const value12 = value10 + value11;
      const value13 = value12 * value3;
      const value14 = value9 + value13;
      const global_Math2 = H.globalValue("Math");
      const get_exp = global_Math2.exp;
      const value15 = -value8;
      const value16 = value15 * value3;
      const value17 = Reflect.apply(get_exp, global_Math2, [value16]);
      const value18 = value14 * value17;
      const value19 = value9 * value8;
      const value20 = value10 + value19;
      const value21 = value20 * value3;
      const value22 = value9 + value21;
      const global_Math3 = H.globalValue("Math");
      const get_exp2 = global_Math3.exp;
      const value23 = value15 * value3;
      const value24 = Reflect.apply(get_exp2, global_Math3, [value23]);
      const value25 = value22 * value24;
      const value26 = value25 * value15;
      const value27 = value9 * value8;
      const value28 = value10 + value27;
      const global_Math4 = H.globalValue("Math");
      const get_exp3 = global_Math4.exp;
      const value29 = value15 * value3;
      const value30 = Reflect.apply(get_exp3, global_Math4, [value29]);
      const value31 = value28 * value30;
      const value32 = value26 + value31;
      const value33 = env[5];
      const value34 = value33(value9, value10, arg1, value4);
      const value35 = value33(value18, value32, arg1, value4);
      const value36 = value35 / value34;
      const value37 = env[6];
      return value36 - value37;
    }, env);
  }

  return make738(void 0);
};
