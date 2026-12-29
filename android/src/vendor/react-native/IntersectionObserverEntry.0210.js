// Metro 210 · IntersectionObserverEntry
module.exports = function(H) {
  // F211
  function make211(env) {
    return H.capture(function module210(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = H.scope(env);
      r4 = metroRequire;
      r3 = exports;
      r2 = dependencies;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r3, r6, r1]);
      r0 = void 0;
      r3.IntersectionObserverEntry_public = r0;
      r1 = make4481(r5);
      r3.createIntersectionObserverEntry = r1;
      r3.default = r0;
      r1 = r2[0];
      r7 = Reflect.apply(r4, r0, [r1]);
      r6 = r7.default;
      r1 = r2[1];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r5[0] = r1;
      r1 = make4482(r0); r6 = r1.prototype;
      r8 = r6;
      r7 = "boundingClientRect";
      r6 = make4483(r5);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "intersectionRatio";
      r6 = make4484(r0);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "rnRootIntersectionRatio";
      r6 = make4485(r5);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "intersectionRect";
      r6 = make4486(r5);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "isIntersecting";
      r6 = make4487(r0);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "rootBounds";
      r6 = make4488(r5);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "target";
      r6 = make4489(r0);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "time";
      r6 = make4490(r0);
      H.accessors(r8, r7, r6, r0, false);
      r5[1] = r1;
      r3.default = r1;
      r2 = r2[2];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.setPlatformObject;
      r2 = Reflect.apply(r2, r0, [r1]);
      r2 = make4491(r0);
      r3.IntersectionObserverEntry_public = r2;
      r1 = r1.prototype;
      r2.prototype = r1;
      return r0;
    }, env);
  }

  // F4481 · createIntersectionObserverEntry
  function make4481(env) {
    return H.capture(function createIntersectionObserverEntry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = env;
      r0 = r0[1];
      r1 = void 0;
      if (!(typeof r0 === "function")) {
        r3 = "Trying to call a non-function";
        r1 = H.invalid(r3);
      }
      r2 = arg1;
      r1 = arg2;
      r0 = r0.prototype;
      r0 = H.objectOf(r0);
      r0._nativeEntry = r2;
      r0._target = r1;
      return r0;
    }, env);
  }

  // F4482 · IntersectionObserverEntry
  function make4482(env) {
    return H.capture(function IntersectionObserverEntry(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      value._nativeEntry = arg1;
      value._target = arg2;
      return value;
    }, env);
  }

  // F4483 · get boundingClientRect
  function make4483(env) {
    return H.capture(function fn4483() {
      "use strict";
      const get__nativeEntry = this._nativeEntry;
      const get_targetRect = get__nativeEntry.targetRect;
      const value = env[0];
      const get_default = value.default;
      const value2 = get_targetRect[0];
      const value3 = get_targetRect[1];
      const value4 = get_targetRect[2];
      const value5 = get_targetRect[3];
      const value6 = Reflect.construct(get_default, [value2, value3, value4, value5]);
      return H.isObject(value6) ? value6 : void 0;
    }, env);
  }

  // F4484 · get intersectionRatio
  function make4484(env) {
    return H.capture(function fn4484() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = this;
      r3 = r2.intersectionRect;
      r2 = r2.boundingClientRect;
      r4 = r2.width;
      r1 = 0;
      if (!(r4 === r1)) {
        r4 = r2.height;
        if (!(r4 === r1)) {
          r4 = r3.width;
          r3 = r3.height;
          r3 = r4 * r3;
          r4 = r2.width;
          r2 = r2.height;
          r2 = r4 * r2;
          r4 = r3 / r2;
          r2 = globalThis;
          r3 = H.globalValue("Math");
          r2 = r3.min;
          r0 = 1;
          r2 = Reflect.apply(r2, r3, [r4, r0]);
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F4485 · get rnRootIntersectionRatio
  function make4485(env) {
    return H.capture(function fn4485() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = this;
      r3 = r2.intersectionRect;
      r2 = r2._nativeEntry;
      r2 = r2.rootRect;
      r4 = env;
      r4 = r4[0];
      r8 = r4.default;
      r12 = r2[0];
      r11 = r2[1];
      r10 = r2[2];
      r9 = r2[3];
      r4 = void 0;
      r13 = r4;
      r2 = Reflect.construct(r8, [r12, r11, r10, r9]);
      r2 = H.isObject(r2) ? r2 : r4;
      r4 = r2.width;
      r1 = 0;
      if (!(r4 === r1)) {
        r4 = r2.height;
        if (!(r4 === r1)) {
          r4 = r3.width;
          r3 = r3.height;
          r3 = r4 * r3;
          r4 = r2.width;
          r2 = r2.height;
          r2 = r4 * r2;
          r4 = r3 / r2;
          r2 = globalThis;
          r3 = H.globalValue("Math");
          r2 = r3.min;
          r0 = 1;
          r2 = Reflect.apply(r2, r3, [r4, r0]);
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F4486 · get intersectionRect
  function make4486(env) {
    return H.capture(function fn4486() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r2 = this;
      r2 = r2._nativeEntry;
      r2 = r2.intersectionRect;
      r0 = null;
      if (!(r2 == r0)) {
        r3 = r1[0];
        r7 = r3.default;
        r11 = r2[0];
        r10 = r2[1];
        r9 = r2[2];
        r8 = r2[3];
        r3 = void 0;
        r12 = r3;
        r2 = Reflect.construct(r7, [r11, r10, r9, r8]);
        r2 = H.isObject(r2) ? r2 : r3;
        return r2;
      }
      r1 = r1[0];
      r1 = r1.default;
      r2 = void 0;
      r12 = r2;
      r1 = Reflect.construct(r1, []);
      r1 = H.isObject(r1) ? r1 : r2;
      return r1;
    }, env);
  }

  // F4487 · get isIntersecting
  function make4487(env) {
    return H.capture(function fn4487() {
      "use strict";
      const get__nativeEntry = this._nativeEntry;
      return get__nativeEntry.isIntersectingAboveThresholds;
    }, env);
  }

  // F4488 · get rootBounds
  function make4488(env) {
    return H.capture(function fn4488() {
      "use strict";
      const get__nativeEntry = this._nativeEntry;
      const get_rootRect = get__nativeEntry.rootRect;
      const value = env[0];
      const get_default = value.default;
      const value2 = get_rootRect[0];
      const value3 = get_rootRect[1];
      const value4 = get_rootRect[2];
      const value5 = get_rootRect[3];
      const value6 = Reflect.construct(get_default, [value2, value3, value4, value5]);
      return H.isObject(value6) ? value6 : void 0;
    }, env);
  }

  // F4489 · get target
  function make4489(env) {
    return H.capture(function fn4489() {
      "use strict";
      return this._target;
    }, env);
  }

  // F4490 · get time
  function make4490(env) {
    return H.capture(function fn4490() {
      "use strict";
      const get__nativeEntry = this._nativeEntry;
      return get__nativeEntry.time;
    }, env);
  }

  // F4491 · IntersectionObserverEntry
  function make4491(env) {
    return H.capture(function IntersectionObserverEntry() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'IntersectionObserverEntry': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make211(void 0);
};
