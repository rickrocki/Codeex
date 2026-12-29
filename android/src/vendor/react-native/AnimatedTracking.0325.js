// Metro 325 · AnimatedTracking
module.exports = function(H) {
  // F326
  function make326(env) {
    return H.capture(function module325(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = H.derived(make5066(r4), r1); r3 = r1.prototype;
      r6 = "__makeNative";
      r5 = make5067(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getValue";
      r5 = make5068(r0);
      H.own(r3, r6, r5, false);
      r6 = "__attach";
      r5 = make5069(r4);
      H.own(r3, r6, r5, false);
      r6 = "__detach";
      r5 = make5070(r4);
      H.own(r3, r6, r5, false);
      r6 = "update";
      r5 = make5071(r0);
      H.own(r3, r6, r5, false);
      r6 = "__getNativeConfig";
      r5 = make5072(r4);
      H.own(r3, r6, r5, false);
      r4[2] = r1;
      r4[1] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5066 · AnimatedTracking
  function make5066(env) {
    return H.capture(function AnimatedTracking(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      const get_target = new.target;
      const value = env[2];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg6], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4._value = arg1;
      value4._parent = arg2;
      value4._animationClass = arg3;
      value4._animationConfig = arg4;
      const value5 = env[0];
      const get_default = value5.default;
      const get_shouldUseNativeDriver = get_default.shouldUseNativeDriver;
      const value6 = Reflect.apply(get_shouldUseNativeDriver, get_default, [arg4]);
      value4._useNativeDriver = value6;
      value4._callback = arg5;
      const get___attach = value4.__attach;
      Reflect.apply(get___attach, value4, []);
      return value4;
    }, env);
  }

  // F5067 · __makeNative
  function make5067(env) {
    return H.capture(function __makeNative(arg1) {
      "use strict";
      this.__isNative = true;
      const get__parent = this._parent;
      const get___makeNative = get__parent.__makeNative;
      Reflect.apply(get___makeNative, get__parent, [arg1]);
      const value = env[1];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__makeNative", this);
      Reflect.apply(value3, this, [arg1]);
      const get__value = this._value;
      const get___makeNative2 = get__value.__makeNative;
      Reflect.apply(get___makeNative2, get__value, [arg1]);
      return void 0;
    }, env);
  }

  // F5068 · __getValue
  function make5068(env) {
    return H.capture(function __getValue() {
      "use strict";
      const get__parent = this._parent;
      const get___getValue = get__parent.__getValue;
      return Reflect.apply(get___getValue, get__parent, []);
    }, env);
  }

  // F5069 · __attach
  function make5069(env) {
    return H.capture(function __attach() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = this;
      r3 = r2._parent;
      r1 = r3.__addChild;
      r1 = Reflect.apply(r1, r3, [r2]);
      r1 = r2._useNativeDriver;
      if (r1) {
        r1 = r2._animationConfig;
        r3 = r1.platformConfig;
        r1 = r2.__makeNative;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r1 = env;
      r1 = r1[1];
      r1 = H.proto(r1);
      r1 = Reflect.get(r1, "__attach", r2);
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5070 · __detach
  function make5070(env) {
    return H.capture(function __detach() {
      "use strict";
      const get__parent = this._parent;
      const get___removeChild = get__parent.__removeChild;
      Reflect.apply(get___removeChild, get__parent, [this]);
      const value = env[1];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__detach", this);
      Reflect.apply(value3, this, []);
      return void 0;
    }, env);
  }

  // F5071 · update
  function make5071(env) {
    return H.capture(function update() {
      "use strict";
      const get__value = this._value;
      const get_animate = get__value.animate;
      const get__animationClass = this._animationClass;
      const value = {};
      const get__animationConfig = this._animationConfig;
      H.spread(value, get__animationConfig);
      const get__animationConfig2 = this._animationConfig;
      const get_toValue = get__animationConfig2.toValue;
      const get___getValue = get_toValue.__getValue;
      const value2 = Reflect.apply(get___getValue, get_toValue, []);
      H.own(value, "toValue", value2);
      const value3 = Reflect.construct(get__animationClass, [value]);
      const get__callback = this._callback;
      const value4 = H.isObject(value3) ? value3 : void 0;
      Reflect.apply(get_animate, get__value, [value4, get__callback]);
      return void 0;
    }, env);
  }

  // F5072 · __getNativeConfig
  function make5072(env) {
    return H.capture(function __getNativeConfig() {
      "use strict";
      const get__animationClass = this._animationClass;
      const value = {};
      const get__animationConfig = this._animationConfig;
      H.spread(value, get__animationConfig);
      H.own(value, "toValue", void 0);
      const value2 = Reflect.construct(get__animationClass, [value]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      const get___getNativeAnimationConfig = value3.__getNativeAnimationConfig;
      const value4 = Reflect.apply(get___getNativeAnimationConfig, value3, []);
      const value5 = {type: "tracking", animationId: null, animationConfig: null, toValue: null, value: null, debugID: null};
      const value6 = env[0];
      const get_default = value6.default;
      const get_generateNewAnimationId = get_default.generateNewAnimationId;
      const value7 = Reflect.apply(get_generateNewAnimationId, get_default, []);
      value5.animationId = value7;
      value5.animationConfig = value4;
      const get__parent = this._parent;
      const get___getNativeTag = get__parent.__getNativeTag;
      const value8 = Reflect.apply(get___getNativeTag, get__parent, []);
      value5.toValue = value8;
      const get__value = this._value;
      const get___getNativeTag2 = get__value.__getNativeTag;
      const value9 = Reflect.apply(get___getNativeTag2, get__value, []);
      value5.value = value9;
      const get___getDebugID = this.__getDebugID;
      const value10 = Reflect.apply(get___getDebugID, this, []);
      value5.debugID = value10;
      return value5;
    }, env);
  }

  return make326(void 0);
};
