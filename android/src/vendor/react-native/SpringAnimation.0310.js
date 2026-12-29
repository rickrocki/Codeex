// Metro 310 · SpringAnimation
module.exports = function(H) {
  // F311
  function make311(env) {
    return H.capture(function module310(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r1 = global;
      r4[0] = r1;
      r7 = metroRequire;
      r4[1] = r7;
      r2 = exports;
      r3 = dependencies;
      r4[2] = r3;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r6 = r8.defineProperty;
      r5 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r6, r8, [r2, r5, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r3[0];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r3[1];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r1 = r3[2];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r3[3];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r4[3] = r1;
      r1 = r3[0];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r3[4];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r5 = r3[0];
      r6 = Reflect.apply(r7, r0, [r5]);
      r5 = r6.default;
      r3 = r3[5];
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = Reflect.apply(r5, r6, [r3]);
      r4[4] = r3;
      r4[5] = r0;
      r1 = r1.default;
      r1 = H.derived(make4978(r4), r1); r3 = r1.prototype;
      r6 = "__getNativeAnimationConfig";
      r5 = make4979(r0);
      H.own(r3, r6, r5, false);
      r6 = "start";
      r5 = make4980(r4);
      H.own(r3, r6, r5, false);
      r6 = "getInternalState";
      r5 = make4981(r0);
      H.own(r3, r6, r5, false);
      r6 = "onUpdate";
      r5 = make4982(r4);
      H.own(r3, r6, r5, false);
      r6 = "stop";
      r5 = make4983(r4);
      H.own(r3, r6, r5, false);
      r4[5] = r1;
      r4[7] = r1;
      r4[6] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4978 · SpringAnimation
  function make4978(env) {
    return H.capture(function SpringAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r7 = arg1;
            r8 = new.target;
            r5 = r6[7];
            r5 = H.proto(r5);
            r9 = void 0;
            r14 = r9;
            r13 = r7;
            r5 = Reflect.construct(r5, [r13], r8);
            r8 = H.EMPTY;
            if (r8 !== H.EMPTY) H.invalid('Repeated super call');
            r8 = r7.overshootClamping;
            r3 = null;
            if (!(r8 == r3)) { block = 49; continue; }
            r8 = false;
          case 49:
            r5 = H.isObject(r5) ? r5 : r9;
            r5._overshootClamping = r8;
            r8 = r7.restDisplacementThreshold;
            if (!(r8 == r3)) { block = 79; continue; }
            r8 = 0.001;
          case 79:
            r5._restDisplacementThreshold = r8;
            r8 = r7.restSpeedThreshold;
            if (!(r8 == r3)) { block = 105; continue; }
            r8 = 0.001;
          case 105:
            r5._restSpeedThreshold = r8;
            r8 = r7.velocity;
            if (!(r8 == r3)) { block = 123; continue; }
            r8 = 0;
          case 123:
            r5._initialVelocity = r8;
            r8 = r7.velocity;
            if (!(r8 == r3)) { block = 141; continue; }
            r8 = 0;
          case 141:
            r5._lastVelocity = r8;
            r8 = r7.toValue;
            r5._toValue = r8;
            r8 = r7.delay;
            if (!(r8 == r3)) { block = 171; continue; }
            r8 = 0;
          case 171:
            r5._delay = r8;
            r8 = r7.platformConfig;
            r5._platformConfig = r8;
            r8 = r7.stiffness;
            r2 = void 0;
            if (!(r8 === r2)) { block = 493; continue; }
            r8 = r7.damping;
            if (!(r8 === r2)) { block = 493; continue; }
            r8 = r7.mass;
            if (!(r8 === r2)) { block = 493; continue; }
            r8 = r7.bounciness;
            if (!(r8 === r2)) { block = 330; continue; }
            r8 = r7.speed;
            if (!(r8 === r2)) { block = 330; continue; }
            r11 = r6[3];
            r10 = r11.fromOrigamiTensionAndFriction;
            r9 = r7.tension;
            if (!(r9 == r3)) { block = 273; continue; }
            r9 = 40;
          case 273:
            r8 = r7.friction;
            if (!(r8 == r3)) { block = 286; continue; }
            r8 = 7;
          case 286:
            r8 = Reflect.apply(r10, r11, [r9, r8]);
            r9 = r8.stiffness;
            r5._stiffness = r9;
            r8 = r8.damping;
            r5._damping = r8;
            r0 = 1;
            r5._mass = r0;
            block = 620; continue;
          case 330:
            r8 = r6[4];
            r9 = r8.default;
            r8 = r7.tension;
            r1 = r8 === r2;
            if (!r1) { block = 362; continue; }
            r8 = r7.friction;
            r1 = r8 === r2;
          case 362:
            if (!r1) { block = 375; continue; }
            r8 = r7.stiffness;
            r1 = r8 === r2;
          case 375:
            if (!r1) { block = 388; continue; }
            r8 = r7.damping;
            r1 = r8 === r2;
          case 388:
            if (!r1) { block = 401; continue; }
            r8 = r7.mass;
            r1 = r8 === r2;
          case 401:
            r8 = "You can define one of bounciness/speed, tension/friction, or stiffness/damping/mass, but not more than one";
            r8 = Reflect.apply(r9, r2, [r1, r8]);
            r11 = r6[3];
            r10 = r11.fromBouncinessAndSpeed;
            r9 = r7.bounciness;
            if (!(r9 == r3)) { block = 436; continue; }
            r9 = 8;
          case 436:
            r8 = r7.speed;
            if (!(r8 == r3)) { block = 449; continue; }
            r8 = 12;
          case 449:
            r8 = Reflect.apply(r10, r11, [r9, r8]);
            r9 = r8.stiffness;
            r5._stiffness = r9;
            r8 = r8.damping;
            r5._damping = r8;
            r0 = 1;
            r5._mass = r0;
            block = 620; continue;
          case 493:
            r8 = r6[4];
            r9 = r8.default;
            r8 = r7.bounciness;
            r1 = r8 === r2;
            if (!r1) { block = 525; continue; }
            r8 = r7.speed;
            r1 = r8 === r2;
          case 525:
            if (!r1) { block = 538; continue; }
            r8 = r7.tension;
            r1 = r8 === r2;
          case 538:
            if (!r1) { block = 551; continue; }
            r8 = r7.friction;
            r1 = r8 === r2;
          case 551:
            r8 = "You can define one of bounciness/speed, tension/friction, or stiffness/damping/mass, but not more than one";
            r8 = Reflect.apply(r9, r2, [r1, r8]);
            r8 = r7.stiffness;
            if (!(r8 == r3)) { block = 576; continue; }
            r8 = 100;
          case 576:
            r5._stiffness = r8;
            r8 = r7.damping;
            if (!(r8 == r3)) { block = 595; continue; }
            r8 = 10;
          case 595:
            r5._damping = r8;
            r7 = r7.mass;
            if (!(r7 == r3)) { block = 614; continue; }
            r7 = 1;
          case 614:
            r5._mass = r7;
          case 620:
            r6 = r6[4];
            r8 = r6.default;
            r7 = r5._stiffness;
            r0 = 0;
            r3 = r7 > r0;
            r7 = "Stiffness value must be greater than 0";
            r7 = Reflect.apply(r8, r2, [r3, r7]);
            r8 = r6.default;
            r7 = r5._damping;
            r3 = r7 > r0;
            r7 = "Damping value must be greater than 0";
            r7 = Reflect.apply(r8, r2, [r3, r7]);
            r7 = r6.default;
            r6 = r5._mass;
            r3 = r6 > r0;
            r6 = "Mass value must be greater than 0";
            r6 = Reflect.apply(r7, r2, [r3, r6]);
            return r5;
        }
      }
    }, env);
  }

  // F4979 · __getNativeAnimationConfig
  function make4979(env) {
    return H.capture(function __getNativeAnimationConfig() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r1 = {type: "spring", overshootClamping: null, restDisplacementThreshold: null, restSpeedThreshold: null, stiffness: null, damping: null, mass: null, initialVelocity: null, toValue: null, iterations: null, platformConfig: null, debugID: null};
      r2 = r3._overshootClamping;
      r1.overshootClamping = r2;
      r2 = r3._restDisplacementThreshold;
      r1.restDisplacementThreshold = r2;
      r2 = r3._restSpeedThreshold;
      r1.restSpeedThreshold = r2;
      r2 = r3._stiffness;
      r1.stiffness = r2;
      r2 = r3._damping;
      r1.damping = r2;
      r2 = r3._mass;
      r1.mass = r2;
      r2 = r3._initialVelocity;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r3._lastVelocity;
      }
      r1.initialVelocity = r2;
      r2 = r3._toValue;
      r1.toValue = r2;
      r2 = r3.__iterations;
      r1.iterations = r2;
      r2 = r3._platformConfig;
      r1.platformConfig = r2;
      r2 = r3.__getDebugID;
      r2 = Reflect.apply(r2, r3, []);
      r1.debugID = r2;
      return r1;
    }, env);
  }

  // F4980 · start
  function make4980(env) {
    return H.capture(function start(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r5 = env;
            r3 = H.scope(null);
            r3[1] = r4;
            r9 = arg1;
            r8 = arg2;
            r7 = arg4;
            r6 = arg5;
            r3[0] = r6;
            r10 = r5[6];
            r10 = H.proto(r10);
            r11 = Reflect.get(r10, "start", r4);
            r14 = arg3;
            r17 = r4;
            r16 = r9;
            r15 = r8;
            r13 = r7;
            r12 = r6;
            r10 = Reflect.apply(r11, r17, [r16, r15, r14, r13, r12]);
            r4._startPosition = r9;
            r9 = r4._startPosition;
            r4._lastPosition = r9;
            r4._onUpdate = r8;
            r9 = r5[1];
            r8 = r5[2];
            r8 = r8[6];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r8 = r8.getCurrentAnimationTime;
            r8 = Reflect.apply(r8, r1, []);
            r4._lastTime = r8;
            r0 = 0;
            r4._frameTime = r0;
            r5 = r5[5];
            r2 = r7 instanceof r5;
            if (!r2) { block = 206; continue; }
            r5 = r7.getInternalState;
            r5 = Reflect.apply(r5, r7, []);
            r7 = r5.lastPosition;
            r4._lastPosition = r7;
            r7 = r5.lastVelocity;
            r4._lastVelocity = r7;
            r7 = r4._lastVelocity;
            r4._initialVelocity = r7;
            r5 = r5.lastTime;
            r4._lastTime = r5;
          case 206:
            r5 = r4._delay;
            if (r5) { block = 241; continue; }
            r5 = r4.__startAnimationIfNative;
            r5 = Reflect.apply(r5, r4, [r6]);
            if (r5) { block = 272; continue; }
            r5 = r4.onUpdate;
            r5 = Reflect.apply(r5, r4, []);
            block = 272; continue;
          case 241:
            r6 = make19668(r3);
            r3 = globalThis;
            r5 = H.globalValue("setTimeout");
            r3 = r4._delay;
            r3 = Reflect.apply(r5, r1, [r6, r3]);
            r4._timeout = r3;
          case 272:
            return r1;
        }
      }
    }, env);
  }

  // F4981 · getInternalState
  function make4981(env) {
    return H.capture(function getInternalState() {
      "use strict";
      const value = {lastPosition: null, lastVelocity: null, lastTime: null};
      const get__lastPosition = this._lastPosition;
      value.lastPosition = get__lastPosition;
      const get__lastVelocity = this._lastVelocity;
      value.lastVelocity = get__lastVelocity;
      const get__lastTime = this._lastTime;
      value.lastTime = get__lastTime;
      return value;
    }, env);
  }

  // F4982 · onUpdate
  function make4982(env) {
    return H.capture(function onUpdate() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = this;
            r10 = env;
            r11 = r10[1];
            r10 = r10[2];
            r10 = r10[6];
            r7 = void 0;
            r10 = Reflect.apply(r11, r7, [r10]);
            r10 = r10.getCurrentAnimationTime;
            r11 = Reflect.apply(r10, r7, []);
            r10 = r12._lastTime;
            r0 = 64;
            r10 = r10 + r0;
            if (!(r11 > r10)) { block = 62; continue; }
            r10 = r12._lastTime;
            r11 = r10 + r0;
          case 62:
            r10 = r12._lastTime;
            r10 = r11 - r10;
            r0 = 1000;
            r0 = r10 / r0;
            r10 = r12._frameTime;
            r10 = r10 + r0;
            r12._frameTime = r10;
            r14 = r12._damping;
            r16 = r12._mass;
            r13 = r12._stiffness;
            r10 = r12._initialVelocity;
            r18 = -r10;
            r10 = globalThis;
            r19 = H.globalValue("Math");
            r17 = r19.sqrt;
            r15 = r13 * r16;
            r15 = Reflect.apply(r17, r19, [r15]);
            r0 = 2;
            r0 = r0 * r15;
            r2 = r14 / r0;
            r15 = H.globalValue("Math");
            r14 = r15.sqrt;
            r13 = r13 / r16;
            r20 = Reflect.apply(r14, r15, [r13]);
            r14 = H.globalValue("Math");
            r13 = r14.sqrt;
            r0 = 1;
            r1 = r2 * r2;
            r1 = r0 - r1;
            r13 = Reflect.apply(r13, r14, [r1]);
            r19 = r20 * r13;
            r14 = r12._toValue;
            r13 = r12._startPosition;
            r16 = r14 - r13;
            r15 = r12._frameTime;
            if (r2 < r0) { block = 329; continue; }
            r17 = H.globalValue("Math");
            r14 = r17.exp;
            r13 = -r20;
            r13 = r13 * r15;
            r14 = Reflect.apply(r14, r17, [r13]);
            r17 = r12._toValue;
            r13 = r20 * r16;
            r13 = r18 + r13;
            r13 = r13 * r15;
            r13 = r16 + r13;
            r13 = r14 * r13;
            r13 = r17 - r13;
            r17 = r15 * r20;
            r0 = r17 - r0;
            r0 = r18 * r0;
            r21 = r15 * r16;
            r17 = r20 * r20;
            r17 = r21 * r17;
            r0 = r0 + r17;
            r0 = r14 * r0;
            block = 601; continue;
          case 329:
            r17 = H.globalValue("Math");
            r14 = r17.exp;
            r1 = -r2;
            r1 = r1 * r20;
            r1 = r1 * r15;
            r14 = Reflect.apply(r14, r17, [r1]);
            r17 = r12._toValue;
            r1 = r2 * r20;
            r1 = r1 * r16;
            r1 = r18 + r1;
            r1 = r1 / r19;
            r23 = H.globalValue("Math");
            r22 = r23.sin;
            r21 = r19 * r15;
            r21 = Reflect.apply(r22, r23, [r21]);
            r1 = r1 * r21;
            r23 = H.globalValue("Math");
            r22 = r23.cos;
            r21 = r19 * r15;
            r21 = Reflect.apply(r22, r23, [r21]);
            r21 = r16 * r21;
            r1 = r1 + r21;
            r1 = r14 * r1;
            r13 = r17 - r1;
            r3 = r2 * r20;
            r4 = r3 * r14;
            r22 = H.globalValue("Math");
            r21 = r22.sin;
            r17 = r19 * r15;
            r17 = Reflect.apply(r21, r22, [r17]);
            r3 = r2 * r20;
            r3 = r3 * r16;
            r3 = r18 + r3;
            r3 = r17 * r3;
            r3 = r3 / r19;
            r22 = H.globalValue("Math");
            r21 = r22.cos;
            r17 = r19 * r15;
            r17 = Reflect.apply(r21, r22, [r17]);
            r17 = r16 * r17;
            r3 = r3 + r17;
            r22 = H.globalValue("Math");
            r21 = r22.cos;
            r17 = r19 * r15;
            r17 = Reflect.apply(r21, r22, [r17]);
            r2 = r2 * r20;
            r2 = r2 * r16;
            r2 = r18 + r2;
            r2 = r17 * r2;
            r16 = r19 * r16;
            r18 = H.globalValue("Math");
            r17 = r18.sin;
            r15 = r19 * r15;
            r15 = Reflect.apply(r17, r18, [r15]);
            r15 = r16 * r15;
            r2 = r2 - r15;
            r2 = r14 * r2;
            r3 = r4 * r3;
            r0 = r3 - r2;
          case 601:
            r12._lastTime = r11;
            r12._lastPosition = r13;
            r12._lastVelocity = r0;
            r11 = r12._onUpdate;
            r11 = Reflect.apply(r11, r12, [r13]);
            r11 = r12.__active;
            r15 = r13;
            if (r11) { block = 644; continue; }
            return r7;
          case 644:
            r11 = r12._overshootClamping;
            r6 = false;
            if (!r11) { block = 707; continue; }
            r11 = r12._stiffness;
            r1 = 0;
            r6 = false;
            if (r11 === r1) { block = 707; continue; }
            r13 = r12._startPosition;
            r11 = r12._toValue;
            if (r13 < r11) { block = 697; continue; }
            r11 = r12._toValue;
            r6 = r15 < r11;
            block = 707; continue;
          case 697:
            r11 = r12._toValue;
            r6 = r15 > r11;
          case 707:
            r13 = H.globalValue("Math");
            r11 = r13.abs;
            r13 = Reflect.apply(r11, r13, [r0]);
            r11 = r12._restSpeedThreshold;
            r8 = r13 <= r11;
            r11 = r12._stiffness;
            r0 = 0;
            r5 = true;
            if (r11 === r0) { block = 783; continue; }
            r14 = H.globalValue("Math");
            r13 = r14.abs;
            r11 = r12._toValue;
            r11 = r11 - r15;
            r13 = Reflect.apply(r13, r14, [r11]);
            r11 = r12._restDisplacementThreshold;
            r5 = r13 <= r11;
          case 783:
            if (r6) { block = 828; continue; }
            if (!r8) { block = 792; continue; }
            if (r5) { block = 828; continue; }
          case 792:
            r11 = H.globalValue("requestAnimationFrame");
            r13 = r12.onUpdate;
            r10 = r13.bind;
            r10 = Reflect.apply(r10, r13, [r12]);
            r10 = Reflect.apply(r11, r7, [r10]);
            r12._animationFrame = r10;
            return r7;
          case 828:
            r10 = r12._stiffness;
            if (r10 === r0) { block = 873; continue; }
            r10 = r12._toValue;
            r12._lastPosition = r10;
            r12._lastVelocity = r0;
            r11 = r12._onUpdate;
            r10 = r12._toValue;
            r10 = Reflect.apply(r11, r12, [r10]);
          case 873:
            r11 = r12.__notifyAnimationEnd;
            r10 = {finished: true};
            r10 = Reflect.apply(r11, r12, [r10]);
            return r7;
        }
      }
    }, env);
  }

  // F4983 · stop
  function make4983(env) {
    return H.capture(function stop() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = this;
      r2 = env;
      r3 = r2[6];
      r3 = H.proto(r3);
      r3 = Reflect.get(r3, "stop", r4);
      r3 = Reflect.apply(r3, r4, []);
      r3 = globalThis;
      r5 = H.globalValue("clearTimeout");
      r3 = r4._timeout;
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r4._animationFrame;
      r1 = null;
      if (!(r3 == r1)) {
        r5 = r2[0];
        r3 = r5.cancelAnimationFrame;
        r2 = r4._animationFrame;
        r2 = Reflect.apply(r3, r5, [r2]);
      }
      r3 = r4.__notifyAnimationEnd;
      r2 = {finished: false};
      r2 = Reflect.apply(r3, r4, [r2]);
      return r0;
    }, env);
  }

  // F19668 · start
  function make19668(env) {
    return H.capture(function start() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[1];
      r3 = r2.__startAnimationIfNative;
      r1 = r1[0];
      r1 = Reflect.apply(r3, r2, [r1]);
      if (!(r1)) {
        r1 = r2.onUpdate;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make311(void 0);
};
