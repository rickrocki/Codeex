// Metro 304 · AnimatedValue
module.exports = function(H) {
  // F305
  function make305(env) {
    return H.capture(function module304(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r7 = metroRequire;
      r2 = exports;
      r1 = dependencies;
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r6 = r8.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r8, [r2, r5, r3]);
      r0 = void 0;
      r2.default = r0;
      r3 = make4912(r0);
      r2.flushValue = r3;
      r3 = r1[0];
      r6 = Reflect.apply(r7, r0, [r3]);
      r5 = r6.default;
      r3 = r1[1];
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = Reflect.apply(r5, r6, [r3]);
      r5 = r1[2];
      r8 = Reflect.apply(r7, r0, [r5]);
      r6 = r8.default;
      r5 = r1[3];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = Reflect.apply(r6, r8, [r5]);
      r4[0] = r5;
      r5 = r1[0];
      r8 = Reflect.apply(r7, r0, [r5]);
      r6 = r8.default;
      r5 = r1[4];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = Reflect.apply(r6, r8, [r5]);
      r4[1] = r5;
      r5 = r1[0];
      r6 = Reflect.apply(r7, r0, [r5]);
      r5 = r6.default;
      r1 = r1[5];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r3 = r3.default;
      r3 = r3.API;
      r4[2] = r3;
      r1 = r1.default;
      r1 = H.derived(make4913(r4), r1); r3 = r1.prototype;
      r6 = "__detach";
      r5 = make4914(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getValue";
      r5 = make4915(r0);
      H.own(r3, r6, r5, false);
      r6 = "addListener";
      r5 = make4916(r4);
      H.own(r3, r6, r5, false);
      r6 = "setValue";
      r5 = make4917(r4);
      H.own(r3, r6, r5, false);
      r6 = "setOffset";
      r5 = make4918(r4);
      H.own(r3, r6, r5, false);
      r6 = "flattenOffset";
      r5 = make4919(r4);
      H.own(r3, r6, r5, false);
      r6 = "extractOffset";
      r5 = make4920(r4);
      H.own(r3, r6, r5, false);
      r6 = "stopAnimation";
      r5 = make4921(r4);
      H.own(r3, r6, r5, false);
      r6 = "resetAnimation";
      r5 = make4922(r4);
      H.own(r3, r6, r5, false);
      r6 = "__onAnimatedValueUpdateReceived";
      r5 = make4923(r0);
      H.own(r3, r6, r5, false);
      r6 = "interpolate";
      r5 = make4924(r4);
      H.own(r3, r6, r5, false);
      r6 = "animate";
      r5 = make4925(r4);
      H.own(r3, r6, r5, false);
      r6 = "stopTracking";
      r5 = make4926(r0);
      H.own(r3, r6, r5, false);
      r6 = "track";
      r5 = make4927(r0);
      H.own(r3, r6, r5, false);
      r6 = "_updateValue";
      r5 = make4928(r0);
      H.own(r3, r6, r5, false);
      r6 = "__getNativeConfig";
      r5 = make4929(r0);
      H.own(r3, r6, r5, false);
      r4[4] = r1;
      r4[3] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4912 · flushValue
  function make4912(env) {
    return H.capture(function flushValue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = H.scope(env);
      r2 = arg1;
      r5 = make19648(r1);
      r1[1] = r5;
      r3 = globalThis;
      r3 = H.globalValue("Set");
      r4 = void 0;
      r7 = r4;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r4;
      r1[0] = r3;
      r1 = r2.update;
      if (!(typeof r1 === "function")) {
        r1 = r2.__getChildren;
        r4 = Reflect.apply(r1, r2, []);
        r1 = r4.forEach;
        r1 = Reflect.apply(r1, r4, [r5]);
      } else {
        r1 = r3.add;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r2 = r3.forEach;
      r0 = void 0;
      r1 = make19649(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F4913 · AnimatedValue
  function make4913(env) {
    return H.capture(function AnimatedValue(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r5 = arg1;
      r3 = arg2;
      r7 = new.target;
      r2 = r4[4];
      r2 = H.proto(r2);
      r6 = void 0;
      r9 = r6;
      r8 = r3;
      r2 = Reflect.construct(r2, [r8], r7);
      r2 = H.isObject(r2) ? r2 : r6;
      r6 = H.EMPTY;
      if (r6 !== H.EMPTY) H.invalid('Repeated super call');
      r1 = true;
      H.own(r2, "__isNativeValueNode", r1);
      if (!(!(typeof r5 === "number"))) {
        r2._value = r5;
        r2._startingValue = r5;
        r0 = 0;
        r2._offset = r0;
        r5 = r4[0];
        r4 = r5.animatedDeferStartOfTimingAnimations;
        r4 = Reflect.apply(r4, r5, []);
        r2.__deferAnimationStart = r4;
        r1 = null;
        r2._animation = r1;
        if (r3) {
          r3 = r3.useNativeDriver;
          if (r3) {
            r3 = r2.__makeNative;
            r3 = Reflect.apply(r3, r2, []);
          }
        }
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r8 = "AnimatedValue: Attempting to set value to undefined";
      r9 = r3;
      r2 = Reflect.construct(r4, [r8]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F4914 · __detach
  function make4914(env) {
    return H.capture(function __detach() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = this;
      r1 = env;
      r3 = H.scope(null);
      r3[0] = r2;
      r4 = r2.__isNative;
      if (r4) {
        r6 = r1[2];
        r5 = r6.getValue;
        r4 = r2.__getNativeTag;
        r4 = Reflect.apply(r4, r2, []);
        r3 = make19650(r3);
        r3 = Reflect.apply(r5, r6, [r4, r3]);
      }
      r3 = r2.stopAnimation;
      r3 = Reflect.apply(r3, r2, []);
      r1 = r1[3];
      r1 = H.proto(r1);
      r1 = Reflect.get(r1, "__detach", r2);
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4915 · __getValue
  function make4915(env) {
    return H.capture(function __getValue() {
      "use strict";
      const get__value = this._value;
      const get__offset = this._offset;
      return get__value + get__offset;
    }, env);
  }

  // F4916 · addListener
  function make4916(env) {
    return H.capture(function addListener(arg1) {
      "use strict";
      const value = env[3];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "addListener", this);
      return Reflect.apply(value3, this, [arg1]);
    }, env);
  }

  // F4917 · setValue
  function make4917(env) {
    return H.capture(function setValue(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = this;
      r1 = r6._animation;
      if (r1) {
        r2 = r6._animation;
        r1 = r2.stop;
        r1 = Reflect.apply(r1, r2, []);
        r0 = null;
        r6._animation = r0;
      }
      r5 = arg1;
      r1 = r6._updateValue;
      r2 = r6.__isNative;
      r0 = !r2;
      r1 = Reflect.apply(r1, r6, [r5, r0]);
      r1 = r6.__isNative;
      if (r1) {
        r1 = env;
        r2 = r6.__getNativeTag;
        r3 = Reflect.apply(r2, r6, []);
        r2 = r3.toString;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r1[2];
        r1 = r2.setWaitingForIdentifier;
        r1 = Reflect.apply(r1, r2, [r3]);
        r4 = r2.setAnimatedNodeValue;
        r1 = r6.__getNativeTag;
        r1 = Reflect.apply(r1, r6, []);
        r1 = Reflect.apply(r4, r2, [r1, r5]);
        r1 = r2.unsetWaitingForIdentifier;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4918 · setOffset
  function make4918(env) {
    return H.capture(function setOffset(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = this;
      r4 = arg1;
      r5._offset = r4;
      r1 = r5.__isNative;
      if (r1) {
        r1 = env;
        r3 = r1[2];
        r2 = r3.setAnimatedNodeOffset;
        r1 = r5.__getNativeTag;
        r1 = Reflect.apply(r1, r5, []);
        r1 = Reflect.apply(r2, r3, [r1, r4]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4919 · flattenOffset
  function make4919(env) {
    return H.capture(function flattenOffset() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = this;
      r3 = r5._value;
      r2 = r5._offset;
      r2 = r3 + r2;
      r5._value = r2;
      r0 = 0;
      r5._offset = r0;
      r2 = r5.__isNative;
      if (r2) {
        r2 = env;
        r4 = r2[2];
        r3 = r4.flattenAnimatedNodeOffset;
        r2 = r5.__getNativeTag;
        r2 = Reflect.apply(r2, r5, []);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4920 · extractOffset
  function make4920(env) {
    return H.capture(function extractOffset() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = this;
      r3 = r6._offset;
      r2 = r6._value;
      r2 = r3 + r2;
      r6._offset = r2;
      r0 = 0;
      r6._value = r0;
      r2 = r6.__isNative;
      if (r2) {
        r2 = env;
        r3 = r6.__getNativeTag;
        r4 = Reflect.apply(r3, r6, []);
        r3 = r4.toString;
        r4 = Reflect.apply(r3, r4, []);
        r3 = r2[2];
        r2 = r3.setWaitingForIdentifier;
        r2 = Reflect.apply(r2, r3, [r4]);
        r5 = r3.extractAnimatedNodeOffset;
        r2 = r6.__getNativeTag;
        r2 = Reflect.apply(r2, r6, []);
        r2 = Reflect.apply(r5, r3, [r2]);
        r2 = r3.unsetWaitingForIdentifier;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4921 · stopAnimation
  function make4921(env) {
    return H.capture(function stopAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = this;
      r1 = r5.stopTracking;
      r1 = Reflect.apply(r1, r5, []);
      r1 = r5._animation;
      if (r1) {
        r2 = r5._animation;
        r1 = r2.stop;
        r1 = Reflect.apply(r1, r2, []);
      }
      r4 = arg1;
      r0 = null;
      r5._animation = r0;
      if (r4) {
        r1 = r5.__isNative;
        if (!(r1)) {
          r1 = r5.__getValue;
          r1 = Reflect.apply(r1, r5, []);
          r0 = void 0;
          r1 = Reflect.apply(r4, r0, [r1]);
        } else {
          r1 = env;
          r3 = r1[2];
          r2 = r3.getValue;
          r1 = r5.__getNativeTag;
          r1 = Reflect.apply(r1, r5, []);
          r1 = Reflect.apply(r2, r3, [r1, r4]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4922 · resetAnimation
  function make4922(env) {
    return H.capture(function resetAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = this;
      r3 = r1.stopAnimation;
      r2 = arg1;
      r2 = Reflect.apply(r3, r1, [r2]);
      r2 = r1._startingValue;
      r1._value = r2;
      r2 = r1.__isNative;
      if (r2) {
        r2 = env;
        r4 = r2[2];
        r3 = r4.setAnimatedNodeValue;
        r2 = r1.__getNativeTag;
        r2 = Reflect.apply(r2, r1, []);
        r1 = r1._startingValue;
        r1 = Reflect.apply(r3, r4, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4923 · __onAnimatedValueUpdateReceived
  function make4923(env) {
    return H.capture(function __onAnimatedValueUpdateReceived(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = this;
      r1 = arg2;
      r4 = r2._updateValue;
      r0 = false;
      r3 = arg1;
      r3 = Reflect.apply(r4, r2, [r3, r0]);
      r0 = null;
      if (!(r1 == r0)) {
        r2._offset = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4924 · interpolate
  function make4924(env) {
    return H.capture(function interpolate(arg1) {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = Reflect.construct(get_default, [this, arg1]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F4925 · animate
  function make4925(env) {
    return H.capture(function animate(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = this;
      r1 = H.scope(env);
      r1[1] = r7;
      r2 = arg2;
      r1[0] = r2;
      r6 = r7._animation;
      r2 = r7._animation;
      if (r2) {
        r3 = r7._animation;
        r2 = r3.stop;
        r2 = Reflect.apply(r2, r3, []);
      }
      r5 = arg1;
      r7._animation = r5;
      r4 = r5.start;
      r12 = r7._value;
      r10 = make19652(r1);
      r11 = make19651(r1);
      r13 = r5;
      r9 = r6;
      r8 = r7;
      r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9, r8]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4926 · stopTracking
  function make4926(env) {
    return H.capture(function stopTracking() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = this;
      r2 = r1._tracking;
      if (r2) {
        r3 = r1._tracking;
        r2 = r3.__detach;
        r2 = Reflect.apply(r2, r3, []);
      }
      r0 = null;
      r1._tracking = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4927 · track
  function make4927(env) {
    return H.capture(function track(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = this;
      r2 = r1.stopTracking;
      r2 = Reflect.apply(r2, r1, []);
      r2 = arg1;
      r1._tracking = r2;
      r2 = r1._tracking;
      if (r2) {
        r2 = r1._tracking;
        r1 = r2.update;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4928 · _updateValue
  function make4928(env) {
    return H.capture(function _updateValue(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r0 = void 0;
      if (!(r2 === r0)) {
        r3 = this;
        r1 = arg2;
        r3._value = r2;
        if (r1) {
          r1 = H.scope(env);
          r5 = make19648(r1);
          r1[1] = r5;
          r2 = globalThis;
          r2 = H.globalValue("Set");
          r4 = void 0;
          r7 = r4;
          r2 = Reflect.construct(r2, []);
          r4 = H.isObject(r2) ? r2 : r4;
          r1[0] = r4;
          r1 = r3.update;
          if (!(typeof r1 === "function")) {
            r1 = r3.__getChildren;
            r2 = Reflect.apply(r1, r3, []);
            r1 = r2.forEach;
            r1 = Reflect.apply(r1, r2, [r5]);
          } else {
            r1 = r4.add;
            r1 = Reflect.apply(r1, r4, [r3]);
          }
          r2 = r4.forEach;
          r1 = make19649(r0);
          r1 = Reflect.apply(r2, r4, [r1]);
        }
        r2 = r3.__callListeners;
        r1 = r3.__getValue;
        r1 = Reflect.apply(r1, r3, []);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r6 = "AnimatedValue: Attempting to set value to undefined";
      r7 = r2;
      r1 = Reflect.construct(r3, [r6]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4929 · __getNativeConfig
  function make4929(env) {
    return H.capture(function __getNativeConfig() {
      "use strict";
      const value = {type: "value", value: null, offset: null, debugID: null};
      const get__value = this._value;
      value.value = get__value;
      const get__offset = this._offset;
      value.offset = get__offset;
      const get___getDebugID = this.__getDebugID;
      const value2 = Reflect.apply(get___getDebugID, this, []);
      value.debugID = value2;
      return value;
    }, env);
  }

  // F19648 · findAnimatedStyles
  function make19648(env) {
    return H.capture(function findAnimatedStyles(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arg1;
      r2 = r3.update;
      if (!(typeof r2 === "function")) {
        r2 = r3.__getChildren;
        r5 = Reflect.apply(r2, r3, []);
        r4 = r5.forEach;
        r2 = r1[1];
        r2 = Reflect.apply(r4, r5, [r2]);
      } else {
        r2 = r1[0];
        r1 = r2.add;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19649
  function make19649(env) {
    return H.capture(function fn19649(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r2 = r3.update;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F19650
  function make19650(env) {
    return H.capture(function fn19650(arg1) {
      "use strict";
      const value = env[0];
      const get__offset = value._offset;
      const value2 = arg1 - get__offset;
      value._value = value2;
      return void 0;
    }, env);
  }

  // F19651
  function make19651(env) {
    return H.capture(function fn19651(arg1) {
      "use strict";
      const value = env[1];
      const get__updateValue = value._updateValue;
      Reflect.apply(get__updateValue, value, [arg1, true]);
      return void 0;
    }, env);
  }

  // F19652
  function make19652(env) {
    return H.capture(function fn19652(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[1];
      r1 = null;
      r3._animation = r1;
      r4 = r2[0];
      if (r4) {
        r2 = arg1;
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
      }
      r2 = r3._animation;
      if (!(!(r2 == r1))) {
        r2 = env.p;
        r4 = r2[0];
        r2 = r4.animatedDeferStartOfTimingAnimations;
        r2 = Reflect.apply(r2, r4, []);
        r3.__deferAnimationStart = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make305(void 0);
};
