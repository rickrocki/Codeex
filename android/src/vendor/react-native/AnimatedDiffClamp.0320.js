// Metro 320 · AnimatedDiffClamp
module.exports = function(H) {
  // F321
  function make321(env) {
    return H.capture(function module320(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r6 = metroRequire;
      r2 = exports;
      r1 = dependencies;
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
      r4[0] = r3;
      r3 = r1[0];
      r5 = Reflect.apply(r6, r0, [r3]);
      r3 = r5.default;
      r1 = r1[2];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r3, r5, [r1]);
      r1 = r1.default;
      r1 = H.derived(make5031(r4), r1); r3 = r1.prototype;
      r6 = "__makeNative";
      r5 = make5032(r4);
      H.own(r3, r6, r5, false);
      r6 = "interpolate";
      r5 = make5033(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getValue";
      r5 = make5034(r0);
      H.own(r3, r6, r5, false);
      r6 = "__attach";
      r5 = make5035(r4);
      H.own(r3, r6, r5, false);
      r6 = "__detach";
      r5 = make5036(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getNativeConfig";
      r5 = make5037(r0);
      H.own(r3, r6, r5, false);
      r4[2] = r1;
      r4[1] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5031 · AnimatedDiffClamp
  function make5031(env) {
    return H.capture(function AnimatedDiffClamp(arg1, arg2, arg3, arg4) {
      "use strict";
      const get_target = new.target;
      const value = env[2];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg4], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      H.own(value4, "__isNativeValueNode", true);
      value4._a = arg1;
      value4._min = arg2;
      value4._max = arg3;
      const get__a = value4._a;
      const get___getValue = get__a.__getValue;
      const value5 = Reflect.apply(get___getValue, get__a, []);
      value4._lastValue = value5;
      value4._value = value5;
      return value4;
    }, env);
  }

  // F5032 · __makeNative
  function make5032(env) {
    return H.capture(function __makeNative(arg1) {
      "use strict";
      const get__a = this._a;
      const get___makeNative = get__a.__makeNative;
      Reflect.apply(get___makeNative, get__a, [arg1]);
      const value = env[1];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__makeNative", this);
      Reflect.apply(value3, this, [arg1]);
      return void 0;
    }, env);
  }

  // F5033 · interpolate
  function make5033(env) {
    return H.capture(function interpolate(arg1) {
      "use strict";
      const value = env[0];
      const get_default = value.default;
      const value2 = Reflect.construct(get_default, [this, arg1]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F5034 · __getValue
  function make5034(env) {
    return H.capture(function __getValue() {
      "use strict";
      const get__a = this._a;
      const get___getValue = get__a.__getValue;
      const value = Reflect.apply(get___getValue, get__a, []);
      const get__lastValue = this._lastValue;
      const value2 = value - get__lastValue;
      this._lastValue = value;
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const get__value = this._value;
      const value3 = get__value + value2;
      const get__min = this._min;
      const value4 = Reflect.apply(get_max, global_Math2, [value3, get__min]);
      const get__max = this._max;
      const value5 = Reflect.apply(get_min, global_Math, [value4, get__max]);
      this._value = value5;
      return this._value;
    }, env);
  }

  // F5035 · __attach
  function make5035(env) {
    return H.capture(function __attach() {
      "use strict";
      const get__a = this._a;
      const get___addChild = get__a.__addChild;
      Reflect.apply(get___addChild, get__a, [this]);
      const value = env[1];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__attach", this);
      Reflect.apply(value3, this, []);
      return void 0;
    }, env);
  }

  // F5036 · __detach
  function make5036(env) {
    return H.capture(function __detach() {
      "use strict";
      const get__a = this._a;
      const get___removeChild = get__a.__removeChild;
      Reflect.apply(get___removeChild, get__a, [this]);
      const value = env[1];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__detach", this);
      Reflect.apply(value3, this, []);
      return void 0;
    }, env);
  }

  // F5037 · __getNativeConfig
  function make5037(env) {
    return H.capture(function __getNativeConfig() {
      "use strict";
      const value = {type: "diffclamp", input: null, min: null, max: null, debugID: null};
      const get__a = this._a;
      const get___getNativeTag = get__a.__getNativeTag;
      const value2 = Reflect.apply(get___getNativeTag, get__a, []);
      value.input = value2;
      const get__min = this._min;
      value.min = get__min;
      const get__max = this._max;
      value.max = get__max;
      const get___getDebugID = this.__getDebugID;
      const value3 = Reflect.apply(get___getDebugID, this, []);
      value.debugID = value3;
      return value;
    }, env);
  }

  return make321(void 0);
};
