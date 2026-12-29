// Metro 313 · TimingAnimation
module.exports = function(H) {
  // F314
  function make314(env) {
    return H.capture(function module313(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r1 = global;
      r4[0] = r1;
      r6 = metroRequire;
      r4[1] = r6;
      r2 = exports;
      r1 = dependencies;
      r4[2] = r1;
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r7, r8, [r2, r5, r3]);
      r0 = void 0;
      r2.default = r0;
      r3 = r1[0];
      r7 = Reflect.apply(r6, r0, [r3]);
      r5 = r7.default;
      r3 = r1[1];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r5, r7, [r3]);
      r4[3] = r3;
      r3 = r1[2];
      r7 = Reflect.apply(r6, r0, [r3]);
      r5 = r7.default;
      r3 = r1[3];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r5, r7, [r3]);
      r3 = r1[2];
      r5 = Reflect.apply(r6, r0, [r3]);
      r3 = r5.default;
      r1 = r1[4];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r3, r5, [r1]);
      r1 = r1.default;
      r1 = H.derived(make5002(r4), r1); r3 = r1.prototype;
      r6 = "__getNativeAnimationConfig";
      r5 = make5003(r0);
      H.own(r3, r6, r5, false);
      r6 = "start";
      r5 = make5004(r4);
      H.own(r3, r6, r5, false);
      r6 = "onUpdate";
      r5 = make5005(r4);
      H.own(r3, r6, r5, false);
      r6 = "stop";
      r5 = make5006(r4);
      H.own(r3, r6, r5, false);
      r4[6] = r1;
      r4[5] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5002 · TimingAnimation
  function make5002(env) {
    return H.capture(function TimingAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = env;
      r4 = arg1;
      r6 = new.target;
      r3 = r8[6];
      r3 = H.proto(r3);
      r5 = void 0;
      r12 = r5;
      r11 = r4;
      r3 = Reflect.construct(r3, [r11], r6);
      r3 = H.isObject(r3) ? r3 : r5;
      r5 = H.EMPTY;
      if (r5 !== H.EMPTY) H.invalid('Repeated super call');
      r5 = r4.toValue;
      r3._toValue = r5;
      r5 = r4.easing;
      r2 = null;
      if (!(!(r5 == r2))) {
        r6 = r8[4];
        if (!(r6)) {
          r9 = r8[1];
          r7 = r8[2];
          r7 = r7[5];
          r1 = void 0;
          r7 = Reflect.apply(r9, r1, [r7]);
          r10 = r7.default;
          r9 = r10.inOut;
          r7 = r10.ease;
          r7 = Reflect.apply(r9, r10, [r7]);
          r8[4] = r7;
          r6 = r7;
        }
        r5 = r6;
      }
      r3._easing = r5;
      r5 = r4.duration;
      if (!(!(r5 == r2))) {
        r5 = 500;
      }
      r3._duration = r5;
      r5 = r4.delay;
      if (!(!(r5 == r2))) {
        r5 = 0;
      }
      r3._delay = r5;
      r4 = r4.platformConfig;
      r3._platformConfig = r4;
      r2 = false;
      r3._deferredStart = r2;
      return r3;
    }, env);
  }

  // F5003 · __getNativeAnimationConfig
  function make5003(env) {
    return H.capture(function __getNativeAnimationConfig() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r6 = [];
            r4 = globalThis;
            r7 = H.globalValue("Math");
            r4 = r7.round;
            r8 = r5._duration;
            r2 = 16.666666666666668;
            r2 = r8 / r2;
            r4 = Reflect.apply(r4, r7, [r2]);
            r0 = 0;
            r3 = r0 < r4;
            r2 = 1;
            if (!r3) { block = 90; continue; }
          case 57:
            r8 = r6.push;
            r7 = r5._easing;
            r1 = r0 / r4;
            r7 = Reflect.apply(r7, r5, [r1]);
            r7 = Reflect.apply(r8, r6, [r7]);
            r0 = r0 + r2;
            if (r0 < r4) { block = 57; continue; }
          case 90:
            r7 = r6.push;
            r4 = r5._easing;
            r4 = Reflect.apply(r4, r5, [r2]);
            r4 = Reflect.apply(r7, r6, [r4]);
            r4 = {type: "frames", frames: null, toValue: null, iterations: null, platformConfig: null, debugID: null, deferredStart: null};
            r4.frames = r6;
            r6 = r5._toValue;
            r4.toValue = r6;
            r6 = r5.__iterations;
            r4.iterations = r6;
            r6 = r5._platformConfig;
            r4.platformConfig = r6;
            r6 = r5.__getDebugID;
            r6 = Reflect.apply(r6, r5, []);
            r4.debugID = r6;
            r5 = r5._deferredStart;
            r4.deferredStart = r5;
            return r4;
        }
      }
    }, env);
  }

  // F5004 · start
  function make5004(env) {
    return H.capture(function start(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r4 = env;
            r2 = H.scope(env);
            r2[1] = r3;
            r7 = arg1;
            r6 = arg2;
            r5 = arg5;
            r2[0] = r5;
            r8 = r4[5];
            r8 = H.proto(r8);
            r10 = Reflect.get(r8, "start", r3);
            r12 = arg4;
            r13 = arg3;
            r16 = r3;
            r15 = r7;
            r14 = r6;
            r11 = r5;
            r8 = Reflect.apply(r10, r16, [r15, r14, r13, r12, r11]);
            r3._fromValue = r7;
            r3._onUpdate = r6;
            r7 = r4[3];
            r6 = r7.animatedDeferStartOfTimingAnimations;
            r6 = Reflect.apply(r6, r7, []);
            if (!r6) { block = 113; continue; }
            r6 = r5.__deferAnimationStart;
            r3._deferredStart = r6;
            r1 = false;
            r5.__deferAnimationStart = r1;
          case 113:
            r6 = r3._delay;
            if (r6) { block = 252; continue; }
            r6 = r4[1];
            r4 = r4[2];
            r4 = r4[6];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.getCurrentAnimationTime;
            r4 = Reflect.apply(r4, r1, []);
            r3._startTime = r4;
            r4 = r3.__startAnimationIfNative;
            r4 = Reflect.apply(r4, r3, [r5]);
            if (r4) { block = 285; continue; }
            r4 = r3._duration;
            r0 = 0;
            if (r4 === r0) { block = 212; continue; }
            r4 = globalThis;
            r5 = H.globalValue("requestAnimationFrame");
            r4 = make30515(r2);
            r4 = Reflect.apply(r5, r1, [r4]);
            r3._animationFrame = r4;
            block = 285; continue;
          case 212:
            r5 = r3._onUpdate;
            r4 = r3._toValue;
            r4 = Reflect.apply(r5, r3, [r4]);
            r5 = r3.__notifyAnimationEnd;
            r4 = {finished: true};
            r4 = Reflect.apply(r5, r3, [r4]);
            block = 285; continue;
          case 252:
            r5 = make19670(r2);
            r2 = globalThis;
            r4 = H.globalValue("setTimeout");
            r2 = r3._delay;
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r5, r2]);
            r3._timeout = r2;
          case 285:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F5005 · onUpdate
  function make5005(env) {
    return H.capture(function onUpdate() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = this;
      r2 = env;
      r3 = r2[1];
      r2 = r2[2];
      r2 = r2[6];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r2 = r2.getCurrentAnimationTime;
      r7 = Reflect.apply(r2, r1, []);
      r3 = r4._startTime;
      r2 = r4._duration;
      r2 = r3 + r2;
      if (!(r7 >= r2)) {
        r3 = r4._onUpdate;
        r5 = r4._fromValue;
        r6 = r4._easing;
        r2 = r4._startTime;
        r7 = r7 - r2;
        r2 = r4._duration;
        r2 = r7 / r2;
        r6 = Reflect.apply(r6, r4, [r2]);
        r7 = r4._toValue;
        r2 = r4._fromValue;
        r2 = r7 - r2;
        r2 = r6 * r2;
        r2 = r5 + r2;
        r2 = Reflect.apply(r3, r4, [r2]);
        r2 = r4.__active;
        if (r2) {
          r2 = globalThis;
          r3 = H.globalValue("requestAnimationFrame");
          r5 = r4.onUpdate;
          r2 = r5.bind;
          r2 = Reflect.apply(r2, r5, [r4]);
          r2 = Reflect.apply(r3, r1, [r2]);
          r4._animationFrame = r2;
        }
        return r1;
      }
      r2 = r4._duration;
      r0 = 0;
      if (!(r2 === r0)) {
        r3 = r4._onUpdate;
        r5 = r4._fromValue;
        r2 = r4._easing;
        r0 = 1;
        r6 = Reflect.apply(r2, r4, [r0]);
        r7 = r4._toValue;
        r2 = r4._fromValue;
        r2 = r7 - r2;
        r2 = r6 * r2;
        r2 = r5 + r2;
        r2 = Reflect.apply(r3, r4, [r2]);
      } else {
        r3 = r4._onUpdate;
        r2 = r4._toValue;
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r3 = r4.__notifyAnimationEnd;
      r2 = {finished: true};
      r2 = Reflect.apply(r3, r4, [r2]);
      return r1;
    }, env);
  }

  // F5006 · stop
  function make5006(env) {
    return H.capture(function stop() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = this;
      r2 = env;
      r3 = r2[5];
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

  // F19670 · start
  function make19670(env) {
    return H.capture(function start() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[1];
      r3 = env.p;
      r5 = r3[1];
      r3 = r3[2];
      r3 = r3[6];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.getCurrentAnimationTime;
      r3 = Reflect.apply(r3, r1, []);
      r4._startTime = r3;
      r5 = r4.__startAnimationIfNative;
      r3 = r2[0];
      r3 = Reflect.apply(r5, r4, [r3]);
      if (!(r3)) {
        r3 = r4._duration;
        r0 = 0;
        if (!(r3 === r0)) {
          r3 = globalThis;
          r3 = H.globalValue("requestAnimationFrame");
          r2 = make30515(r2);
          r2 = Reflect.apply(r3, r1, [r2]);
          r4._animationFrame = r2;
        } else {
          r3 = r4._onUpdate;
          r2 = r4._toValue;
          r2 = Reflect.apply(r3, r4, [r2]);
          r3 = r4.__notifyAnimationEnd;
          r2 = {finished: true};
          r2 = Reflect.apply(r3, r4, [r2]);
        }
      }
      return r1;
    }, env);
  }

  // F30515
  function make30515(env) {
    return H.capture(function fn30515() {
      "use strict";
      const value = env[1];
      const get_onUpdate = value.onUpdate;
      return Reflect.apply(get_onUpdate, value, []);
    }, env);
  }

  return make314(void 0);
};
