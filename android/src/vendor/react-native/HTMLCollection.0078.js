// Metro 78 · HTMLCollection
module.exports = function(H) {
  // F79
  function make79(env) {
    return H.capture(function module78(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = H.scope(env);
      r5 = metroRequire;
      r6[0] = r5;
      r4 = exports;
      r3 = dependencies;
      r6[1] = r3;
      r7 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r9, r10, [r4, r8, r2]);
      r1 = void 0;
      r4.HTMLCollection_public = r1;
      r2 = make3777(r6);
      r4.createHTMLCollection = r2;
      r4.default = r1;
      r2 = {value: null, enumerable: true, configurable: false, writable: false};
      r8 = {};
      r2.value = r8;
      r6[2] = r2;
      r2 = make3778(r6); r8 = r2.prototype;
      r9 = r8;
      r10 = "length";
      r8 = make3779(r1);
      H.accessors(r9, r10, r8, r1, false);
      r10 = "item";
      r8 = make3780(r1);
      H.own(r9, r10, r8, false);
      r10 = "namedItem";
      r8 = make3781(r1);
      H.own(r9, r10, r8, false);
      r7 = H.globalValue("Symbol");
      r7 = r7.iterator;
      r8 = H.keyOf(r7);
      r7 = make3782(r6);
      r11 = 0;
      r13 = r7;
      r12 = r8;
      r10 = H.nameFunction(r13, r12, r11);
      H.own(r9, r8, r7, false);
      r6[3] = r2;
      r4.default = r2;
      r3 = r3[1];
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.setPlatformObject;
      r3 = Reflect.apply(r3, r1, [r2]);
      r3 = make3783(r1);
      r4.HTMLCollection_public = r3;
      r2 = r2.prototype;
      r3.prototype = r2;
      return r1;
    }, env);
  }

  // F3777 · createHTMLCollection
  function make3777(env) {
    return H.capture(function createHTMLCollection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r4 = r8[3];
            r5 = void 0;
            if (typeof r4 === "function") { block = 29; continue; }
            r13 = "Trying to call a non-function";
            r5 = H.invalid(r13);
          case 29:
            r5 = arg1;
            r4 = r4.prototype;
            r4 = H.objectOf(r4);
            r6 = r5.length;
            r0 = 0;
            r3 = r0 < r6;
            r7 = globalThis;
            r1 = 1;
            if (!r3) { block = 104; continue; }
          case 59:
            r10 = r8[2];
            r6 = r5[r0];
            r10.value = r6;
            r9 = H.globalValue("Object");
            r6 = r9.defineProperty;
            r6 = Reflect.apply(r6, r9, [r4, r0, r10]);
            r0 = r0 + r1;
            r6 = r5.length;
            if (r0 < r6) { block = 59; continue; }
          case 104:
            r5 = r5.length;
            r4._length = r5;
            return r4;
        }
      }
    }, env);
  }

  // F3778 · HTMLCollection
  function make3778(env) {
    return H.capture(function HTMLCollection(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r4 = new.target;
            r4 = r4.prototype;
            r4 = H.objectOf(r4);
            r5 = arg1;
            r6 = r5.length;
            r0 = 0;
            r3 = r0 < r6;
            r7 = globalThis;
            r1 = 1;
            if (!r3) { block = 80; continue; }
          case 35:
            r10 = r8[2];
            r6 = r5[r0];
            r10.value = r6;
            r9 = H.globalValue("Object");
            r6 = r9.defineProperty;
            r6 = Reflect.apply(r6, r9, [r4, r0, r10]);
            r0 = r0 + r1;
            r6 = r5.length;
            if (r0 < r6) { block = 35; continue; }
          case 80:
            r5 = r5.length;
            r4._length = r5;
            return r4;
        }
      }
    }, env);
  }

  // F3779 · get length
  function make3779(env) {
    return H.capture(function fn3779() {
      "use strict";
      return this._length;
    }, env);
  }

  // F3780 · item
  function make3780(env) {
    return H.capture(function item(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r0 = 0;
      if (!(r3 < r0)) {
        r2 = this;
        r4 = r2._length;
        if (!(r3 >= r4)) {
          r2 = r2[r3];
          return r2;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F3781 · namedItem
  function make3781(env) {
    return H.capture(function namedItem(arg1) {
      "use strict";
      return null;
    }, env);
  }

  // F3782
  function make3782(env) {
    return H.capture(function fn3782() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_createValueIterator = value4.createValueIterator;
      return get_createValueIterator(this);
    }, env);
  }

  // F3783 · HTMLCollection
  function make3783(env) {
    return H.capture(function HTMLCollection() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'HTMLCollection': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make79(void 0);
};
