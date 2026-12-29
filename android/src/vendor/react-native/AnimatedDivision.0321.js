// Metro 321 · AnimatedDivision
module.exports = function(H) {
  // F322
  function make322(env) {
    return H.capture(function module321(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r7 = Reflect.apply(r6, r0, [r3]);
      r5 = r7.default;
      r3 = r1[3];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r5, r7, [r3]);
      r4[2] = r3;
      r3 = r1[0];
      r5 = Reflect.apply(r6, r0, [r3]);
      r3 = r5.default;
      r1 = r1[4];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r3, r5, [r1]);
      r1 = r1.default;
      r1 = H.derived(make5038(r4), r1); r3 = r1.prototype;
      r6 = "__makeNative";
      r5 = make5039(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getValue";
      r5 = make5040(r0);
      H.own(r3, r6, r5, false);
      r6 = "interpolate";
      r5 = make5041(r4);
      H.own(r3, r6, r5, false);
      r6 = "__attach";
      r5 = make5042(r4);
      H.own(r3, r6, r5, false);
      r6 = "__detach";
      r5 = make5043(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getNativeConfig";
      r5 = make5044(r0);
      H.own(r3, r6, r5, false);
      r4[4] = r1;
      r4[3] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5038 · AnimatedDivision
  function make5038(env) {
    return H.capture(function AnimatedDivision(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r6 = arg2;
      r7 = new.target;
      r2 = r4[4];
      r5 = H.proto(r2);
      r3 = void 0;
      r9 = arg3;
      r10 = r3;
      r2 = Reflect.construct(r5, [r9], r7);
      r2 = H.isObject(r2) ? r2 : r3;
      r3 = H.EMPTY;
      if (r3 !== H.EMPTY) H.invalid('Repeated super call');
      r1 = true;
      H.own(r2, "__isNativeValueNode", r1);
      r1 = false;
      H.own(r2, "_warnedAboutDivideByZero", r1);
      r0 = 0;
      if (!(r6 === r0)) {
        r3 = r4[1];
        r3 = r3.default;
        r1 = r6 instanceof r3;
        if (r1) {
          r3 = r6.__getValue;
          r3 = Reflect.apply(r3, r6, []);
        }
      }
      r8 = arg1;
      r3 = r8;
      if (!(!(typeof r3 === "number"))) {
        r5 = r4[2];
        r5 = r5.default;
        r7 = void 0;
        r10 = r7;
        r9 = r8;
        r5 = Reflect.construct(r5, [r9]);
        r3 = H.isObject(r5) ? r5 : r7;
      }
      r2._a = r3;
      r3 = r6;
      if (!(!(typeof r3 === "number"))) {
        r4 = r4[2];
        r4 = r4.default;
        r5 = void 0;
        r10 = r5;
        r9 = r6;
        r4 = Reflect.construct(r4, [r9]);
        r3 = H.isObject(r4) ? r4 : r5;
      }
      r2._b = r3;
      return r2;
    }, env);
  }

  // F5039 · __makeNative
  function make5039(env) {
    return H.capture(function __makeNative(arg1) {
      "use strict";
      const get__a = this._a;
      const get___makeNative = get__a.__makeNative;
      Reflect.apply(get___makeNative, get__a, [arg1]);
      const get__b = this._b;
      const get___makeNative2 = get__b.__makeNative;
      Reflect.apply(get___makeNative2, get__b, [arg1]);
      const value = env[3];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__makeNative", this);
      Reflect.apply(value3, this, [arg1]);
      return void 0;
    }, env);
  }

  // F5040 · __getValue
  function make5040(env) {
    return H.capture(function __getValue() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r4 = r2._a;
      r3 = r4.__getValue;
      r4 = Reflect.apply(r3, r4, []);
      r5 = r2._b;
      r3 = r5.__getValue;
      r3 = Reflect.apply(r3, r5, []);
      r0 = 0;
      if (!(r3 === r0)) {
        r1 = false;
        r2._warnedAboutDivideByZero = r1;
        r3 = r4 / r3;
        return r3;
      }
      r3 = r2._warnedAboutDivideByZero;
      if (!(r3)) {
        r1 = true;
        r2._warnedAboutDivideByZero = r1;
      }
      return r0;
    }, env);
  }

  // F5041 · interpolate
  function make5041(env) {
    return H.capture(function interpolate(arg1) {
      "use strict";
      const value = env[0];
      const get_default = value.default;
      const value2 = Reflect.construct(get_default, [this, arg1]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F5042 · __attach
  function make5042(env) {
    return H.capture(function __attach() {
      "use strict";
      const get__a = this._a;
      const get___addChild = get__a.__addChild;
      Reflect.apply(get___addChild, get__a, [this]);
      const get__b = this._b;
      const get___addChild2 = get__b.__addChild;
      Reflect.apply(get___addChild2, get__b, [this]);
      const value = env[3];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__attach", this);
      Reflect.apply(value3, this, []);
      return void 0;
    }, env);
  }

  // F5043 · __detach
  function make5043(env) {
    return H.capture(function __detach() {
      "use strict";
      const get__a = this._a;
      const get___removeChild = get__a.__removeChild;
      Reflect.apply(get___removeChild, get__a, [this]);
      const get__b = this._b;
      const get___removeChild2 = get__b.__removeChild;
      Reflect.apply(get___removeChild2, get__b, [this]);
      const value = env[3];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__detach", this);
      Reflect.apply(value3, this, []);
      return void 0;
    }, env);
  }

  // F5044 · __getNativeConfig
  function make5044(env) {
    return H.capture(function __getNativeConfig() {
      "use strict";
      const value = {type: "division", input: null, debugID: null};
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

  return make322(void 0);
};
