// Metro 222 · ResizeObserverSize
module.exports = function(H) {
  // F223
  function make223(env) {
    return H.capture(function module222(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = exports;
      r1 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.defineProperty;
      r2 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r4, r5, [r3, r2, r1]);
      r0 = void 0;
      r3.ResizeObserverSize_public = r0;
      r3.default = r0;
      r1 = make4540(r0); r2 = r1.prototype;
      r5 = r2;
      r4 = "inlineSize";
      r2 = make4541(r0);
      H.accessors(r5, r4, r2, r0, false);
      r4 = "blockSize";
      r2 = make4542(r0);
      H.accessors(r5, r4, r2, r0, false);
      r3.default = r1;
      r2 = dependencies;
      r4 = r2[0];
      r2 = metroRequire;
      r2 = Reflect.apply(r2, r0, [r4]);
      r2 = r2.setPlatformObject;
      r2 = Reflect.apply(r2, r0, [r1]);
      r2 = make4543(r0);
      r3.ResizeObserverSize_public = r2;
      r1 = r1.prototype;
      r2.prototype = r1;
      return r0;
    }, env);
  }

  // F4540 · ResizeObserverSize
  function make4540(env) {
    return H.capture(function ResizeObserverSize(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      value._inlineSize = arg1;
      value._blockSize = arg2;
      return value;
    }, env);
  }

  // F4541 · get inlineSize
  function make4541(env) {
    return H.capture(function fn4541() {
      "use strict";
      return this._inlineSize;
    }, env);
  }

  // F4542 · get blockSize
  function make4542(env) {
    return H.capture(function fn4542() {
      "use strict";
      return this._blockSize;
    }, env);
  }

  // F4543 · ResizeObserverSize
  function make4543(env) {
    return H.capture(function ResizeObserverSize() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'ResizeObserverSize': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make223(void 0);
};
