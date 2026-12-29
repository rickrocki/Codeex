// Metro 323 · AnimatedMultiplication
module.exports = function(H) {
  // F324
  function make324(env) {
    return H.capture(function module323(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r7 = Reflect.apply(r6, r0, [r3]);
      r5 = r7.default;
      r3 = r1[2];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r5, r7, [r3]);
      r4[1] = r3;
      r3 = r1[0];
      r5 = Reflect.apply(r6, r0, [r3]);
      r3 = r5.default;
      r1 = r1[3];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r3, r5, [r1]);
      r1 = r1.default;
      r1 = H.derived(make5052(r4), r1); r3 = r1.prototype;
      r6 = "__makeNative";
      r5 = make5053(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getValue";
      r5 = make5054(r0);
      H.own(r3, r6, r5, false);
      r6 = "interpolate";
      r5 = make5055(r4);
      H.own(r3, r6, r5, false);
      r6 = "__attach";
      r5 = make5056(r4);
      H.own(r3, r6, r5, false);
      r6 = "__detach";
      r5 = make5057(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getNativeConfig";
      r5 = make5058(r0);
      H.own(r3, r6, r5, false);
      r4[3] = r1;
      r4[2] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5052 · AnimatedMultiplication
  function make5052(env) {
    return H.capture(function AnimatedMultiplication(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r6 = arg1;
      r5 = new.target;
      r1 = r3[3];
      r4 = H.proto(r1);
      r2 = void 0;
      r7 = arg3;
      r8 = r2;
      r1 = Reflect.construct(r4, [r7], r5);
      r1 = H.isObject(r1) ? r1 : r2;
      r2 = H.EMPTY;
      if (r2 !== H.EMPTY) H.invalid('Repeated super call');
      r0 = true;
      H.own(r1, "__isNativeValueNode", r0);
      r2 = r6;
      if (!(!(typeof r2 === "number"))) {
        r4 = r3[1];
        r4 = r4.default;
        r5 = void 0;
        r8 = r5;
        r7 = r6;
        r4 = Reflect.construct(r4, [r7]);
        r2 = H.isObject(r4) ? r4 : r5;
      }
      r5 = arg2;
      r1._a = r2;
      r2 = r5;
      if (!(!(typeof r2 === "number"))) {
        r3 = r3[1];
        r3 = r3.default;
        r4 = void 0;
        r8 = r4;
        r7 = r5;
        r3 = Reflect.construct(r3, [r7]);
        r2 = H.isObject(r3) ? r3 : r4;
      }
      r1._b = r2;
      return r1;
    }, env);
  }

  // F5053 · __makeNative
  function make5053(env) {
    return H.capture(function __makeNative(arg1) {
      "use strict";
      const get__a = this._a;
      const get___makeNative = get__a.__makeNative;
      Reflect.apply(get___makeNative, get__a, [arg1]);
      const get__b = this._b;
      const get___makeNative2 = get__b.__makeNative;
      Reflect.apply(get___makeNative2, get__b, [arg1]);
      const value = env[2];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__makeNative", this);
      Reflect.apply(value3, this, [arg1]);
      return void 0;
    }, env);
  }

  // F5054 · __getValue
  function make5054(env) {
    return H.capture(function __getValue() {
      "use strict";
      const get__a = this._a;
      const get___getValue = get__a.__getValue;
      const value = Reflect.apply(get___getValue, get__a, []);
      const get__b = this._b;
      const get___getValue2 = get__b.__getValue;
      const value2 = Reflect.apply(get___getValue2, get__b, []);
      return value * value2;
    }, env);
  }

  // F5055 · interpolate
  function make5055(env) {
    return H.capture(function interpolate(arg1) {
      "use strict";
      const value = env[0];
      const get_default = value.default;
      const value2 = Reflect.construct(get_default, [this, arg1]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F5056 · __attach
  function make5056(env) {
    return H.capture(function __attach() {
      "use strict";
      const get__a = this._a;
      const get___addChild = get__a.__addChild;
      Reflect.apply(get___addChild, get__a, [this]);
      const get__b = this._b;
      const get___addChild2 = get__b.__addChild;
      Reflect.apply(get___addChild2, get__b, [this]);
      const value = env[2];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__attach", this);
      Reflect.apply(value3, this, []);
      return void 0;
    }, env);
  }

  // F5057 · __detach
  function make5057(env) {
    return H.capture(function __detach() {
      "use strict";
      const get__a = this._a;
      const get___removeChild = get__a.__removeChild;
      Reflect.apply(get___removeChild, get__a, [this]);
      const get__b = this._b;
      const get___removeChild2 = get__b.__removeChild;
      Reflect.apply(get___removeChild2, get__b, [this]);
      const value = env[2];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__detach", this);
      Reflect.apply(value3, this, []);
      return void 0;
    }, env);
  }

  // F5058 · __getNativeConfig
  function make5058(env) {
    return H.capture(function __getNativeConfig() {
      "use strict";
      const value = {type: "multiplication", input: null, debugID: null};
      const get__a = this._a;
      const get___getNativeTag = get__a.__getNativeTag;
      const value2 = Reflect.apply(get___getNativeTag, get__a, []);
      const value3 = [];
      value3[0] = value2;
      const get__b = this._b;
      const get___getNativeTag2 = get__b.__getNativeTag;
      const value4 = Reflect.apply(get___getNativeTag2, get__b, []);
      value3[1] = value4;
      value.input = value3;
      const get___getDebugID = this.__getDebugID;
      const value5 = Reflect.apply(get___getDebugID, this, []);
      value.debugID = value5;
      return value;
    }, env);
  }

  return make324(void 0);
};
