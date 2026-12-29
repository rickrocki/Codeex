// Metro 76 · DOMRectList
module.exports = function(H) {
  // F77
  function make77(env) {
    return H.capture(function module76(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r4.DOMRectList_public = r1;
      r2 = make3768(r6);
      r4.createDOMRectList = r2;
      r4.default = r1;
      r2 = Symbol("#length");
      r6[3] = r2;
      r2 = make3769(r6); r8 = r2.prototype;
      r9 = r8;
      r10 = "length";
      r8 = make3770(r6);
      H.accessors(r9, r10, r8, r1, false);
      r10 = "item";
      r8 = make3771(r6);
      H.own(r9, r10, r8, false);
      r7 = H.globalValue("Symbol");
      r7 = r7.iterator;
      r8 = H.keyOf(r7);
      r7 = make3772(r6);
      r11 = 0;
      r13 = r7;
      r12 = r8;
      r10 = H.nameFunction(r13, r12, r11);
      H.own(r9, r8, r7, false);
      r6[2] = r2;
      r4.default = r2;
      r3 = r3[1];
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.setPlatformObject;
      r3 = Reflect.apply(r3, r1, [r2]);
      r3 = make3773(r1);
      r4.DOMRectList_public = r3;
      r2 = r2.prototype;
      r3.prototype = r2;
      return r1;
    }, env);
  }

  // F3768 · createDOMRectList
  function make3768(env) {
    return H.capture(function createDOMRectList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r4 = r6[2];
            r5 = void 0;
            if (typeof r4 === "function") { block = 29; continue; }
            r14 = "Trying to call a non-function";
            r5 = H.invalid(r14);
          case 29:
            r4 = r4.prototype;
            r4 = H.objectOf(r4);
            r7 = r6[3];
            r3 = r7 in r4;
            if (r3) { block = 142; continue; }
            r5 = arg1;
            r3 = void 0;
            H.own(r4, r7, r3, false);
            r7 = r5.length;
            r0 = 0;
            r3 = r0 < r7;
            r8 = globalThis;
            r1 = 1;
            if (!r3) { block = 126; continue; }
          case 77:
            r10 = H.globalValue("Object");
            r9 = r10.defineProperty;
            r7 = {value: null, enumerable: true, configurable: false, writable: false};
            r11 = r5[r0];
            r7.value = r11;
            r7 = Reflect.apply(r9, r10, [r4, r0, r7]);
            r0 = r0 + r1;
            r7 = r5.length;
            if (r0 < r7) { block = 77; continue; }
          case 126:
            r6 = r6[3];
            r5 = r5.length;
            H.setPrivate(r4, r6, r5);
            return r4;
          case 142:
            r14 = "Cannot initialize private field twice.";
            r4 = H.invalid(r14);
        }
      }
    }, env);
  }

  // F3769 · DOMRectList
  function make3769(env) {
    return H.capture(function DOMRectList(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r4 = new.target;
            r4 = r4.prototype;
            r4 = H.objectOf(r4);
            r5 = r6[3];
            r3 = r5 in r4;
            if (r3) { block = 118; continue; }
            r3 = void 0;
            H.own(r4, r5, r3, false);
            r5 = arg1;
            r7 = r5.length;
            r0 = 0;
            r3 = r0 < r7;
            r8 = globalThis;
            r1 = 1;
            if (!r3) { block = 102; continue; }
          case 53:
            r10 = H.globalValue("Object");
            r9 = r10.defineProperty;
            r7 = {value: null, enumerable: true, configurable: false, writable: false};
            r11 = r5[r0];
            r7.value = r11;
            r7 = Reflect.apply(r9, r10, [r4, r0, r7]);
            r0 = r0 + r1;
            r7 = r5.length;
            if (r0 < r7) { block = 53; continue; }
          case 102:
            r6 = r6[3];
            r5 = r5.length;
            H.setPrivate(r4, r6, r5);
            return r4;
          case 118:
            r14 = "Cannot initialize private field twice.";
            r4 = H.invalid(r14);
        }
      }
    }, env);
  }

  // F3770 · get length
  function make3770(env) {
    return H.capture(function fn3770() {
      "use strict";
      const value = env[3];
      return H.readPrivate(this, value);
    }, env);
  }

  // F3771 · item
  function make3771(env) {
    return H.capture(function item(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r0 = 0;
      if (!(r3 < r0)) {
        r2 = this;
        r4 = env;
        r4 = r4[3];
        r4 = H.readPrivate(r2, r4);
        if (!(r3 >= r4)) {
          r2 = r2[r3];
          return r2;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F3772
  function make3772(env) {
    return H.capture(function fn3772() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_createValueIterator = value4.createValueIterator;
      return get_createValueIterator(this);
    }, env);
  }

  // F3773 · DOMRectList
  function make3773(env) {
    return H.capture(function DOMRectList() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'DOMRectList': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make77(void 0);
};
