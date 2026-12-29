// Metro 295 · DecayAnimation
module.exports = function(H) {
  // F296
  function make296(env) {
    return H.capture(function module295(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r5 = Reflect.apply(r6, r0, [r3]);
      r3 = r5.default;
      r1 = r1[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r3, r5, [r1]);
      r1 = r1.default;
      r1 = H.derived(make4815(r4), r1); r3 = r1.prototype;
      r6 = "__getNativeAnimationConfig";
      r5 = make4816(r0);
      H.own(r3, r6, r5, false);
      r6 = "start";
      r5 = make4817(r4);
      H.own(r3, r6, r5, false);
      r6 = "onUpdate";
      r5 = make4818(r4);
      H.own(r3, r6, r5, false);
      r6 = "stop";
      r5 = make4819(r4);
      H.own(r3, r6, r5, false);
      r4[4] = r1;
      r4[3] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4815 · DecayAnimation
  function make4815(env) {
    return H.capture(function DecayAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r4 = new.target;
      r2 = env;
      r2 = r2[4];
      r2 = H.proto(r2);
      r5 = void 0;
      r7 = r5;
      r6 = r3;
      r2 = Reflect.construct(r2, [r6], r4);
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r4 = r3.deceleration;
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = 0.998;
      }
      r2 = H.isObject(r2) ? r2 : r5;
      r2._deceleration = r4;
      r4 = r3.velocity;
      r2._velocity = r4;
      r3 = r3.platformConfig;
      r2._platformConfig = r3;
      return r2;
    }, env);
  }

  // F4816 · __getNativeAnimationConfig
  function make4816(env) {
    return H.capture(function __getNativeAnimationConfig() {
      "use strict";
      const value = {type: "decay", deceleration: null, velocity: null, iterations: null, platformConfig: null, debugID: null};
      const get__deceleration = this._deceleration;
      value.deceleration = get__deceleration;
      const get__velocity = this._velocity;
      value.velocity = get__velocity;
      const get___iterations = this.__iterations;
      value.iterations = get___iterations;
      const get__platformConfig = this._platformConfig;
      value.platformConfig = get__platformConfig;
      const get___getDebugID = this.__getDebugID;
      const value2 = Reflect.apply(get___getDebugID, this, []);
      value.debugID = value2;
      return value;
    }, env);
  }

  // F4817 · start
  function make4817(env) {
    return H.capture(function start(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = this;
      r3 = env;
      r1 = H.scope(null);
      r1[0] = r2;
      r6 = arg1;
      r5 = arg2;
      r4 = arg5;
      r7 = r3[3];
      r7 = H.proto(r7);
      r9 = Reflect.get(r7, "start", r2);
      r11 = arg4;
      r12 = arg3;
      r15 = r2;
      r14 = r6;
      r13 = r5;
      r10 = r4;
      r7 = Reflect.apply(r9, r15, [r14, r13, r12, r11, r10]);
      r2._lastValue = r6;
      r2._fromValue = r6;
      r2._onUpdate = r5;
      r5 = r3[1];
      r3 = r3[2];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.getCurrentAnimationTime;
      r3 = Reflect.apply(r3, r0, []);
      r2._startTime = r3;
      r3 = r2.__startAnimationIfNative;
      r3 = Reflect.apply(r3, r2, [r4]);
      if (!(r3)) {
        r3 = globalThis;
        r3 = H.globalValue("requestAnimationFrame");
        r1 = make19627(r1);
        r1 = Reflect.apply(r3, r0, [r1]);
        r2._animationFrame = r1;
      }
      return r0;
    }, env);
  }

  // F4818 · onUpdate
  function make4818(env) {
    return H.capture(function onUpdate() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = this;
      r4 = env;
      r5 = r4[1];
      r4 = r4[2];
      r4 = r4[2];
      r3 = void 0;
      r4 = Reflect.apply(r5, r3, [r4]);
      r4 = r4.getCurrentAnimationTime;
      r10 = Reflect.apply(r4, r3, []);
      r5 = r6._fromValue;
      r4 = r6._velocity;
      r7 = r6._deceleration;
      r0 = 1;
      r2 = r0 - r7;
      r2 = r4 / r2;
      r4 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.exp;
      r9 = r6._deceleration;
      r1 = r0 - r9;
      r9 = r6._startTime;
      r9 = r10 - r9;
      r1 = -r1;
      r1 = r1 * r9;
      r7 = Reflect.apply(r7, r8, [r1]);
      r0 = r0 - r7;
      r0 = r2 * r0;
      r5 = r5 + r0;
      r7 = r6._onUpdate;
      r7 = Reflect.apply(r7, r6, [r5]);
      r8 = H.globalValue("Math");
      r7 = r8.abs;
      r9 = r6._lastValue;
      r0 = r9 - r5;
      r7 = Reflect.apply(r7, r8, [r0]);
      r0 = 0.1;
      if (!(r7 < r0)) {
        r6._lastValue = r5;
        r5 = r6.__active;
        if (r5) {
          r5 = H.globalValue("requestAnimationFrame");
          r7 = r6.onUpdate;
          r4 = r7.bind;
          r4 = Reflect.apply(r4, r7, [r6]);
          r4 = Reflect.apply(r5, r3, [r4]);
          r6._animationFrame = r4;
        }
        return r3;
      }
      r5 = r6.__notifyAnimationEnd;
      r4 = {finished: true};
      r4 = Reflect.apply(r5, r6, [r4]);
      return r3;
    }, env);
  }

  // F4819 · stop
  function make4819(env) {
    return H.capture(function stop() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = this;
      r1 = env;
      r2 = r1[3];
      r2 = H.proto(r2);
      r2 = Reflect.get(r2, "stop", r3);
      r2 = Reflect.apply(r2, r3, []);
      r2 = r3._animationFrame;
      r0 = null;
      if (!(r2 == r0)) {
        r4 = r1[0];
        r2 = r4.cancelAnimationFrame;
        r1 = r3._animationFrame;
        r1 = Reflect.apply(r2, r4, [r1]);
      }
      r2 = r3.__notifyAnimationEnd;
      r1 = {finished: false};
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19627
  function make19627(env) {
    return H.capture(function fn19627() {
      "use strict";
      const value = env[0];
      const get_onUpdate = value.onUpdate;
      return Reflect.apply(get_onUpdate, value, []);
    }, env);
  }

  return make296(void 0);
};
