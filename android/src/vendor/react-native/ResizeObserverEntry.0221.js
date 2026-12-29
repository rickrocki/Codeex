// Metro 221 · ResizeObserverEntry
module.exports = function(H) {
  // F222
  function make222(env) {
    return H.capture(function module221(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r3.ResizeObserverEntry_public = r0;
      r1 = make4532(r5);
      r3.createResizeObserverEntry = r1;
      r3.default = r0;
      r1 = r2[0];
      r7 = Reflect.apply(r4, r0, [r1]);
      r6 = r7.default;
      r1 = r2[1];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r5[0] = r1;
      r1 = r2[0];
      r7 = Reflect.apply(r4, r0, [r1]);
      r6 = r7.default;
      r1 = r2[2];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r5[1] = r1;
      r1 = make4533(r0); r6 = r1.prototype;
      r8 = r6;
      r7 = "target";
      r6 = make4534(r0);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "contentRect";
      r6 = make4535(r5);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "borderBoxSize";
      r6 = make4536(r5);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "contentBoxSize";
      r6 = make4537(r5);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "devicePixelContentBoxSize";
      r6 = make4538(r5);
      H.accessors(r8, r7, r6, r0, false);
      r5[2] = r1;
      r3.default = r1;
      r2 = r2[3];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.setPlatformObject;
      r2 = Reflect.apply(r2, r0, [r1]);
      r2 = make4539(r0);
      r3.ResizeObserverEntry_public = r2;
      r1 = r1.prototype;
      r2.prototype = r1;
      return r0;
    }, env);
  }

  // F4532 · createResizeObserverEntry
  function make4532(env) {
    return H.capture(function createResizeObserverEntry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = env;
      r0 = r0[2];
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

  // F4533 · ResizeObserverEntry
  function make4533(env) {
    return H.capture(function ResizeObserverEntry(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      value._nativeEntry = arg1;
      value._target = arg2;
      return value;
    }, env);
  }

  // F4534 · get target
  function make4534(env) {
    return H.capture(function fn4534() {
      "use strict";
      return this._target;
    }, env);
  }

  // F4535 · get contentRect
  function make4535(env) {
    return H.capture(function fn4535() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = this;
      r2 = r1._contentRect;
      r0 = null;
      if (!(!(r2 == r0))) {
        r3 = env;
        r2 = r1._nativeEntry;
        r2 = r2.contentRect;
        r3 = r3[0];
        r7 = r3.default;
        r11 = r2[0];
        r10 = r2[1];
        r9 = r2[2];
        r8 = r2[3];
        r3 = void 0;
        r12 = r3;
        r2 = Reflect.construct(r7, [r11, r10, r9, r8]);
        r2 = H.isObject(r2) ? r2 : r3;
        r1._contentRect = r2;
      }
      r1 = r1._contentRect;
      return r1;
    }, env);
  }

  // F4536 · get borderBoxSize
  function make4536(env) {
    return H.capture(function fn4536() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = this;
      r2 = r1._borderBoxSize;
      r0 = null;
      if (!(!(r2 == r0))) {
        r5 = env;
        r2 = r1._nativeEntry;
        r2 = r2.borderBoxSize;
        r3 = globalThis;
        r4 = H.globalValue("Object");
        r3 = r4.freeze;
        r5 = r5[1];
        r7 = r5.default;
        r9 = r2[0];
        r8 = r2[1];
        r6 = void 0;
        r10 = r6;
        r5 = Reflect.construct(r7, [r9, r8]);
        r2 = [];
        r5 = H.isObject(r5) ? r5 : r6;
        r2[0] = r5;
        r2 = Reflect.apply(r3, r4, [r2]);
        r1._borderBoxSize = r2;
      }
      r1 = r1._borderBoxSize;
      return r1;
    }, env);
  }

  // F4537 · get contentBoxSize
  function make4537(env) {
    return H.capture(function fn4537() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = this;
      r2 = r1._contentBoxSize;
      r0 = null;
      if (!(!(r2 == r0))) {
        r5 = env;
        r2 = r1._nativeEntry;
        r2 = r2.contentBoxSize;
        r3 = globalThis;
        r4 = H.globalValue("Object");
        r3 = r4.freeze;
        r5 = r5[1];
        r7 = r5.default;
        r9 = r2[0];
        r8 = r2[1];
        r6 = void 0;
        r10 = r6;
        r5 = Reflect.construct(r7, [r9, r8]);
        r2 = [];
        r5 = H.isObject(r5) ? r5 : r6;
        r2[0] = r5;
        r2 = Reflect.apply(r3, r4, [r2]);
        r1._contentBoxSize = r2;
      }
      r1 = r1._contentBoxSize;
      return r1;
    }, env);
  }

  // F4538 · get devicePixelContentBoxSize
  function make4538(env) {
    return H.capture(function fn4538() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = this;
      r2 = r1._devicePixelContentBoxSize;
      r0 = null;
      if (!(!(r2 == r0))) {
        r5 = env;
        r2 = r1._nativeEntry;
        r2 = r2.devicePixelContentBoxSize;
        r3 = globalThis;
        r4 = H.globalValue("Object");
        r3 = r4.freeze;
        r5 = r5[1];
        r7 = r5.default;
        r9 = r2[0];
        r8 = r2[1];
        r6 = void 0;
        r10 = r6;
        r5 = Reflect.construct(r7, [r9, r8]);
        r2 = [];
        r5 = H.isObject(r5) ? r5 : r6;
        r2[0] = r5;
        r2 = Reflect.apply(r3, r4, [r2]);
        r1._devicePixelContentBoxSize = r2;
      }
      r1 = r1._devicePixelContentBoxSize;
      return r1;
    }, env);
  }

  // F4539 · ResizeObserverEntry
  function make4539(env) {
    return H.capture(function ResizeObserverEntry() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'ResizeObserverEntry': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make222(void 0);
};
